// Storage abstraction the search agent reads through. The first implementation,
// `LocalFsStorage`, backs onto the host filesystem. A future S3-backed
// implementation swaps in by writing another class that satisfies the same
// `BrainStorage` interface — the `Bash`/`Grep`/`Glob`/`Read` tools never touch
// the filesystem directly.
//
// All public methods take *relative* paths rooted at the corpus root and
// reject any input that resolves outside of it. Note: the in-code term
// "brain root" appears in error messages by design — tools downstream
// match on that string.

import fs from "node:fs/promises";
import path from "node:path";

export type StorageEntry = {
	type: "file" | "dir";
	path: string;
	size?: number;
	mtime?: Date;
};

export interface BrainStorage {
	list(relPath: string): Promise<StorageEntry[]>;
	read(relPath: string, opts?: { offset?: number; limit?: number }): Promise<string>;
	glob(pattern: string, opts?: { cwd?: string }): Promise<string[]>;
	stat(relPath: string): Promise<StorageEntry | null>;
}

export class LocalFsStorage implements BrainStorage {
	readonly rootDir: string;

	constructor(rootDir: string) {
		this.rootDir = path.resolve(rootDir);
	}

	async list(relPath: string): Promise<StorageEntry[]> {
		const abs = this.resolveSafe(relPath || ".");
		const entries = await fs.readdir(abs, { withFileTypes: true });
		const out: StorageEntry[] = [];
		for (const e of entries) {
			const childAbs = path.join(abs, e.name);
			const childRel = this.toRelative(childAbs);
			if (e.isDirectory()) {
				out.push({ type: "dir", path: childRel });
			} else if (e.isFile()) {
				const stats = await fs.stat(childAbs);
				out.push({ type: "file", path: childRel, size: stats.size, mtime: stats.mtime });
			}
		}
		return out;
	}

	async read(relPath: string, opts?: { offset?: number; limit?: number }): Promise<string> {
		const abs = this.resolveSafe(relPath);
		const content = await fs.readFile(abs, "utf8");
		if (!opts || (opts.offset === undefined && opts.limit === undefined)) {
			return content;
		}
		const lines = content.split("\n");
		const start = opts.offset ?? 0;
		const end = opts.limit !== undefined ? start + opts.limit : undefined;
		return lines.slice(start, end).join("\n");
	}

	async glob(pattern: string, opts?: { cwd?: string }): Promise<string[]> {
		const baseAbs = this.resolveSafe(opts?.cwd ?? ".");
		const glob = new Bun.Glob(pattern);
		const matches: string[] = [];
		for await (const rel of glob.scan({ cwd: baseAbs, onlyFiles: true, dot: false })) {
			const abs = path.join(baseAbs, rel);
			matches.push(this.toRelative(abs));
		}
		matches.sort();
		return matches;
	}

	async stat(relPath: string): Promise<StorageEntry | null> {
		const abs = this.resolveSafe(relPath);
		try {
			const stats = await fs.stat(abs);
			const rel = this.toRelative(abs);
			if (stats.isDirectory()) return { type: "dir", path: rel };
			return { type: "file", path: rel, size: stats.size, mtime: stats.mtime };
		} catch (err) {
			if ((err as NodeJS.ErrnoException).code === "ENOENT") return null;
			throw err;
		}
	}

	private resolveSafe(relPath: string): string {
		if (path.isAbsolute(relPath)) {
			throw new Error(`Absolute paths not allowed: ${relPath}`);
		}
		const abs = path.resolve(this.rootDir, relPath);
		const rel = path.relative(this.rootDir, abs);
		if (rel.startsWith("..") || path.isAbsolute(rel)) {
			throw new Error(`Path escapes brain root: ${relPath}`);
		}
		return abs;
	}

	private toRelative(abs: string): string {
		return path.relative(this.rootDir, abs).split(path.sep).join("/");
	}
}

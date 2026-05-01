import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { LocalFsStorage } from "../../lib/storage";
import { executeGlob } from "./glob";

describe("executeGlob", () => {
	let tempRoot: string;
	let storage: LocalFsStorage;

	beforeEach(async () => {
		tempRoot = await fs.mkdtemp(path.join(tmpdir(), "unison-ai-glob-"));
		storage = new LocalFsStorage(tempRoot);
		await fs.mkdir(path.join(tempRoot, "people"), { recursive: true });
		await fs.mkdir(path.join(tempRoot, "projects"), { recursive: true });
	});

	afterEach(async () => {
		await fs.rm(tempRoot, { recursive: true, force: true });
	});

	test("returns matching paths, one per line", async () => {
		await fs.writeFile(path.join(tempRoot, "people", "daniel.md"), "x");
		await fs.writeFile(path.join(tempRoot, "people", "andreas.md"), "y");
		const r = await executeGlob({ pattern: "people/*.md" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stderr).toBe("");
		const lines = r.stdout.trim().split("\n").sort();
		expect(lines).toEqual(["people/andreas.md", "people/daniel.md"]);
	});

	test("sorts by mtime descending (newest first)", async () => {
		await fs.writeFile(path.join(tempRoot, "people", "old.md"), "x");
		// Force a measurable mtime gap; mkdtemp + sequential writes can land
		// inside the same FS timestamp tick on fast disks.
		await new Promise((r) => setTimeout(r, 30));
		await fs.writeFile(path.join(tempRoot, "people", "new.md"), "y");
		const r = await executeGlob({ pattern: "people/*.md" }, storage);
		expect(r.exitCode).toBe(0);
		const lines = r.stdout.trim().split("\n");
		expect(lines).toEqual(["people/new.md", "people/old.md"]);
	});

	test("cwd narrows search root", async () => {
		await fs.writeFile(path.join(tempRoot, "people", "daniel.md"), "x");
		await fs.writeFile(path.join(tempRoot, "projects", "unison.md"), "y");
		const r = await executeGlob({ pattern: "*.md", cwd: "people" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stdout.trim()).toBe("people/daniel.md");
	});

	test("no matches returns exit 1, empty stdout, empty stderr", async () => {
		const r = await executeGlob({ pattern: "**/*.nope" }, storage);
		expect(r.exitCode).toBe(1);
		expect(r.stdout).toBe("");
		expect(r.stderr).toBe("");
	});

	test("path traversal in cwd returns exit 2", async () => {
		const r = await executeGlob({ pattern: "*", cwd: "../escape" }, storage);
		expect(r.exitCode).toBe(2);
		expect(r.stderr).toMatch(/escapes brain root|Path escapes/i);
	});

	test("truncates output past 30000 characters", async () => {
		// Create enough files that joined paths exceed the truncation cap.
		const dir = path.join(tempRoot, "many");
		await fs.mkdir(dir, { recursive: true });
		await Promise.all(
			Array.from({ length: 3000 }, (_, i) =>
				fs.writeFile(path.join(dir, `f${String(i).padStart(5, "0")}.md`), "x"),
			),
		);
		const r = await executeGlob({ pattern: "many/*.md" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stdout.length).toBeLessThanOrEqual(30100);
		expect(r.stdout).toMatch(/output truncated/);
	});
});

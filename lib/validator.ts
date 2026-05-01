// Corpus validator. Walks a corpus directory through `BrainStorage`, parses
// every file's frontmatter, builds a cross-reference graph, and reports
// schema errors per-file plus aggregate stats.
//
// Token estimation is intentionally rough (chars/4) — the purpose is "are we
// past the 200K context cliff?", not accurate token counts. Real tokenization
// happens in the benchmark when we measure baselines.

import { tryParseEntity } from "./entity";
import type { BrainStorage } from "./storage";

export type BrainStats = {
	fileCount: number;
	estimatedTokens: number;
	filesByDir: Record<string, number>;
	crossRefs: { total: number; broken: string[] };
	errors: { file: string; error: string }[];
};

const CROSS_REF_PATTERN = /\[\[([a-z0-9][a-z0-9_-]*)\]\]/gi;

export async function validateBrain(relRoot: string, storage: BrainStorage): Promise<BrainStats> {
	const allFiles = await storage.glob("**/*.md", { cwd: relRoot });
	// README.md is documentation; not an entity. style/ holds voice/style
	// guides — read-only docs, not entities. AGENTS.md and RESOLVER.md are
	// corpus-contract docs, also not entities.
	const files = allFiles.filter(
		(f) =>
			!f.endsWith("/README.md") &&
			f !== "README.md" &&
			f !== "AGENTS.md" &&
			f !== "RESOLVER.md" &&
			!f.startsWith("style/") &&
			!f.includes("/style/"),
	);

	const stats: BrainStats = {
		fileCount: files.length,
		estimatedTokens: 0,
		filesByDir: {},
		crossRefs: { total: 0, broken: [] },
		errors: [],
	};

	const slugSet = new Set<string>();
	const refsToCheck: string[] = [];

	for (const file of files) {
		const topDir = topLevelDir(file);
		stats.filesByDir[topDir] = (stats.filesByDir[topDir] ?? 0) + 1;

		const slug = basenameNoExt(file);
		slugSet.add(slug);

		const raw = await storage.read(file);
		stats.estimatedTokens += Math.floor(raw.length / 4);

		const parsed = tryParseEntity(raw);
		if ("error" in parsed) {
			stats.errors.push({ file, error: parsed.error });
			continue;
		}

		for (const match of parsed.body.matchAll(CROSS_REF_PATTERN)) {
			const ref = match[1];
			if (ref) refsToCheck.push(ref);
		}
	}

	for (const ref of refsToCheck) {
		stats.crossRefs.total++;
		if (!slugSet.has(ref)) {
			stats.crossRefs.broken.push(ref);
		}
	}

	return stats;
}

function topLevelDir(file: string): string {
	const idx = file.indexOf("/");
	return idx === -1 ? "." : file.slice(0, idx);
}

function basenameNoExt(file: string): string {
	const name = file.slice(file.lastIndexOf("/") + 1);
	return name.endsWith(".md") ? name.slice(0, -3) : name;
}

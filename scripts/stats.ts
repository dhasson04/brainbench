// Corpus stats CLI. Walks a corpus directory and prints file count, estimated
// tokens, per-dir breakdown, broken cross-references, and schema errors.
// Useful for pre-commit gates on a corpus you maintain.
//
// Usage: bun run scripts/stats.ts <path-to-corpus>
// e.g.   bun run scripts/stats.ts corpus
//
// Exits non-zero only on real correctness problems: broken cross-references
// above 5% of total, or any schema errors. File count and token estimates are
// informational — your corpus may legitimately be any size.

import { LocalFsStorage } from "../lib/storage";
import { validateBrain } from "../lib/validator";

const MAX_BROKEN_REF_RATIO = 0.05;

const corpusPath = process.argv[2];
if (!corpusPath) {
	console.error("usage: bun run scripts/stats.ts <path-to-corpus>");
	process.exit(2);
}

const storage = new LocalFsStorage(corpusPath);
const stats = await validateBrain(".", storage);

const brokenRatio =
	stats.crossRefs.total === 0 ? 0 : stats.crossRefs.broken.length / stats.crossRefs.total;

console.log(`corpus: ${corpusPath}`);
console.log(`fileCount:        ${stats.fileCount}`);
console.log(`estimatedTokens:  ${stats.estimatedTokens.toLocaleString()}`);
console.log("");
console.log("filesByDir:");
for (const [dir, n] of Object.entries(stats.filesByDir).sort()) {
	console.log(`  ${dir.padEnd(14)} ${n}`);
}
console.log("");
console.log(
	`crossRefs:        ${stats.crossRefs.total} total, ${stats.crossRefs.broken.length} broken (${(brokenRatio * 100).toFixed(1)}%)`,
);
if (stats.crossRefs.broken.length > 0) {
	console.log(
		`  broken refs:    ${[...new Set(stats.crossRefs.broken)].slice(0, 10).join(", ")}${stats.crossRefs.broken.length > 10 ? " …" : ""}`,
	);
}
console.log("");
console.log(`schema errors:    ${stats.errors.length}`);
for (const e of stats.errors.slice(0, 10)) {
	console.log(`  ${e.file}: ${e.error}`);
}
if (stats.errors.length > 10) console.log(`  … and ${stats.errors.length - 10} more`);
console.log("");

const refGate = brokenRatio <= MAX_BROKEN_REF_RATIO;
const schemaGate = stats.errors.length === 0;

console.log("gates:");
console.log(
	`  brokenRefs   ${refGate ? "✅" : "❌"}  ${refGate ? `≤ ${MAX_BROKEN_REF_RATIO * 100}%` : `${(brokenRatio * 100).toFixed(1)}% > ${MAX_BROKEN_REF_RATIO * 100}%`}`,
);
console.log(
	`  schema       ${schemaGate ? "✅" : "❌"}  ${schemaGate ? "all valid" : `${stats.errors.length} errors`}`,
);

process.exit(refGate && schemaGate ? 0 : 1);

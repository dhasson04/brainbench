#!/usr/bin/env bun
// Brain generator orchestrator.
//
// Loads anchor entities + prompt templates + style guides, builds the
// expansion matrix, iterates through it with bounded concurrency, calls
// the LlmClient per spec via the writer, and prints a summary.
//
// Default model is claude-sonnet-4-6 (cheaper, fast); pass --model to
// override. Use --dry-run to print specs without making any API calls.
//
// Usage:
//   bun run packages/ai/scripts/generate-brain.ts [--dry-run] [--limit N]
//                                                  [--type meeting|decision|...]
//                                                  [--concurrency N] [--out PATH]
//                                                  [--model MODEL]

import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { tryParseEntity } from "../lib/entity";
import { AnthropicLlmClient, type LlmClient } from "./generator/llm-client";
import {
	type Anchor,
	type AnchorIndex,
	buildExpansionMatrix,
	type ExpansionCounts,
} from "./generator/matrix";
import type { PromptContext } from "./generator/prompts";
import { type GenerationResult, generateAndWrite } from "./generator/writer";

const PKG_ROOT = path.resolve(fileURLToPath(import.meta.url), "../..");
const ANCHORS_ROOT = path.join(PKG_ROOT, "seed", "anchors");
const PROMPTS_ROOT = path.join(PKG_ROOT, "seed", "prompts");
const STYLE_ROOT = path.join(PKG_ROOT, "seed", "brain", "style");
const DEFAULT_OUT_ROOT = path.join(PKG_ROOT, "seed", "brain");

const COMPANY_CONTEXT = `Acme AI is a fictional B2B legal-tech startup. ~15 people, founded January 2025, headquartered in Amsterdam. Builds an LLM-powered contract review and clause-suggestion platform. Customers are in-house legal teams and midmarket law firms. Lighthouse customers: [[crestwood]] (300-seat F500 in-house) and [[halberd]] (80-seat midmarket firm). Lead investor: [[forge-ventures]]. Top competitor: [[lexcortex]].`;

const DEFAULT_COUNTS: ExpansionCounts = {
	meetingsPerPerson: 6,
	decisionsPerPerson: 2,
	statusSnapshotsPerProject: 24,
	adrsPerProject: 8,
	meetingsPerProject: 8,
	meetingsPerCompany: 8,
	refsPerConcept: 3,
	metricDefinitions: 12,
	monthlySnapshotsPerMetric: 10,
	allHandsCount: 26,
	boardMeetingCount: 6,
	crossFunctionalMeetingCount: 50,
	extraPeopleCount: 30,
	extraCompanyCount: 25,
	inboxCount: 50,
	archiveCount: 20,
};

const DEFAULT_START_DATE = "2025-09-01";
const DEFAULT_END_DATE = "2026-04-30";

type CliOptions = {
	dryRun: boolean;
	limit: number | null;
	typeFilter: string | null;
	concurrency: number;
	outRoot: string;
	model: string;
};

function parseCli(argv: string[]): CliOptions {
	const opts: CliOptions = {
		dryRun: false,
		limit: null,
		typeFilter: null,
		concurrency: 5,
		outRoot: DEFAULT_OUT_ROOT,
		model: "claude-sonnet-4-6",
	};
	for (let i = 0; i < argv.length; i++) {
		const arg = argv[i];
		if (arg === "--dry-run") opts.dryRun = true;
		else if (arg === "--limit" && argv[i + 1]) {
			opts.limit = Number(argv[++i]);
		} else if (arg === "--type" && argv[i + 1]) {
			opts.typeFilter = argv[++i] ?? null;
		} else if (arg === "--concurrency" && argv[i + 1]) {
			opts.concurrency = Number(argv[++i]);
		} else if (arg === "--out" && argv[i + 1]) {
			opts.outRoot = path.resolve(argv[++i] ?? DEFAULT_OUT_ROOT);
		} else if (arg === "--model" && argv[i + 1]) {
			opts.model = argv[++i] ?? "claude-sonnet-4-6";
		}
	}
	return opts;
}

async function loadAnchors(): Promise<AnchorIndex> {
	const dirs: Array<{ key: keyof AnchorIndex; path: string }> = [
		{ key: "people", path: path.join(ANCHORS_ROOT, "people") },
		{ key: "companies", path: path.join(ANCHORS_ROOT, "companies") },
		{ key: "projects", path: path.join(ANCHORS_ROOT, "projects") },
		{ key: "decisions", path: path.join(ANCHORS_ROOT, "decisions") },
		{ key: "concepts", path: path.join(ANCHORS_ROOT, "concepts") },
	];
	const result: AnchorIndex = {
		people: [],
		companies: [],
		projects: [],
		decisions: [],
		concepts: [],
	};
	for (const { key, path: dir } of dirs) {
		const files = await fs.readdir(dir);
		for (const file of files) {
			if (!file.endsWith(".md") || file === "README.md") continue;
			const slug = file.slice(0, -3);
			const raw = await fs.readFile(path.join(dir, file), "utf8");
			const parsed = tryParseEntity(raw);
			if ("error" in parsed) {
				console.warn(`  skip anchor ${file}: ${parsed.error}`);
				continue;
			}
			const anchor: Anchor = {
				slug,
				type: parsed.frontmatter.type,
				description: parsed.frontmatter.description,
				body: raw,
			};
			result[key].push(anchor);
		}
	}
	return result;
}

async function loadPromptTemplates(): Promise<Record<string, string>> {
	const files = await fs.readdir(PROMPTS_ROOT);
	const templates: Record<string, string> = {};
	for (const file of files) {
		if (!file.endsWith(".md")) continue;
		const id = file.slice(0, -3);
		templates[id] = await fs.readFile(path.join(PROMPTS_ROOT, file), "utf8");
	}
	return templates;
}

async function loadStyleGuides(): Promise<Record<string, string>> {
	const files = await fs.readdir(STYLE_ROOT);
	const guides: Record<string, string> = {};
	for (const file of files) {
		if (!file.endsWith(".md")) continue;
		const id = file.slice(0, -3);
		guides[id] = await fs.readFile(path.join(STYLE_ROOT, file), "utf8");
	}
	return guides;
}

function buildAnchorBodies(anchors: AnchorIndex): Record<string, string> {
	const bodies: Record<string, string> = {};
	for (const list of Object.values(anchors)) {
		for (const a of list) {
			bodies[a.slug] = a.body;
		}
	}
	return bodies;
}

async function processConcurrent(
	specs: ReturnType<typeof buildExpansionMatrix>,
	context: PromptContext,
	client: LlmClient,
	outRoot: string,
	concurrency: number,
): Promise<GenerationResult[]> {
	const results: GenerationResult[] = [];
	let cursor = 0;
	let completed = 0;
	const total = specs.length;

	async function worker(): Promise<void> {
		while (true) {
			const idx = cursor++;
			if (idx >= specs.length) break;
			const spec = specs[idx];
			if (!spec) break;
			const result = await generateAndWrite({ spec, context, client, outRoot });
			results.push(result);
			completed++;
			if (completed % 10 === 0 || completed === total) {
				console.log(`  ${completed}/${total} ${result.status} ${result.path}`);
			}
		}
	}

	await Promise.all(Array.from({ length: concurrency }, () => worker()));
	return results;
}

function summarize(results: GenerationResult[]): void {
	const counts = { success: 0, skipped: 0, failure: 0 };
	for (const r of results) counts[r.status]++;
	console.log("");
	console.log(
		`done: ${counts.success} success / ${counts.skipped} skipped / ${counts.failure} failure`,
	);
	if (counts.failure > 0) {
		console.log("");
		console.log("failures:");
		for (const r of results) {
			if (r.status === "failure") {
				console.log(`  ${r.path}: ${r.error}`);
			}
		}
	}
}

async function main(): Promise<void> {
	const opts = parseCli(process.argv.slice(2));

	console.log("loading anchors / prompts / style guides");
	const [anchors, promptTemplates, styleGuides] = await Promise.all([
		loadAnchors(),
		loadPromptTemplates(),
		loadStyleGuides(),
	]);

	const anchorCount = Object.values(anchors).reduce((n, list) => n + list.length, 0);
	console.log(`  ${anchorCount} anchors loaded`);

	console.log("building expansion matrix");
	let specs = buildExpansionMatrix({
		anchors,
		counts: DEFAULT_COUNTS,
		startDate: DEFAULT_START_DATE,
		endDate: DEFAULT_END_DATE,
	});

	if (opts.typeFilter) {
		specs = specs.filter((s) => s.targetType === opts.typeFilter);
	}
	if (opts.limit !== null) {
		specs = specs.slice(0, opts.limit);
	}
	console.log(`  ${specs.length} expansion specs to generate`);

	if (opts.dryRun) {
		console.log("");
		console.log("dry run — first 20 specs:");
		for (const spec of specs.slice(0, 20)) {
			console.log(
				`  ${spec.targetPath}  (${spec.promptTemplateId}, refs: ${spec.anchorRefs.join(",")})`,
			);
		}
		console.log("");
		console.log(`(use without --dry-run to actually generate; ${specs.length} total)`);
		return;
	}

	const context: PromptContext = {
		anchorBodies: buildAnchorBodies(anchors),
		promptTemplates,
		styleGuides,
		companyContext: COMPANY_CONTEXT,
	};

	const client = new AnthropicLlmClient({ model: opts.model });
	console.log(`generating with ${opts.model} (concurrency ${opts.concurrency})`);
	console.log("");

	const results = await processConcurrent(specs, context, client, opts.outRoot, opts.concurrency);
	summarize(results);
}

if (import.meta.main) {
	await main();
}

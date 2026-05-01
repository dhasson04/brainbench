// Writer: take an ExpansionSpec, ask the LlmClient to produce the entity,
// validate it with tryParseEntity, retry once with the error message
// appended if invalid, then write to disk. Returns a discriminated result
// the orchestrator can aggregate for the run summary.

import fs from "node:fs/promises";
import path from "node:path";
import { tryParseEntity } from "../../lib/entity";
import type { LlmClient } from "./llm-client";
import type { ExpansionSpec } from "./matrix";
import { buildPrompt, type PromptContext } from "./prompts";

export type GenerationResult =
	| { status: "success"; slug: string; path: string }
	| { status: "skipped"; slug: string; path: string; reason: string }
	| { status: "failure"; slug: string; path: string; error: string };

export type GenerateAndWriteInput = {
	spec: ExpansionSpec;
	context: PromptContext;
	client: LlmClient;
	outRoot: string;
};

const FENCE_PATTERN = /^```[a-z]*\s*\n([\s\S]*?)\n```\s*$/;

export async function generateAndWrite(input: GenerateAndWriteInput): Promise<GenerationResult> {
	const { spec, context, client, outRoot } = input;
	const targetAbsPath = path.join(outRoot, spec.targetPath);

	const exists = await fs
		.stat(targetAbsPath)
		.then(() => true)
		.catch(() => false);
	if (exists) {
		return {
			status: "skipped",
			slug: spec.targetSlug,
			path: spec.targetPath,
			reason: "file already exists",
		};
	}

	const initial = buildPrompt(spec, context);
	let raw = await client.generate(initial);
	let body = stripFences(raw);
	let parsed = tryParseEntity(body);

	if ("error" in parsed) {
		const retryPrompt = {
			systemPrompt: initial.systemPrompt,
			userPrompt:
				initial.userPrompt +
				`\n\n## Previous attempt failed\n\nYour previous attempt produced output that failed validation:\n\n> ${parsed.error}\n\nFix the issue and re-emit the full markdown content. Output ONLY the markdown — no code fences, no commentary.`,
		};
		raw = await client.generate(retryPrompt);
		body = stripFences(raw);
		parsed = tryParseEntity(body);
	}

	if ("error" in parsed) {
		return {
			status: "failure",
			slug: spec.targetSlug,
			path: spec.targetPath,
			error: parsed.error,
		};
	}

	await fs.mkdir(path.dirname(targetAbsPath), { recursive: true });
	await fs.writeFile(targetAbsPath, body, "utf8");
	return { status: "success", slug: spec.targetSlug, path: spec.targetPath };
}

function stripFences(raw: string): string {
	const match = raw.trim().match(FENCE_PATTERN);
	if (match?.[1]) {
		// Re-add a trailing newline if the captured content doesn't end with one,
		// so files-on-disk get a POSIX-friendly trailing newline.
		return match[1].endsWith("\n") ? match[1] : `${match[1]}\n`;
	}
	return raw;
}

// `Glob` — filename-pattern enumeration over the company brain. Thin wrapper
// over `storage.glob` that re-sorts results by mtime descending, since
// recency is what the agent uses to triage candidate files. Mirrors Claude
// Code's Glob shape so the model's RL distribution carries over.

import type Anthropic from "@anthropic-ai/sdk";
import type { BrainStorage } from "../../lib/storage";
import { type ToolResult, truncate } from "./_shared";

export type GlobInput = {
	pattern: string;
	cwd?: string;
};

const PATTERN_DESCRIPTION =
	"Glob pattern matched against file paths under `cwd`. Supports `*`, `**`, " +
	"and `?` — for example `**/*.md` or `people/*.md`.";

const CWD_DESCRIPTION =
	"Directory under the brain root to search inside. Defaults to the brain " +
	"root. Returned paths are always relative to the brain root, not to `cwd`.";

export const GlobTool = {
	name: "Glob",
	description:
		"Finds files in the company brain by glob pattern. Use this when you " +
		"need to enumerate files matching a name pattern (e.g. all `*.md` under " +
		"a project) without searching contents. Results are sorted by " +
		"modification time (newest first), one path per line, capped at 30000 " +
		"characters. Prefer this over `Bash find` for plain filename matching. " +
		"Use `Grep` when you need to match content; use `Read` once you've " +
		"identified the file.",
	input_schema: {
		type: "object",
		properties: {
			pattern: { type: "string", description: PATTERN_DESCRIPTION },
			cwd: { type: "string", description: CWD_DESCRIPTION },
		},
		required: ["pattern"],
	},
} satisfies Anthropic.Tool;

export async function executeGlob(input: GlobInput, storage: BrainStorage): Promise<ToolResult> {
	const cwd = input.cwd ?? ".";
	let matches: string[];
	try {
		matches = await storage.glob(input.pattern, { cwd });
	} catch (err) {
		return {
			stdout: "",
			stderr: `Glob: ${cwd}: ${(err as Error).message}`,
			exitCode: 2,
		};
	}

	if (matches.length === 0) {
		return { stdout: "", stderr: "", exitCode: 1 };
	}

	const withMtime: { path: string; mtime: number }[] = await Promise.all(
		matches.map(async (p) => {
			try {
				const entry = await storage.stat(p);
				return { path: p, mtime: entry?.mtime?.getTime() ?? 0 };
			} catch {
				return { path: p, mtime: 0 };
			}
		}),
	);

	withMtime.sort((a, b) => b.mtime - a.mtime || a.path.localeCompare(b.path));

	return {
		stdout: truncate(withMtime.map((m) => m.path).join("\n")),
		stderr: "",
		exitCode: 0,
	};
}

// `Grep` — content search across the company brain. Wraps `storage.glob` to
// enumerate candidate files, then matches each line against the supplied regex
// in TypeScript. Distinct from `Bash grep` because the structured input
// removes shell-quoting risk and the output shape matches ripgrep, which the
// model's RL distribution expects.

import type Anthropic from "@anthropic-ai/sdk";
import type { BrainStorage } from "../../lib/storage";
import { type ToolResult, truncate } from "./_shared";

export type GrepInput = {
	pattern: string;
	path?: string;
	glob?: string;
	case_insensitive?: boolean;
	line_numbers?: boolean;
	files_with_matches?: boolean;
	max_results?: number;
};

const PATTERN_DESCRIPTION =
	"JavaScript-flavored regular expression to match against each line of every " +
	"candidate file. Case-sensitive by default; pass `case_insensitive: true` " +
	"to fold case.";

const PATH_DESCRIPTION =
	"Directory under the brain root to search. Defaults to the brain root. " +
	"Combine with `glob` to narrow which files inside are considered.";

const GLOB_DESCRIPTION =
	"Filename glob applied relative to `path`. Defaults to `**/*` (every file). " +
	"Use this to restrict the search to specific file types, e.g. `**/*.md`.";

const FILES_WITH_MATCHES_DESCRIPTION =
	"When true, emit one matching path per line instead of `path:line:match` " +
	"per match. Useful when you only need to know which files contain a pattern.";

const MAX_RESULTS_DESCRIPTION =
	"Cap on total matches returned. Defaults to 100. Output is also truncated " +
	"at 30000 characters regardless of this cap.";

export const GrepTool = {
	name: "Grep",
	description:
		"Searches file contents for a regex pattern across the company brain. " +
		"Use to find every place a concept, name, or token appears — e.g. every " +
		"file mentioning a person, project, or decision. Returns ripgrep-style " +
		"`path:line:match` output sorted by path, capped at `max_results` " +
		"(default 100) and 30000 characters total. Prefer this over `Bash grep`: " +
		"structured input means no shell-quoting risk. Use `Glob` instead when " +
		"you only need filename patterns; use `Read` when you already know the " +
		"file you want to inspect.",
	input_schema: {
		type: "object",
		properties: {
			pattern: { type: "string", description: PATTERN_DESCRIPTION },
			path: { type: "string", description: PATH_DESCRIPTION },
			glob: { type: "string", description: GLOB_DESCRIPTION },
			case_insensitive: { type: "boolean", description: "Fold case when matching." },
			line_numbers: {
				type: "boolean",
				description: "Include line numbers in output (default true).",
			},
			files_with_matches: { type: "boolean", description: FILES_WITH_MATCHES_DESCRIPTION },
			max_results: { type: "number", description: MAX_RESULTS_DESCRIPTION },
		},
		required: ["pattern"],
	},
} satisfies Anthropic.Tool;

export async function executeGrep(input: GrepInput, storage: BrainStorage): Promise<ToolResult> {
	const searchPath = input.path ?? ".";
	const globPattern = input.glob ?? "**/*";
	const caseInsensitive = input.case_insensitive ?? false;
	const showLineNumbers = input.line_numbers ?? true;
	const filesOnly = input.files_with_matches ?? false;
	const maxResults = input.max_results ?? 100;

	let re: RegExp;
	try {
		re = new RegExp(input.pattern, caseInsensitive ? "i" : "");
	} catch (err) {
		return {
			stdout: "",
			stderr: `Grep: invalid pattern: ${(err as Error).message}`,
			exitCode: 2,
		};
	}

	let candidates: string[];
	try {
		candidates = await storage.glob(globPattern, { cwd: searchPath });
	} catch (err) {
		return {
			stdout: "",
			stderr: `Grep: ${searchPath}: ${(err as Error).message}`,
			exitCode: 2,
		};
	}
	candidates.sort();

	const out: string[] = [];
	const seenFiles = new Set<string>();
	let matchCount = 0;

	outer: for (const file of candidates) {
		let content: string;
		try {
			content = await storage.read(file);
		} catch {
			// File may have vanished or be unreadable mid-flight; skip it rather
			// than failing the whole search.
			continue;
		}
		const lines = content.split("\n");
		for (const [li, line] of lines.entries()) {
			if (!re.test(line)) continue;
			if (filesOnly) {
				if (!seenFiles.has(file)) {
					seenFiles.add(file);
					out.push(file);
					matchCount++;
					if (matchCount >= maxResults) break outer;
				}
				break;
			}
			out.push(showLineNumbers ? `${file}:${li + 1}:${line}` : `${file}:${line}`);
			matchCount++;
			if (matchCount >= maxResults) break outer;
		}
	}

	if (out.length === 0) {
		return { stdout: "", stderr: "", exitCode: 1 };
	}
	return { stdout: truncate(out.join("\n")), stderr: "", exitCode: 0 };
}

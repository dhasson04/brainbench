// `Read` — numbered file reader. Output mirrors `cat -n` exactly (5-char
// right-aligned line numbers, tab, content), matching Claude Code's Read
// shape so the model's RL distribution carries over and so future Edit-style
// tools can reference returned line numbers without translation.

import type Anthropic from "@anthropic-ai/sdk";
import type { BrainStorage } from "../../lib/storage";
import { type ToolResult, truncate } from "./_shared";

export type ReadInput = {
	path: string;
	offset?: number;
	limit?: number;
};

const PATH_DESCRIPTION = "Path of the file to read, relative to the brain root.";

const OFFSET_DESCRIPTION =
	"0-based line index to start reading from. Defaults to 0 (start of file). " +
	"Returned line numbers are 1-based and start at `offset + 1`.";

const LIMIT_DESCRIPTION =
	"Maximum number of lines to return. If omitted, the rest of the file from " +
	"`offset` is returned. Output is also truncated at 30000 characters.";

export const ReadTool = {
	name: "Read",
	description:
		"Reads a file from the company brain and returns numbered lines " +
		"(`cat -n` format: 5-character right-aligned line number, tab, content). " +
		"Use after `Grep` or `Glob` has identified a file you want to inspect " +
		"in full. Supports `offset` (0-based line number to start at) and " +
		"`limit` (line count) for paging through large files. Output is " +
		"truncated at 30000 characters; page with offset/limit if you need more.",
	input_schema: {
		type: "object",
		properties: {
			path: { type: "string", description: PATH_DESCRIPTION },
			offset: { type: "number", description: OFFSET_DESCRIPTION },
			limit: { type: "number", description: LIMIT_DESCRIPTION },
		},
		required: ["path"],
	},
} satisfies Anthropic.Tool;

export async function executeRead(input: ReadInput, storage: BrainStorage): Promise<ToolResult> {
	let content: string;
	try {
		content = await storage.read(input.path, { offset: input.offset, limit: input.limit });
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		if ((err as NodeJS.ErrnoException).code === "ENOENT") {
			return {
				stdout: "",
				stderr: `Read: ${input.path}: No such file or directory`,
				exitCode: 1,
			};
		}
		if (/escapes brain root|absolute paths not allowed/i.test(message)) {
			return {
				stdout: "",
				stderr: `Read: ${input.path}: ${message}`,
				exitCode: 2,
			};
		}
		return { stdout: "", stderr: `Read: ${input.path}: ${message}`, exitCode: 1 };
	}

	const lines = content.split("\n");
	const startLineNo = (input.offset ?? 0) + 1;
	const numbered = lines.map(
		(line, idx) => `${String(startLineNo + idx).padStart(5, " ")}\t${line}`,
	);
	return { stdout: truncate(numbered.join("\n")), stderr: "", exitCode: 0 };
}

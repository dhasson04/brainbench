// Tool registry + dispatcher. `TOOLS` is the array passed to
// `client.messages.create({ tools: TOOLS, ... })` in the agent loop;
// `executeTool` is the inverse — given a tool-use block from the model,
// route it to the matching executor.
//
// The Anthropic SDK validates tool inputs against each tool's `input_schema`
// at the wire boundary, so per-executor casts are sufficient — no runtime
// schema library needed at this layer.

import type Anthropic from "@anthropic-ai/sdk";
import type { BrainStorage } from "../../lib/storage";
import type { ToolResult } from "./_shared";
import { type BashInput, BashTool, executeBash } from "./bash";
import { executeGlob, type GlobInput, GlobTool } from "./glob";
import { executeGrep, type GrepInput, GrepTool } from "./grep";
import { executeRead, type ReadInput, ReadTool } from "./read";

export type { ToolResult } from "./_shared";

export type ToolName = "Bash" | "Grep" | "Glob" | "Read";

export const TOOLS: readonly Anthropic.Tool[] = [BashTool, GrepTool, GlobTool, ReadTool];

type Executor = (input: unknown, storage: BrainStorage) => Promise<ToolResult>;

const EXECUTORS: Record<string, Executor> = {
	Bash: (i, s) => executeBash(i as BashInput, s),
	Grep: (i, s) => executeGrep(i as GrepInput, s),
	Glob: (i, s) => executeGlob(i as GlobInput, s),
	Read: (i, s) => executeRead(i as ReadInput, s),
};

export async function executeTool(
	name: string,
	input: unknown,
	storage: BrainStorage,
): Promise<ToolResult> {
	const executor = EXECUTORS[name];
	if (!executor) {
		return { stdout: "", stderr: `Unknown tool: ${name}`, exitCode: 127 };
	}
	return executor(input, storage);
}

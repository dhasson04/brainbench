// Reference BrainBench agent using Anthropic's Claude.
//
// This is the canonical implementation of the `Agent` interface — a tight
// tool-use loop with the four BrainBench tools (Bash, Grep, Glob, Read)
// pointed at the corpus storage. Plug in any model by changing the `MODEL`
// constant or by writing a sibling `examples/openai-agent.ts` etc.
//
// Requires the ANTHROPIC_API_KEY environment variable.
//
// Usage (via the harness):
//   bun run bench/harness.ts --agent examples/claude-agent.ts \
//                            --tasks bench/tasks.jsonl \
//                            --corpus corpus

import Anthropic from "@anthropic-ai/sdk";
import { executeTool, TOOLS } from "../bench/tools";
import type { AgentResult } from "../bench/types";
import type { BrainStorage } from "../lib/storage";

const MODEL = process.env.BRAINBENCH_AGENT_MODEL ?? "claude-sonnet-4-6-20250620";
const MAX_TURNS = 30;

const SYSTEM_PROMPT = `You are answering questions about a private knowledge corpus — a markdown vault structured like a company's "second brain." Each file is a markdown document with YAML frontmatter (name, type, description, dates, sources) and a body with two sections separated by a "---" line: "Compiled Truth" (current synthesis) above, then "Timeline" (dated events) and "See Also" (related entities) below.

You have four tools to navigate the corpus:
- Glob: find files by glob pattern (e.g. "people/*.md", "**/*-pricing-*.md")
- Grep: search file contents for a regex
- Read: read a specific file (returns numbered lines)
- Bash: small allow-listed shell utilities (ls, cat, head, find — sandboxed to the corpus)

Start by reading AGENTS.md at the corpus root — it explains the directory taxonomy and where each entity type lives. RESOLVER.md explains how to disambiguate when multiple files might match.

Cross-references in the corpus use [[entity-slug]] wikilinks. The slug equals the filename without the .md extension. To follow a reference like [[lina]], read the matching file (likely people/lina.md).

Answer the user's question by reading the corpus. Cite specific files when you state facts. Keep answers concise and grounded in what's actually written — do not invent or infer beyond the source. If the corpus does not contain the answer, say so plainly.`;

const agent = async (question: string, storage: BrainStorage): Promise<AgentResult> => {
	const client = new Anthropic();
	const messages: Anthropic.MessageParam[] = [{ role: "user", content: question }];
	const filesRead: string[] = [];
	let toolCalls = 0;
	let tokensIn = 0;
	let tokensOut = 0;

	for (let turn = 0; turn < MAX_TURNS; turn++) {
		const response = await client.messages.create({
			model: MODEL,
			max_tokens: 4096,
			system: SYSTEM_PROMPT,
			tools: TOOLS as Anthropic.Tool[],
			messages,
		});

		tokensIn += response.usage.input_tokens;
		tokensOut += response.usage.output_tokens;

		messages.push({ role: "assistant", content: response.content });

		if (response.stop_reason === "end_turn" || response.stop_reason === "stop_sequence") {
			const answer = response.content
				.filter((b): b is Anthropic.TextBlock => b.type === "text")
				.map((b) => b.text)
				.join("\n")
				.trim();
			return {
				answer,
				tool_calls: toolCalls,
				files_read: filesRead,
				tokens_in: tokensIn,
				tokens_out: tokensOut,
			};
		}

		const toolUses = response.content.filter(
			(b): b is Anthropic.ToolUseBlock => b.type === "tool_use",
		);
		if (toolUses.length === 0) {
			return {
				answer: response.content
					.filter((b): b is Anthropic.TextBlock => b.type === "text")
					.map((b) => b.text)
					.join("\n"),
				tool_calls: toolCalls,
				files_read: filesRead,
				tokens_in: tokensIn,
				tokens_out: tokensOut,
			};
		}

		const toolResults: Anthropic.ToolResultBlockParam[] = [];
		for (const use of toolUses) {
			toolCalls++;
			if (use.name === "Read") {
				const input = use.input as { path?: string };
				if (input.path) filesRead.push(input.path);
			}
			const result = await executeTool(use.name, use.input, storage);
			const text = formatToolResult(result);
			toolResults.push({
				type: "tool_result",
				tool_use_id: use.id,
				content: text,
				is_error: result.exitCode !== 0,
			});
		}
		messages.push({ role: "user", content: toolResults });
	}

	return {
		answer: `[agent hit MAX_TURNS=${MAX_TURNS} without producing a final answer]`,
		tool_calls: toolCalls,
		files_read: filesRead,
		tokens_in: tokensIn,
		tokens_out: tokensOut,
	};
};

function formatToolResult(r: { stdout: string; stderr: string; exitCode: number }): string {
	if (r.exitCode === 0) return r.stdout;
	const parts: string[] = [];
	if (r.stdout) parts.push(r.stdout);
	if (r.stderr) parts.push(`[stderr] ${r.stderr}`);
	parts.push(`[exit ${r.exitCode}]`);
	return parts.join("\n");
}

export default agent;

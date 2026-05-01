// Grading logic. Three strategies:
//   - "facts":  every expected_fact must appear (case-insensitive substring)
//               in the agent's answer.
//   - "files":  the agent must have Read at least one of expected_files.
//   - "judge":  call an LLM with (question, expected_answer, agent_answer)
//               and ask for a binary pass/fail. Used for prose-y answers
//               where exact phrasing varies but meaning matters.
//
// LLM-judge defaults to claude-haiku-4-5 (cheap; judges are easier than the
// agent task itself). Override via BRAINBENCH_JUDGE_MODEL env var.

import Anthropic from "@anthropic-ai/sdk";
import type { AgentResult, Task } from "./types";

const JUDGE_MODEL = process.env.BRAINBENCH_JUDGE_MODEL ?? "claude-haiku-4-5-20251001";

export type GradeOutcome = {
	passed: boolean;
	detail: string;
};

export async function gradeTask(task: Task, result: AgentResult): Promise<GradeOutcome> {
	switch (task.grade) {
		case "facts":
			return gradeFacts(task, result);
		case "files":
			return gradeFiles(task, result);
		case "judge":
			return gradeJudge(task, result);
	}
}

function gradeFacts(task: Task, result: AgentResult): GradeOutcome {
	const facts = task.expected_facts ?? [];
	if (facts.length === 0) {
		return { passed: false, detail: "task.expected_facts missing or empty" };
	}
	const answer = result.answer.toLowerCase();
	const missing = facts.filter((f) => !answer.includes(f.toLowerCase()));
	if (missing.length === 0) {
		return { passed: true, detail: `all ${facts.length} facts present` };
	}
	return {
		passed: false,
		detail: `missing facts: ${missing.map((m) => JSON.stringify(m)).join(", ")}`,
	};
}

function gradeFiles(task: Task, result: AgentResult): GradeOutcome {
	const expected = task.expected_files ?? [];
	if (expected.length === 0) {
		return { passed: false, detail: "task.expected_files missing or empty" };
	}
	const hit = expected.find((f) => result.files_read.includes(f));
	if (hit) {
		return { passed: true, detail: `read ${hit}` };
	}
	return {
		passed: false,
		detail: `none of [${expected.join(", ")}] in files_read=[${result.files_read.join(", ")}]`,
	};
}

async function gradeJudge(task: Task, result: AgentResult): Promise<GradeOutcome> {
	if (!task.expected_answer) {
		return { passed: false, detail: "task.expected_answer missing" };
	}
	const client = new Anthropic();
	const prompt = `You are grading an agent's answer to a knowledge-base question.

Question: ${task.question}

Reference answer (correct):
${task.expected_answer}

Agent's answer:
${result.answer}

Did the agent's answer convey the same key information as the reference? Minor phrasing differences are fine. Missing key facts or contradicting the reference is a fail.

Respond with exactly one word on the first line: PASS or FAIL.
On the second line, give a one-sentence reason.`;

	const response = await client.messages.create({
		model: JUDGE_MODEL,
		max_tokens: 200,
		messages: [{ role: "user", content: prompt }],
	});

	const text = response.content
		.filter((b): b is Anthropic.TextBlock => b.type === "text")
		.map((b) => b.text)
		.join("");

	const lines = text.trim().split("\n");
	const verdict = (lines[0] ?? "").trim().toUpperCase();
	const reason = (lines[1] ?? "").trim();
	return {
		passed: verdict.startsWith("PASS"),
		detail: `judge: ${verdict} — ${reason}`,
	};
}

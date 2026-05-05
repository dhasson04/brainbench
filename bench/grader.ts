// Grading logic. A task may specify any combination of:
//   - expected_facts:    strings that MUST appear in the answer
//   - forbidden_facts:   strings that MUST NOT appear (hallucination check)
//   - expected_files:    candidate corpus files; agent must have Read at least
//                        `min_files_read` of them (provenance check)
//   - judge_against:     reference answer compared by LLM judge
//
// Every specified criterion runs. The task passes only if ALL specified
// criteria pass. A task with no criteria fails (likely an authoring bug).
//
// LLM-judge defaults to claude-haiku-4-5; override via BRAINBENCH_JUDGE_MODEL.

import Anthropic from "@anthropic-ai/sdk";
import type { AgentResult, CheckResult, GradeOutcome, Task } from "./types";

const JUDGE_MODEL = process.env.BRAINBENCH_JUDGE_MODEL ?? "claude-haiku-4-5-20251001";

export async function gradeTask(task: Task, result: AgentResult): Promise<GradeOutcome> {
	const checks: CheckResult[] = [];

	if (task.expected_facts && task.expected_facts.length > 0) {
		checks.push(gradeFacts(task.expected_facts, result));
	}
	if (task.forbidden_facts && task.forbidden_facts.length > 0) {
		checks.push(gradeForbiddenFacts(task.forbidden_facts, result));
	}
	if (task.expected_files && task.expected_files.length > 0) {
		checks.push(gradeFiles(task.expected_files, task.min_files_read ?? 1, result));
	}
	if (task.judge_against) {
		checks.push(await gradeJudge(task.question, task.judge_against, result));
	}

	if (checks.length === 0) {
		return {
			passed: false,
			detail: "no grading criteria specified on task (authoring bug)",
			checks: [],
		};
	}

	const passed = checks.every((c) => c.passed);
	const detail = checks.map((c) => `${c.passed ? "✓" : "✗"} ${c.name}: ${c.detail}`).join(" | ");
	return { passed, detail, checks };
}

function gradeFacts(facts: string[], result: AgentResult): CheckResult {
	const answer = result.answer.toLowerCase();
	const missing = facts.filter((f) => !answer.includes(f.toLowerCase()));
	if (missing.length === 0) {
		return { name: "facts", passed: true, detail: `all ${facts.length} present` };
	}
	return {
		name: "facts",
		passed: false,
		detail: `missing ${missing.map((m) => JSON.stringify(m)).join(", ")}`,
	};
}

function gradeForbiddenFacts(forbidden: string[], result: AgentResult): CheckResult {
	const answer = result.answer.toLowerCase();
	const present = forbidden.filter((f) => answer.includes(f.toLowerCase()));
	if (present.length === 0) {
		return {
			name: "forbidden_facts",
			passed: true,
			detail: `none of ${forbidden.length} forbidden present`,
		};
	}
	return {
		name: "forbidden_facts",
		passed: false,
		detail: `hallucinated ${present.map((p) => JSON.stringify(p)).join(", ")}`,
	};
}

function gradeFiles(expected: string[], minRead: number, result: AgentResult): CheckResult {
	const hits = expected.filter((f) => result.files_read.includes(f));
	if (hits.length >= minRead) {
		return {
			name: "files",
			passed: true,
			detail: `read ${hits.length}/${minRead} required (${hits.join(", ")})`,
		};
	}
	return {
		name: "files",
		passed: false,
		detail: `read only ${hits.length} of ${expected.length} expected (need ${minRead})`,
	};
}

async function gradeJudge(
	question: string,
	expected: string,
	result: AgentResult,
): Promise<CheckResult> {
	const client = new Anthropic();
	const prompt = `You are grading an agent's answer to a knowledge-base question.

Question: ${question}

Reference answer (correct):
${expected}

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
		name: "judge",
		passed: verdict.startsWith("PASS"),
		detail: `${verdict} — ${reason}`,
	};
}

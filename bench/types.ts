// Shared task + result types for the BrainBench harness.
// Tasks live in JSONL files (one task per line).
//
// A task can specify multiple grading criteria. ALL specified criteria must
// pass for the task itself to pass. This lets a single task simultaneously
// require certain facts, forbid hallucinated facts, and force the agent to
// ground its answer in specific source files.

import type { BrainStorage } from "../lib/storage";

export type Difficulty = "medium" | "hard";

export type Task = {
	id: string;
	question: string;
	// Free-form capability axis. Examples: "single-hop", "multi-hop",
	// "negation", "temporal", "aggregation", "provenance", "contradiction",
	// "disambiguation", "long-tail".
	tier: string;
	difficulty: Difficulty;

	// --- Grading criteria. Any combination may be specified. ALL must pass. ---

	// Strings that MUST appear (case-insensitive substring) in the answer.
	expected_facts?: string[];

	// Strings that MUST NOT appear in the answer. Catches hallucination.
	forbidden_facts?: string[];

	// Candidate corpus files the agent should Read. The agent must Read at
	// least `min_files_read` of these (default 1) for the check to pass.
	expected_files?: string[];
	min_files_read?: number;

	// LLM-judge reference answer. If set, an LLM judge compares the agent's
	// answer to this and returns PASS/FAIL.
	judge_against?: string;

	notes?: string;
};

export type AgentResult = {
	answer: string;
	tool_calls: number;
	files_read: string[];
	tokens_in?: number;
	tokens_out?: number;
};

// The contract every agent implementation must satisfy. The harness is
// agnostic to which LLM the agent calls — it just gets back the result.
export type Agent = (question: string, storage: BrainStorage) => Promise<AgentResult>;

export type CheckName = "facts" | "forbidden_facts" | "files" | "judge";

export type CheckResult = {
	name: CheckName;
	passed: boolean;
	detail: string;
};

export type GradeOutcome = {
	passed: boolean;
	detail: string;
	checks: CheckResult[];
};

export type TaskResult = {
	task: Task;
	result: AgentResult;
	passed: boolean;
	grade_detail: string;
	checks: CheckResult[];
	duration_ms: number;
};

export type BenchSummary = {
	total: number;
	passed: number;
	results: TaskResult[];
	by_tier: Record<string, { total: number; passed: number }>;
	by_difficulty: Record<string, { total: number; passed: number }>;
};

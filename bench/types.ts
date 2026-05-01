// Shared task + result types for the BrainBench harness.
// Tasks live in JSONL files (one task per line).

import type { BrainStorage } from "../lib/storage";

export type GradeMethod = "facts" | "judge" | "files";

export type Task = {
	id: string;
	question: string;
	tier: "single-hop" | "multi-hop" | "negation" | "temporal";
	grade: GradeMethod;
	// "facts" grader: every string here must appear (case-insensitive) in the
	// agent's answer for the task to pass.
	expected_facts?: string[];
	// "judge" grader: passed to an LLM-judge as the reference answer.
	expected_answer?: string;
	// "files" grader: agent must read at least one of these corpus files.
	expected_files?: string[];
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

export type TaskResult = {
	task: Task;
	result: AgentResult;
	passed: boolean;
	grade_detail: string;
	duration_ms: number;
};

export type BenchSummary = {
	total: number;
	passed: number;
	results: TaskResult[];
	by_tier: Record<string, { total: number; passed: number }>;
};

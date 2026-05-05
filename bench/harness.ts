#!/usr/bin/env bun
// BrainBench harness. Loads a JSONL of tasks, runs each through a pluggable
// `Agent` against the corpus, scores the result, prints a summary.
//
// Usage:
//   bun run bench/harness.ts --agent examples/claude-agent.ts \
//                            --tasks bench/tasks.jsonl \
//                            --corpus corpus
//
// The --agent argument is a path to a .ts file whose default export is an
// `Agent` function. This lets adopters plug in any LLM without modifying
// the harness.

import fs from "node:fs/promises";
import path from "node:path";
import { LocalFsStorage } from "../lib/storage";
import { gradeTask } from "./grader";
import type { Agent, BenchSummary, Task, TaskResult } from "./types";

type Args = {
	agent: string;
	tasks: string;
	corpus: string;
	limit?: number;
};

function parseArgs(argv: string[]): Args {
	const args: Partial<Args> = {};
	for (let i = 0; i < argv.length; i++) {
		const a = argv[i];
		if (a === "--agent") args.agent = argv[++i];
		else if (a === "--tasks") args.tasks = argv[++i];
		else if (a === "--corpus") args.corpus = argv[++i];
		else if (a === "--limit") args.limit = Number(argv[++i]);
	}
	if (!args.agent || !args.tasks || !args.corpus) {
		console.error(
			"usage: bun run bench/harness.ts --agent <path.ts> --tasks <path.jsonl> --corpus <dir> [--limit N]",
		);
		process.exit(2);
	}
	return args as Args;
}

async function loadTasks(filePath: string, limit?: number): Promise<Task[]> {
	const raw = await fs.readFile(filePath, "utf8");
	const tasks: Task[] = raw
		.split("\n")
		.filter((line) => line.trim().length > 0)
		.map((line) => JSON.parse(line) as Task);
	return limit ? tasks.slice(0, limit) : tasks;
}

async function loadAgent(filePath: string): Promise<Agent> {
	const abs = path.resolve(filePath);
	const mod = (await import(abs)) as { default: Agent };
	if (typeof mod.default !== "function") {
		throw new Error(`${filePath} must default-export an Agent function`);
	}
	return mod.default;
}

async function main() {
	const args = parseArgs(process.argv.slice(2));

	const tasks = await loadTasks(args.tasks, args.limit);
	const agent = await loadAgent(args.agent);
	const storage = new LocalFsStorage(args.corpus);

	console.log(`BrainBench harness`);
	console.log(`  agent:  ${args.agent}`);
	console.log(`  tasks:  ${args.tasks} (${tasks.length} loaded)`);
	console.log(`  corpus: ${args.corpus}`);
	console.log("");

	const results: TaskResult[] = [];
	for (const task of tasks) {
		const t0 = Date.now();
		const agentResult = await agent(task.question, storage);
		const grade = await gradeTask(task, agentResult);
		const duration_ms = Date.now() - t0;
		const taskResult: TaskResult = {
			task,
			result: agentResult,
			passed: grade.passed,
			grade_detail: grade.detail,
			checks: grade.checks,
			duration_ms,
		};
		results.push(taskResult);
		const mark = grade.passed ? "✅" : "❌";
		console.log(
			`${mark} [${task.difficulty}/${task.tier}] ${task.id}  (${duration_ms}ms, ${agentResult.tool_calls} tool calls)`,
		);
		console.log(`   Q: ${task.question}`);
		console.log(`   ${grade.detail}`);
		console.log("");
	}

	const summary: BenchSummary = {
		total: results.length,
		passed: results.filter((r) => r.passed).length,
		results,
		by_tier: {},
		by_difficulty: {},
	};
	for (const r of results) {
		const tier = r.task.tier;
		if (!summary.by_tier[tier]) summary.by_tier[tier] = { total: 0, passed: 0 };
		summary.by_tier[tier].total++;
		if (r.passed) summary.by_tier[tier].passed++;

		const diff = r.task.difficulty;
		if (!summary.by_difficulty[diff]) summary.by_difficulty[diff] = { total: 0, passed: 0 };
		summary.by_difficulty[diff].total++;
		if (r.passed) summary.by_difficulty[diff].passed++;
	}

	console.log("─".repeat(60));
	console.log(`Score: ${summary.passed} / ${summary.total}`);
	console.log("By difficulty:");
	for (const [diff, counts] of Object.entries(summary.by_difficulty).sort()) {
		console.log(`  ${diff.padEnd(14)} ${counts.passed} / ${counts.total}`);
	}
	console.log("By tier:");
	for (const [tier, counts] of Object.entries(summary.by_tier).sort()) {
		console.log(`  ${tier.padEnd(14)} ${counts.passed} / ${counts.total}`);
	}

	process.exit(summary.passed === summary.total ? 0 : 1);
}

await main();

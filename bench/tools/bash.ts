// The `Bash` tool — a constrained, read-only filesystem search interface
// surfaced to the agent as if it were the native shell. We don't shell out to
// real binaries; each allow-listed command is implemented in TypeScript over
// `BrainStorage` so we keep full control of output format, scoping, and safety.
//
// Phase-1 allow-list: ls, cat, head, tail, wc, find, grep. Pipes, redirection,
// and command substitution are rejected — the model should chain calls instead.
// The wider read-only allow-list (sort, uniq, cut, sed, awk) is deferred until
// benchmark failures prove the need.

import type Anthropic from "@anthropic-ai/sdk";
import type { BrainStorage, StorageEntry } from "../../lib/storage";
import { errorResult, makeNotFound, type ToolResult, truncate } from "./_shared";

export type BashInput = {
	command: string;
	timeout_ms?: number;
};

export type BashResult = ToolResult;

const COMMAND_DESCRIPTION =
	"The shell command to execute. Must use only the allow-listed binaries " +
	"(ls, cat, head, tail, wc, find, grep). Quote paths that contain spaces. " +
	"Prefer Grep, Glob, or Read when those tools fit — Bash is for ad-hoc " +
	"inspection that does not. Pipes, redirection, and command substitution " +
	"are not supported; chain via successive tool calls instead.";

const TIMEOUT_DESCRIPTION =
	"Optional timeout in milliseconds. Default 15000, max 60000. " +
	"Most filesystem operations return well under a second; raise this only " +
	"when working over very large brains.";

export const BashTool = {
	name: "Bash",
	description:
		"Executes a read-only shell command inside the company brain directory. " +
		"Use for ad-hoc filesystem inspection that does not fit Grep, Glob, or " +
		"Read — for example counting matches with `wc -l` or one-off `find` " +
		"invocations. The working directory is the brain root. Only the " +
		"following binaries are available: ls, cat, head, tail, wc, find, grep. " +
		"Network, write, and process-spawning operations are blocked. Each call " +
		"is stateless (no persistent shell). Pipes, redirection, and command " +
		"substitution are not supported in this tool — chain via successive " +
		"tool calls instead. Output is truncated at 30000 characters.",
	input_schema: {
		type: "object",
		properties: {
			command: { type: "string", description: COMMAND_DESCRIPTION },
			timeout_ms: { type: "number", description: TIMEOUT_DESCRIPTION },
		},
		required: ["command"],
	},
} satisfies Anthropic.Tool;

export async function executeBash(input: BashInput, storage: BrainStorage): Promise<BashResult> {
	let tokens: string[];
	try {
		rejectShellMeta(input.command);
		tokens = tokenize(input.command);
	} catch (err) {
		return { stdout: "", stderr: (err as Error).message, exitCode: 2 };
	}
	if (tokens.length === 0) {
		return { stdout: "", stderr: "empty command", exitCode: 2 };
	}
	const [bin, ...args] = tokens as [string, ...string[]];
	const handler = HANDLERS[bin];
	if (!handler) {
		return {
			stdout: "",
			stderr: `${bin}: command not found or not allowed`,
			exitCode: 127,
		};
	}
	const result = await handler(args, storage);
	return { ...result, stdout: truncate(result.stdout) };
}

type Handler = (args: string[], storage: BrainStorage) => Promise<BashResult>;

const HANDLERS: Record<string, Handler> = {
	ls: handleLs,
	cat: handleCat,
	head: handleHead,
	tail: handleTail,
	wc: handleWc,
	find: handleFind,
	grep: handleGrep,
};

async function handleLs(args: string[], storage: BrainStorage): Promise<BashResult> {
	let longFormat = false;
	const positional: string[] = [];
	for (const a of args) {
		if (a === "-l") longFormat = true;
		else if (a === "-la" || a === "-al") longFormat = true;
		else if (a.startsWith("-")) {
			// Silently ignore other ls flags for Phase 1.
		} else {
			positional.push(a);
		}
	}
	const targetPath = positional[0] ?? ".";
	try {
		const entries = await storage.list(targetPath);
		const lines = formatList(entries, longFormat);
		return { stdout: `${lines.join("\n")}${lines.length ? "\n" : ""}`, stderr: "", exitCode: 0 };
	} catch (err) {
		return errorResult("ls", targetPath, err);
	}
}

function formatList(entries: StorageEntry[], longFormat: boolean): string[] {
	const sorted = [...entries].sort((a, b) => a.path.localeCompare(b.path));
	if (!longFormat) {
		return sorted.map((e) => path_basename(e.path) + (e.type === "dir" ? "/" : ""));
	}
	return sorted.map((e) => {
		const name = path_basename(e.path) + (e.type === "dir" ? "/" : "");
		const size = e.size ?? 0;
		const mtime = e.mtime ? e.mtime.toISOString() : "";
		const kind = e.type === "dir" ? "d" : "f";
		return `${kind} ${String(size).padStart(8, " ")} ${mtime} ${name}`;
	});
}

async function handleCat(args: string[], storage: BrainStorage): Promise<BashResult> {
	const paths = args.filter((a) => !a.startsWith("-"));
	if (paths.length === 0) {
		return { stdout: "", stderr: "cat: missing operand", exitCode: 2 };
	}
	let stdout = "";
	for (const p of paths) {
		try {
			stdout += await storage.read(p);
		} catch (err) {
			return errorResult("cat", p, err, stdout);
		}
	}
	return { stdout, stderr: "", exitCode: 0 };
}

async function handleHead(args: string[], storage: BrainStorage): Promise<BashResult> {
	const { count, paths } = parseLineCountArgs(args, 10);
	const target = paths[0];
	if (target === undefined) {
		return { stdout: "", stderr: "head: missing operand", exitCode: 2 };
	}
	try {
		const content = await storage.read(target);
		const lines = content.split("\n");
		const slice = lines.slice(0, count).join("\n");
		return { stdout: `${slice}\n`, stderr: "", exitCode: 0 };
	} catch (err) {
		return errorResult("head", target, err);
	}
}

async function handleTail(args: string[], storage: BrainStorage): Promise<BashResult> {
	const { count, paths } = parseLineCountArgs(args, 10);
	const target = paths[0];
	if (target === undefined) {
		return { stdout: "", stderr: "tail: missing operand", exitCode: 2 };
	}
	try {
		const content = await storage.read(target);
		const lines = content.split("\n");
		// `split` on a trailing newline produces a trailing empty element; drop it
		// so `tail -n 1` returns the actual last line, not the trailing "".
		if (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
		const slice = lines.slice(-count).join("\n");
		return { stdout: `${slice}\n`, stderr: "", exitCode: 0 };
	} catch (err) {
		return errorResult("tail", target, err);
	}
}

async function handleWc(args: string[], storage: BrainStorage): Promise<BashResult> {
	let mode: "l" | "w" | "c" | "all" = "all";
	const paths: string[] = [];
	for (const a of args) {
		if (a === "-l") mode = "l";
		else if (a === "-w") mode = "w";
		else if (a === "-c" || a === "-m") mode = "c";
		else if (a.startsWith("-")) {
			// ignore
		} else {
			paths.push(a);
		}
	}
	const target = paths[0];
	if (target === undefined) {
		return { stdout: "", stderr: "wc: missing operand", exitCode: 2 };
	}
	try {
		const content = await storage.read(target);
		const lines = content.split("\n").length - (content.endsWith("\n") ? 1 : 0);
		const words = content.split(/\s+/).filter(Boolean).length;
		const chars = content.length;
		let stdout: string;
		if (mode === "l") stdout = `${lines} ${target}\n`;
		else if (mode === "w") stdout = `${words} ${target}\n`;
		else if (mode === "c") stdout = `${chars} ${target}\n`;
		else stdout = `${lines} ${words} ${chars} ${target}\n`;
		return { stdout, stderr: "", exitCode: 0 };
	} catch (err) {
		return errorResult("wc", target, err);
	}
}

async function handleFind(args: string[], storage: BrainStorage): Promise<BashResult> {
	let cwd = ".";
	let namePattern: string | null = null;
	let typeFilter: "f" | "d" | null = null;
	let i = 0;
	const first = args[0];
	if (first !== undefined && !first.startsWith("-")) {
		cwd = first;
		i = 1;
	}
	for (; i < args.length; i++) {
		const a = args[i];
		if (a === "-name") {
			namePattern = args[++i] ?? null;
		} else if (a === "-type") {
			const t = args[++i];
			if (t === "f" || t === "d") typeFilter = t;
		} else {
			// ignore unknown predicates for Phase 1
		}
	}
	try {
		const pattern = namePattern ? `**/${namePattern}` : "**/*";
		const matches = await storage.glob(pattern, { cwd });
		const filtered: string[] = [];
		for (const m of matches) {
			if (typeFilter) {
				const entry = await storage.stat(m);
				if (!entry) continue;
				if (typeFilter === "f" && entry.type !== "file") continue;
				if (typeFilter === "d" && entry.type !== "dir") continue;
			}
			filtered.push(m);
		}
		const stdout = filtered.length === 0 ? "" : `${filtered.join("\n")}\n`;
		return { stdout, stderr: "", exitCode: 0 };
	} catch (err) {
		return errorResult("find", cwd, err);
	}
}

async function handleGrep(args: string[], storage: BrainStorage): Promise<BashResult> {
	let caseInsensitive = false;
	let showLineNumbers = false;
	let recursive = false;
	let filesWithMatches = false;
	const positional: string[] = [];
	for (const a of args) {
		if (a.startsWith("-") && a.length > 1 && !a.startsWith("--")) {
			for (const c of a.slice(1)) {
				if (c === "i") caseInsensitive = true;
				else if (c === "n") showLineNumbers = true;
				else if (c === "r" || c === "R") recursive = true;
				else if (c === "l") filesWithMatches = true;
				// silently ignore unknown short flags
			}
		} else if (a.startsWith("--")) {
			// ignore long flags for Phase 1
		} else {
			positional.push(a);
		}
	}
	if (positional.length < 1) {
		return { stdout: "", stderr: "grep: missing pattern", exitCode: 2 };
	}
	const [pattern, ...paths] = positional as [string, ...string[]];
	if (paths.length === 0) {
		return { stdout: "", stderr: "grep: missing path", exitCode: 2 };
	}
	const flags = caseInsensitive ? "i" : "";
	let re: RegExp;
	try {
		re = new RegExp(pattern, flags);
	} catch (err) {
		return { stdout: "", stderr: `grep: invalid pattern: ${(err as Error).message}`, exitCode: 2 };
	}
	const targets: string[] = [];
	for (const p of paths) {
		try {
			const entry = await storage.stat(p);
			if (!entry) {
				return errorResult("grep", p, makeNotFound());
			}
			if (entry.type === "dir") {
				if (!recursive) {
					return {
						stdout: "",
						stderr: `grep: ${p}: Is a directory`,
						exitCode: 2,
					};
				}
				const sub = await storage.glob("**/*", { cwd: p });
				for (const m of sub) {
					const e2 = await storage.stat(m);
					if (e2?.type === "file") targets.push(m);
				}
			} else {
				targets.push(entry.path);
			}
		} catch (err) {
			return errorResult("grep", p, err);
		}
	}
	const out: string[] = [];
	const seenFiles = new Set<string>();
	for (const t of targets) {
		const content = await storage.read(t);
		const lines = content.split("\n");
		for (const [li, line] of lines.entries()) {
			if (re.test(line)) {
				if (filesWithMatches) {
					if (!seenFiles.has(t)) {
						seenFiles.add(t);
						out.push(t);
					}
					break;
				}
				const prefix = showLineNumbers ? `${t}:${li + 1}:` : targets.length > 1 ? `${t}:` : "";
				out.push(`${prefix}${line}`);
			}
		}
	}
	const stdout = out.length === 0 ? "" : `${out.join("\n")}\n`;
	const exitCode = out.length === 0 ? 1 : 0;
	return { stdout, stderr: "", exitCode };
}

// --- helpers ---

function tokenize(command: string): string[] {
	const tokens: string[] = [];
	let current = "";
	let inSingle = false;
	let inDouble = false;
	let started = false;
	for (let i = 0; i < command.length; i++) {
		const c = command.charAt(i);
		if (c === "'" && !inDouble) {
			inSingle = !inSingle;
			started = true;
			continue;
		}
		if (c === '"' && !inSingle) {
			inDouble = !inDouble;
			started = true;
			continue;
		}
		if (c === "\\" && !inSingle) {
			i++;
			if (i < command.length) {
				current += command.charAt(i);
				started = true;
			}
			continue;
		}
		if (!inSingle && !inDouble && /\s/.test(c)) {
			if (started) {
				tokens.push(current);
				current = "";
				started = false;
			}
			continue;
		}
		current += c;
		started = true;
	}
	if (inSingle || inDouble) throw new Error("Unterminated quote in command");
	if (started) tokens.push(current);
	return tokens;
}

function rejectShellMeta(command: string): void {
	let inSingle = false;
	let inDouble = false;
	for (let i = 0; i < command.length; i++) {
		const c = command[i];
		if (c === "'" && !inDouble) inSingle = !inSingle;
		else if (c === '"' && !inSingle) inDouble = !inDouble;
		else if (!inSingle && !inDouble) {
			if (c === "|" || c === ">" || c === "<" || c === ";" || c === "&") {
				throw new Error(`Shell metacharacter '${c}' is not allowed`);
			}
			if (c === "`") {
				throw new Error("Backtick command substitution is not allowed");
			}
			if (c === "$" && command[i + 1] === "(") {
				throw new Error("Command substitution `$(...)` is not allowed");
			}
		}
	}
}

function parseLineCountArgs(
	args: string[],
	defaultCount: number,
): {
	count: number;
	paths: string[];
} {
	let count = defaultCount;
	const paths: string[] = [];
	for (let i = 0; i < args.length; i++) {
		const a = args[i];
		if (a === undefined) continue;
		if (a === "-n") {
			const next = args[++i];
			const parsed = next ? Number.parseInt(next, 10) : NaN;
			if (!Number.isNaN(parsed)) count = parsed;
		} else if (/^-\d+$/.test(a)) {
			count = Number.parseInt(a.slice(1), 10);
		} else if (a.startsWith("-")) {
			// ignore
		} else {
			paths.push(a);
		}
	}
	return { count, paths };
}

function path_basename(p: string): string {
	const idx = p.lastIndexOf("/");
	return idx === -1 ? p : p.slice(idx + 1);
}

// Primitives shared by every Phase-1 tool. Each tool returns the same
// shell-shaped { stdout, stderr, exitCode } so the dispatcher and agent loop
// can stringify uniformly without per-tool branching.

export const TRUNCATION_LIMIT = 30000;

export type ToolResult = {
	stdout: string;
	stderr: string;
	exitCode: number;
};

export function truncate(s: string): string {
	if (s.length <= TRUNCATION_LIMIT) return s;
	return `${s.slice(0, TRUNCATION_LIMIT)}\n[...output truncated at ${TRUNCATION_LIMIT} chars]`;
}

export function errorResult(
	bin: string,
	target: string,
	err: unknown,
	partialStdout = "",
): ToolResult {
	const code = (err as NodeJS.ErrnoException).code;
	if (code === "ENOENT") {
		return {
			stdout: partialStdout,
			stderr: `${bin}: ${target}: No such file or directory`,
			exitCode: 1,
		};
	}
	const message = err instanceof Error ? err.message : String(err);
	return {
		stdout: partialStdout,
		stderr: `${bin}: ${target}: ${message}`,
		exitCode: 1,
	};
}

export function makeNotFound(): NodeJS.ErrnoException {
	const err = new Error("ENOENT") as NodeJS.ErrnoException;
	err.code = "ENOENT";
	return err;
}

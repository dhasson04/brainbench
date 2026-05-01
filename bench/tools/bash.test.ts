import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { LocalFsStorage } from "../../lib/storage";
import { executeBash } from "./bash";

describe("executeBash", () => {
	let tempRoot: string;
	let storage: LocalFsStorage;

	beforeEach(async () => {
		tempRoot = await fs.mkdtemp(path.join(tmpdir(), "unison-ai-bash-"));
		storage = new LocalFsStorage(tempRoot);
		await fs.mkdir(path.join(tempRoot, "people"), { recursive: true });
		await fs.mkdir(path.join(tempRoot, "projects"), { recursive: true });
		await fs.writeFile(path.join(tempRoot, "README.md"), "# README\nLine 2\nLine 3\nLine 4\n");
		await fs.writeFile(
			path.join(tempRoot, "people", "daniel.md"),
			"# Daniel Hasson\nrole: CEO\nalias: DH\n",
		);
		await fs.writeFile(
			path.join(tempRoot, "people", "andreas.md"),
			"# Andreas\nrole: AI engineer\n",
		);
		await fs.writeFile(
			path.join(tempRoot, "projects", "unison.md"),
			"# Unison\ntagline: AI OS for companies\nstatus: building\n",
		);
	});

	afterEach(async () => {
		await fs.rm(tempRoot, { recursive: true, force: true });
	});

	describe("allow-list and shell-meta rejection", () => {
		test("rejects unknown binary", async () => {
			const r = await executeBash({ command: "rm README.md" }, storage);
			expect(r.exitCode).toBe(127);
			expect(r.stderr).toMatch(/not found or not allowed/);
		});

		test("rejects pipe", async () => {
			const r = await executeBash({ command: "ls | head" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/'\|'/);
		});

		test("rejects redirection", async () => {
			const r = await executeBash({ command: "cat README.md > out.txt" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/'>'/);
		});

		test("rejects command substitution $(...)", async () => {
			const r = await executeBash({ command: "ls $(echo people)" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/substitution/);
		});

		test("rejects backtick substitution", async () => {
			const r = await executeBash({ command: "ls `pwd`" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/Backtick/);
		});

		test("rejects empty command", async () => {
			const r = await executeBash({ command: "   " }, storage);
			expect(r.exitCode).toBe(2);
		});

		test("rejects path traversal via cat", async () => {
			const r = await executeBash({ command: "cat ../etc/passwd" }, storage);
			expect(r.exitCode).toBe(1);
			expect(r.stderr).toMatch(/escapes brain root/);
		});
	});

	describe("ls", () => {
		test("lists root", async () => {
			const r = await executeBash({ command: "ls" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("README.md");
			expect(r.stdout).toContain("people/");
			expect(r.stdout).toContain("projects/");
		});

		test("lists subdirectory", async () => {
			const r = await executeBash({ command: "ls people" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("daniel.md");
			expect(r.stdout).toContain("andreas.md");
		});

		test("ls -l includes size and mtime", async () => {
			const r = await executeBash({ command: "ls -l people" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toMatch(/\d{4}-\d{2}-\d{2}T/);
		});
	});

	describe("cat", () => {
		test("prints a file", async () => {
			const r = await executeBash({ command: "cat README.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("# README");
			expect(r.stdout).toContain("Line 4");
		});

		test("non-existent file returns exit 1", async () => {
			const r = await executeBash({ command: "cat does-not-exist.md" }, storage);
			expect(r.exitCode).toBe(1);
			expect(r.stderr).toMatch(/No such file/);
		});

		test("missing operand returns exit 2", async () => {
			const r = await executeBash({ command: "cat" }, storage);
			expect(r.exitCode).toBe(2);
		});
	});

	describe("head and tail", () => {
		test("head -n 2 returns first two lines", async () => {
			const r = await executeBash({ command: "head -n 2 README.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toBe("# README\nLine 2\n");
		});

		test("tail -n 1 returns last line (excluding trailing newline)", async () => {
			const r = await executeBash({ command: "tail -n 1 README.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toBe("Line 4\n");
		});

		test("head supports the -N shorthand", async () => {
			const r = await executeBash({ command: "head -1 README.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toBe("# README\n");
		});
	});

	describe("wc", () => {
		test("default prints lines, words, chars", async () => {
			const r = await executeBash({ command: "wc README.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toMatch(/^4 \d+ \d+ README\.md/);
		});

		test("wc -l prints just lines", async () => {
			const r = await executeBash({ command: "wc -l README.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout.startsWith("4 ")).toBe(true);
		});
	});

	describe("find", () => {
		test("finds all files by default", async () => {
			const r = await executeBash({ command: "find ." }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("README.md");
			expect(r.stdout).toContain("people/daniel.md");
		});

		test("filters by -name", async () => {
			const r = await executeBash({ command: "find . -name *.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("README.md");
			expect(r.stdout).toContain("people/daniel.md");
		});

		test("filters with quoted pattern", async () => {
			const r = await executeBash({ command: 'find . -name "daniel*"' }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("daniel.md");
			expect(r.stdout).not.toContain("andreas");
		});

		test("can scope to subdir", async () => {
			const r = await executeBash({ command: "find people" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("people/daniel.md");
			expect(r.stdout).not.toContain("README.md");
		});
	});

	describe("grep", () => {
		test("matches lines in a single file", async () => {
			const r = await executeBash({ command: "grep CEO people/daniel.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("role: CEO");
		});

		test("returns exit 1 with no matches", async () => {
			const r = await executeBash({ command: "grep ZZZ people/daniel.md" }, storage);
			expect(r.exitCode).toBe(1);
			expect(r.stdout).toBe("");
		});

		test("-i is case insensitive", async () => {
			const r = await executeBash({ command: "grep -i ceo people/daniel.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("CEO");
		});

		test("-r recursively greps a directory", async () => {
			const r = await executeBash({ command: "grep -r role people" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toContain("daniel.md");
			expect(r.stdout).toContain("andreas.md");
		});

		test("-l lists matching files only", async () => {
			const r = await executeBash({ command: "grep -rl role people" }, storage);
			expect(r.exitCode).toBe(0);
			const lines = r.stdout.trim().split("\n").sort();
			expect(lines).toEqual(["people/andreas.md", "people/daniel.md"]);
		});

		test("rejects directory without -r", async () => {
			const r = await executeBash({ command: "grep role people" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/Is a directory/);
		});

		test("invalid regex returns exit 2", async () => {
			const r = await executeBash({ command: "grep ([ README.md" }, storage);
			expect(r.exitCode).toBe(2);
		});
	});

	describe("output truncation", () => {
		test("truncates output longer than 30000 chars", async () => {
			const big = `${"x".repeat(40000)}\n`;
			await fs.writeFile(path.join(tempRoot, "big.txt"), big);
			const r = await executeBash({ command: "cat big.txt" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout.length).toBeLessThan(big.length);
			expect(r.stdout).toMatch(/output truncated/);
		});
	});
});

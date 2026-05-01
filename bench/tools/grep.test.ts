import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { LocalFsStorage } from "../../lib/storage";
import { executeGrep } from "./grep";

describe("executeGrep", () => {
	let tempRoot: string;
	let storage: LocalFsStorage;

	beforeEach(async () => {
		tempRoot = await fs.mkdtemp(path.join(tmpdir(), "unison-ai-grep-"));
		storage = new LocalFsStorage(tempRoot);
		await fs.mkdir(path.join(tempRoot, "people"), { recursive: true });
		await fs.mkdir(path.join(tempRoot, "projects"), { recursive: true });
		await fs.writeFile(
			path.join(tempRoot, "people", "daniel.md"),
			"# Daniel Hasson\nrole: CEO\nlocation: Amsterdam\n",
		);
		await fs.writeFile(
			path.join(tempRoot, "people", "andreas.md"),
			"# Andreas\nrole: AI engineer\nlocation: Amsterdam\n",
		);
		await fs.writeFile(
			path.join(tempRoot, "projects", "unison.md"),
			"# Unison\ntagline: AI OS for companies\nlead: Daniel\n",
		);
		await fs.writeFile(path.join(tempRoot, "notes.txt"), "buy milk\n");
	});

	afterEach(async () => {
		await fs.rm(tempRoot, { recursive: true, force: true });
	});

	describe("basic matching", () => {
		test("matches with default line numbers and path prefix", async () => {
			const r = await executeGrep({ pattern: "role" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stderr).toBe("");
			expect(r.stdout).toMatch(/people\/daniel\.md:2:role: CEO/);
			expect(r.stdout).toMatch(/people\/andreas\.md:2:role: AI engineer/);
		});

		test("omits line numbers when line_numbers=false", async () => {
			const r = await executeGrep({ pattern: "role", line_numbers: false }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toMatch(/people\/daniel\.md:role: CEO/);
			expect(r.stdout).not.toMatch(/:2:role/);
		});

		test("respects case_insensitive", async () => {
			const r = await executeGrep({ pattern: "amsterdam", case_insensitive: true }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toMatch(/Amsterdam/);
		});

		test("case-sensitive by default", async () => {
			const r = await executeGrep({ pattern: "amsterdam" }, storage);
			expect(r.exitCode).toBe(1);
			expect(r.stdout).toBe("");
		});
	});

	describe("files_with_matches mode", () => {
		test("emits one path per matching file", async () => {
			const r = await executeGrep({ pattern: "role", files_with_matches: true }, storage);
			expect(r.exitCode).toBe(0);
			const lines = r.stdout.trim().split("\n").sort();
			expect(lines).toEqual(["people/andreas.md", "people/daniel.md"]);
		});

		test("does not duplicate a file with multiple matches", async () => {
			await fs.writeFile(
				path.join(tempRoot, "people", "daniel.md"),
				"role: CEO\nrole: founder\nrole: chairman\n",
			);
			const r = await executeGrep({ pattern: "role", files_with_matches: true }, storage);
			expect(r.exitCode).toBe(0);
			const occurrences = r.stdout.match(/people\/daniel\.md/g) ?? [];
			expect(occurrences.length).toBe(1);
		});
	});

	describe("filtering", () => {
		test("path narrows search root", async () => {
			const r = await executeGrep({ pattern: "role", path: "projects" }, storage);
			expect(r.exitCode).toBe(1);
			expect(r.stdout).toBe("");
		});

		test("glob filters file set", async () => {
			const r = await executeGrep({ pattern: "Daniel", glob: "**/*.md" }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout).toMatch(/projects\/unison\.md/);
			expect(r.stdout).toMatch(/people\/daniel\.md/);
			expect(r.stdout).not.toMatch(/notes\.txt/);
		});
	});

	describe("limits", () => {
		test("max_results caps total matches", async () => {
			await fs.writeFile(
				path.join(tempRoot, "spam.md"),
				Array.from({ length: 50 }, (_, i) => `hit ${i}`).join("\n"),
			);
			const r = await executeGrep({ pattern: "hit", max_results: 5 }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout.split("\n").filter(Boolean).length).toBe(5);
		});

		test("truncates output past 30000 characters", async () => {
			const huge = Array.from({ length: 5000 }, (_, i) => `match line ${i} ${"x".repeat(20)}`).join(
				"\n",
			);
			await fs.writeFile(path.join(tempRoot, "huge.md"), huge);
			const r = await executeGrep({ pattern: "match", max_results: 10000 }, storage);
			expect(r.exitCode).toBe(0);
			expect(r.stdout.length).toBeLessThanOrEqual(30100);
			expect(r.stdout).toMatch(/output truncated/);
		});
	});

	describe("errors", () => {
		test("invalid regex returns exit 2", async () => {
			const r = await executeGrep({ pattern: "(unclosed" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/Grep: invalid pattern/);
		});

		test("path escaping brain root returns exit 2", async () => {
			const r = await executeGrep({ pattern: "anything", path: "../escape" }, storage);
			expect(r.exitCode).toBe(2);
			expect(r.stderr).toMatch(/escapes brain root|Path escapes/i);
		});

		test("no matches returns exit 1, empty stdout, empty stderr", async () => {
			const r = await executeGrep({ pattern: "zzz_no_such_token_zzz" }, storage);
			expect(r.exitCode).toBe(1);
			expect(r.stdout).toBe("");
			expect(r.stderr).toBe("");
		});
	});
});

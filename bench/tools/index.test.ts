import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { LocalFsStorage } from "../../lib/storage";
import { executeTool, TOOLS } from "./index";

describe("tool registry / dispatcher", () => {
	let tempRoot: string;
	let storage: LocalFsStorage;

	beforeEach(async () => {
		tempRoot = await fs.mkdtemp(path.join(tmpdir(), "unison-ai-dispatch-"));
		storage = new LocalFsStorage(tempRoot);
		await fs.writeFile(path.join(tempRoot, "alpha.md"), "alpha\nrole: lead\n");
		await fs.writeFile(path.join(tempRoot, "bravo.md"), "bravo\nrole: support\n");
	});

	afterEach(async () => {
		await fs.rm(tempRoot, { recursive: true, force: true });
	});

	test("TOOLS exposes exactly Bash, Grep, Glob, Read with unique names", () => {
		const names = TOOLS.map((t) => t.name).sort();
		expect(names).toEqual(["Bash", "Glob", "Grep", "Read"]);
		expect(new Set(names).size).toBe(names.length);
	});

	test("dispatches Bash", async () => {
		const r = await executeTool("Bash", { command: "ls" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stdout).toMatch(/alpha\.md/);
	});

	test("dispatches Grep", async () => {
		const r = await executeTool("Grep", { pattern: "role" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stdout).toMatch(/alpha\.md:2:role: lead/);
	});

	test("dispatches Glob", async () => {
		const r = await executeTool("Glob", { pattern: "*.md" }, storage);
		expect(r.exitCode).toBe(0);
		const lines = r.stdout.trim().split("\n").sort();
		expect(lines).toEqual(["alpha.md", "bravo.md"]);
	});

	test("dispatches Read", async () => {
		const r = await executeTool("Read", { path: "alpha.md" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stdout).toMatch(/ {4}1\talpha/);
	});

	test("unknown tool name returns exit 127", async () => {
		const r = await executeTool("NotARealTool", {}, storage);
		expect(r.exitCode).toBe(127);
		expect(r.stderr).toMatch(/Unknown tool: NotARealTool/);
	});
});

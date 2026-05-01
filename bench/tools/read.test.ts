import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { LocalFsStorage } from "../../lib/storage";
import { executeRead } from "./read";

describe("executeRead", () => {
	let tempRoot: string;
	let storage: LocalFsStorage;

	beforeEach(async () => {
		tempRoot = await fs.mkdtemp(path.join(tmpdir(), "unison-ai-read-"));
		storage = new LocalFsStorage(tempRoot);
		await fs.writeFile(path.join(tempRoot, "short.md"), "alpha\nbravo\ncharlie\n");
		await fs.writeFile(
			path.join(tempRoot, "long.md"),
			Array.from({ length: 30 }, (_, i) => `line ${i + 1}`).join("\n"),
		);
	});

	afterEach(async () => {
		await fs.rm(tempRoot, { recursive: true, force: true });
	});

	test("returns numbered lines for whole file", async () => {
		const r = await executeRead({ path: "short.md" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stderr).toBe("");
		expect(r.stdout).toMatch(/^ {4}1\talpha\n/);
		expect(r.stdout).toMatch(/ {4}2\tbravo\n/);
		expect(r.stdout).toMatch(/ {4}3\tcharlie/);
	});

	test("uses 5-character right-aligned line number padding", async () => {
		const r = await executeRead({ path: "long.md" }, storage);
		expect(r.exitCode).toBe(0);
		// "line 1" → "    1\tline 1", "line 30" → "   30\tline 30"
		expect(r.stdout).toMatch(/^ {4}1\tline 1\n/);
		expect(r.stdout).toMatch(/ {3}30\tline 30/);
	});

	test("offset starts numbering at offset+1", async () => {
		const r = await executeRead({ path: "long.md", offset: 10, limit: 3 }, storage);
		expect(r.exitCode).toBe(0);
		const lines = r.stdout.trimEnd().split("\n");
		expect(lines).toEqual(["   11\tline 11", "   12\tline 12", "   13\tline 13"]);
	});

	test("limit caps the number of lines", async () => {
		const r = await executeRead({ path: "short.md", limit: 2 }, storage);
		expect(r.exitCode).toBe(0);
		const lines = r.stdout.trimEnd().split("\n");
		expect(lines.length).toBe(2);
		expect(lines[0]).toMatch(/ {4}1\talpha/);
		expect(lines[1]).toMatch(/ {4}2\tbravo/);
	});

	test("non-existent file returns exit 1 with ENOENT message", async () => {
		const r = await executeRead({ path: "nope.md" }, storage);
		expect(r.exitCode).toBe(1);
		expect(r.stderr).toMatch(/Read: nope\.md: No such file or directory/);
		expect(r.stdout).toBe("");
	});

	test("path traversal returns exit 2", async () => {
		const r = await executeRead({ path: "../escape" }, storage);
		expect(r.exitCode).toBe(2);
		expect(r.stderr).toMatch(/escapes brain root|Path escapes/i);
	});

	test("truncates output past 30000 characters", async () => {
		const huge = Array.from({ length: 5000 }, (_, i) => `${"x".repeat(50)}-${i}`).join("\n");
		await fs.writeFile(path.join(tempRoot, "huge.md"), huge);
		const r = await executeRead({ path: "huge.md" }, storage);
		expect(r.exitCode).toBe(0);
		expect(r.stdout.length).toBeLessThanOrEqual(30100);
		expect(r.stdout).toMatch(/output truncated/);
	});
});

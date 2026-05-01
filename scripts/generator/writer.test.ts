import { afterEach, beforeEach, describe, expect, test } from "bun:test";
import fs from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { MockLlmClient } from "./llm-client";
import type { ExpansionSpec } from "./matrix";
import type { PromptContext } from "./prompts";
import { generateAndWrite } from "./writer";

const validBody = `---
name: 2026-04-15 1on1 Andreas Daniel
type: meeting
description: 1:1 between Andreas and Daniel on April 15.
created: 2026-04-15
last_updated: 2026-04-15
sources:
  - source_type: calendar
    source_id: cal:abc
    weight: 1.0
---

# 2026-04-15 1on1 Andreas Daniel

## Compiled Truth

[[andreas]] and [[daniel]] met for their weekly 1:1.

---

## Timeline

- 2026-04-15: Meeting held.

## See Also

- [[andreas]]
- [[daniel]]
`;

const sampleSpec: ExpansionSpec = {
	targetType: "meeting",
	targetSlug: "2026-04-15-1on1-andreas-daniel",
	targetPath: "meetings/2026-04-15-1on1-andreas-daniel.md",
	promptTemplateId: "meeting-1on1",
	anchorRefs: ["andreas", "daniel"],
	dateContext: "2026-04-15",
};

const sampleContext: PromptContext = {
	anchorBodies: { andreas: "# Andreas\n\nCTO.", daniel: "# Daniel\n\nCEO." },
	promptTemplates: { "meeting-1on1": "Generate a 1:1." },
	styleGuides: { document: "# Doc voice", email: "", slack: "", "customer-call": "" },
	companyContext: "Acme AI is fictional.",
};

describe("generateAndWrite", () => {
	let outRoot: string;

	beforeEach(async () => {
		outRoot = await fs.mkdtemp(path.join(tmpdir(), "unison-ai-writer-"));
	});

	afterEach(async () => {
		await fs.rm(outRoot, { recursive: true, force: true });
	});

	test("writes a valid entity to the target path on success", async () => {
		const client = new MockLlmClient(() => validBody);
		const result = await generateAndWrite({
			spec: sampleSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		expect(result.status).toBe("success");
		const written = await fs.readFile(path.join(outRoot, sampleSpec.targetPath), "utf8");
		expect(written).toBe(validBody);
	});

	test("creates parent directories as needed", async () => {
		const client = new MockLlmClient(() => validBody);
		const nestedSpec: ExpansionSpec = {
			...sampleSpec,
			targetPath: "projects/athena/meetings/2026-04-15-status.md",
		};
		const result = await generateAndWrite({
			spec: nestedSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		expect(result.status).toBe("success");
		const exists = await fs
			.stat(path.join(outRoot, "projects", "athena", "meetings"))
			.then(() => true)
			.catch(() => false);
		expect(exists).toBe(true);
	});

	test("strips wrapping code fences if the LLM adds them", async () => {
		const fenced = `\`\`\`markdown\n${validBody}\n\`\`\``;
		const client = new MockLlmClient(() => fenced);
		const result = await generateAndWrite({
			spec: sampleSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		expect(result.status).toBe("success");
		const written = await fs.readFile(path.join(outRoot, sampleSpec.targetPath), "utf8");
		expect(written.startsWith("```")).toBe(false);
		expect(written.includes("name: 2026-04-15 1on1 Andreas Daniel")).toBe(true);
	});

	test("retries once with error context when the first response is malformed", async () => {
		const responses = ["# no frontmatter at all", validBody];
		const client = new MockLlmClient(() => responses.shift() ?? "exhausted");
		const result = await generateAndWrite({
			spec: sampleSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		expect(result.status).toBe("success");
		expect(client.calls.length).toBe(2);
		// Second call should include the error context
		expect(client.calls[1]?.userPrompt.toLowerCase()).toContain("previous attempt");
	});

	test("returns failure (no file written) after two failed attempts", async () => {
		const client = new MockLlmClient(() => "# bad");
		const result = await generateAndWrite({
			spec: sampleSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		expect(result.status).toBe("failure");
		expect(client.calls.length).toBe(2);
		const exists = await fs
			.stat(path.join(outRoot, sampleSpec.targetPath))
			.then(() => true)
			.catch(() => false);
		expect(exists).toBe(false);
	});

	test("failure result includes the parser error and the spec slug", async () => {
		const client = new MockLlmClient(() => "# bad");
		const result = await generateAndWrite({
			spec: sampleSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		if (result.status !== "failure") throw new Error("expected failure");
		expect(result.slug).toBe(sampleSpec.targetSlug);
		expect(result.error.length).toBeGreaterThan(0);
	});

	test("does not overwrite an existing file at the target path", async () => {
		await fs.mkdir(path.join(outRoot, "meetings"), { recursive: true });
		await fs.writeFile(path.join(outRoot, sampleSpec.targetPath), "preexisting");
		const client = new MockLlmClient(() => validBody);
		const result = await generateAndWrite({
			spec: sampleSpec,
			context: sampleContext,
			client,
			outRoot,
		});
		expect(result.status).toBe("skipped");
		const written = await fs.readFile(path.join(outRoot, sampleSpec.targetPath), "utf8");
		expect(written).toBe("preexisting");
	});
});

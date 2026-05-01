import { describe, expect, test } from "bun:test";
import { MockLlmClient } from "./llm-client";

describe("MockLlmClient", () => {
	test("returns the configured response for any prompt", async () => {
		const client = new MockLlmClient(() => "canned");
		const out = await client.generate({ systemPrompt: "s", userPrompt: "u" });
		expect(out).toBe("canned");
	});

	test("can vary response based on user prompt content", async () => {
		const client = new MockLlmClient((input) =>
			input.userPrompt.includes("Daniel") ? "about-daniel" : "about-other",
		);
		expect(await client.generate({ systemPrompt: "s", userPrompt: "Tell me about Daniel" })).toBe(
			"about-daniel",
		);
		expect(await client.generate({ systemPrompt: "s", userPrompt: "Tell me about Andreas" })).toBe(
			"about-other",
		);
	});

	test("records every call so tests can assert on what was sent", async () => {
		const client = new MockLlmClient(() => "x");
		await client.generate({ systemPrompt: "sys-1", userPrompt: "user-1" });
		await client.generate({ systemPrompt: "sys-2", userPrompt: "user-2" });
		expect(client.calls).toEqual([
			{ systemPrompt: "sys-1", userPrompt: "user-1" },
			{ systemPrompt: "sys-2", userPrompt: "user-2" },
		]);
	});

	test("supports per-call response overrides for retry-tests", async () => {
		const responses = ["bad", "good"];
		const client = new MockLlmClient(() => responses.shift() ?? "exhausted");
		expect(await client.generate({ systemPrompt: "", userPrompt: "" })).toBe("bad");
		expect(await client.generate({ systemPrompt: "", userPrompt: "" })).toBe("good");
		expect(await client.generate({ systemPrompt: "", userPrompt: "" })).toBe("exhausted");
	});
});

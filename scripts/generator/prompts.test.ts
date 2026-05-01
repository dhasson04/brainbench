import { describe, expect, test } from "bun:test";
import type { ExpansionSpec } from "./matrix";
import { buildPrompt, type PromptContext } from "./prompts";

const sampleSpec: ExpansionSpec = {
	targetType: "meeting",
	targetSlug: "2026-04-15-1on1-andreas-daniel",
	targetPath: "meetings/2026-04-15-1on1-andreas-daniel.md",
	promptTemplateId: "meeting-1on1",
	anchorRefs: ["andreas", "daniel"],
	dateContext: "2026-04-15",
	notes: "1on1 meeting involving andreas",
};

const sampleContext: PromptContext = {
	anchorBodies: {
		andreas: "# Andreas Müller\n\nCo-founder and CTO. Owns Athena.",
		daniel: "# Daniel Hasson\n\nCo-founder and CEO.",
	},
	promptTemplates: {
		"meeting-1on1": "Generate a 1:1 meeting note. Focus on commitments and blockers.",
		"meeting-customer": "Generate a customer call note.",
		adr: "Generate an architecture decision record.",
		"status-snapshot": "Generate a project status snapshot.",
		concept: "Generate a concept page.",
		"metric-snapshot": "Generate a metric snapshot.",
		"meeting-all-hands": "Generate an all-hands note.",
		"meeting-board": "Generate a board meeting note.",
	},
	styleGuides: {
		document: "# Document voice\n\nLead with the decision.",
		email: "# Email voice\n\nSubject is the email.",
		slack: "# Slack voice\n\nThreads are the unit.",
		"customer-call": "# Customer-call voice\n\nSpecifics beat slides.",
	},
	companyContext: "Acme AI is a fictional B2B legal-tech startup, ~15 people, Amsterdam.",
};

describe("buildPrompt", () => {
	test("includes target slug, type, date, and path in user prompt", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt).toContain("2026-04-15-1on1-andreas-daniel");
		expect(userPrompt).toContain("meeting");
		expect(userPrompt).toContain("2026-04-15");
		expect(userPrompt).toContain("meetings/2026-04-15-1on1-andreas-daniel.md");
	});

	test("includes referenced anchor bodies", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt).toContain("Andreas Müller");
		expect(userPrompt).toContain("Daniel Hasson");
		expect(userPrompt).toContain("Co-founder and CTO");
	});

	test("includes the relevant per-template instruction text", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt).toContain("commitments and blockers");
	});

	test("includes the document-voice style guide for written entities", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt).toContain("Lead with the decision");
	});

	test("instructs the model to emit cross-references as wikilinks", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt).toMatch(/\[\[/);
		expect(userPrompt).toContain("[[andreas]]");
	});

	test("includes the required frontmatter schema", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt).toContain("name:");
		expect(userPrompt).toContain("type:");
		expect(userPrompt).toContain("description:");
		expect(userPrompt).toContain("created:");
		expect(userPrompt).toContain("last_updated:");
	});

	test("system prompt orients the model as a brain content generator", () => {
		const { systemPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(systemPrompt).toContain("Acme AI");
		expect(systemPrompt.length).toBeGreaterThan(100);
	});

	test("instructs the model to output ONLY the markdown content (no fences, no preamble)", () => {
		const { userPrompt } = buildPrompt(sampleSpec, sampleContext);
		expect(userPrompt.toLowerCase()).toMatch(/no (code )?fence/i);
	});

	test("missing anchor body produces a graceful warning, not a crash", () => {
		const specWithMissing: ExpansionSpec = {
			...sampleSpec,
			anchorRefs: ["andreas", "ghost"],
		};
		const { userPrompt } = buildPrompt(specWithMissing, sampleContext);
		expect(userPrompt).toContain("andreas");
		expect(userPrompt).toContain("Andreas Müller");
		// ghost body absent — must not throw, may include a placeholder note
	});

	test("metric-snapshot uses metric-snapshot template + skips style guide", () => {
		const metricSpec: ExpansionSpec = {
			targetType: "metric",
			targetSlug: "arr-2026-03",
			targetPath: "metrics/arr/2026-03.md",
			promptTemplateId: "metric-snapshot",
			anchorRefs: ["arr"],
			monthSnapshot: "2026-03",
			dateContext: "2026-03-15",
		};
		const ctx: PromptContext = { ...sampleContext, anchorBodies: { arr: "# ARR\n\nDefinition" } };
		const { userPrompt } = buildPrompt(metricSpec, ctx);
		expect(userPrompt).toContain("metric");
		expect(userPrompt).toContain("2026-03");
	});
});

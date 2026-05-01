// Prompt assembly for the generator. Combines the ExpansionSpec,
// referenced anchor bodies, per-entity-type template instructions, and
// the document-voice style guide into one (system, user) pair the
// LlmClient consumes. Pure function — no I/O — so it can be unit tested.

import type { ExpansionSpec } from "./matrix";

export type PromptContext = {
	anchorBodies: Record<string, string>;
	promptTemplates: Record<string, string>;
	styleGuides: Record<string, string>;
	companyContext: string;
};

export type AssembledPrompt = {
	systemPrompt: string;
	userPrompt: string;
};

const SYSTEM_PROMPT_BASE = `You generate content for the company brain of Acme AI, a fictional B2B legal-tech startup that builds an LLM-powered contract review and clause-suggestion platform. Acme AI is ~15 people, founded January 2025, headquartered in Amsterdam.

You are populating a markdown-in-git brain consumed by AI agents. Every file you produce must:

1. Start with valid YAML frontmatter (no code fences around it; literal --- delimiters).
2. Use a two-layer body: "## Compiled Truth" (current synthesis) above a "---" separator, then "## Timeline" (dated, append-only) and "## See Also" (wikilinks) below.
3. Cross-reference other entities as wikilinks like [[entity-slug]] using the slugs you are given.
4. Emit dates as ISO YYYY-MM-DD.
5. Sound like a real internal document — direct, specific, no marketing fluff. Concrete names, dates, numbers over abstractions.

Output ONLY the markdown file content. No code fences, no preamble, no commentary.`;

export function buildPrompt(spec: ExpansionSpec, ctx: PromptContext): AssembledPrompt {
	const anchorSection = spec.anchorRefs
		.map((slug) => {
			const body = ctx.anchorBodies[slug];
			return body
				? `### Anchor: ${slug}\n\n${body}`
				: `### Anchor: ${slug}\n\n_(reference only — no body available; cite by slug as [[${slug}]])_`;
		})
		.join("\n\n");

	const templateText =
		ctx.promptTemplates[spec.promptTemplateId] ??
		`Generate a ${spec.targetType} entity following the standard format.`;

	const styleGuide = ctx.styleGuides.document ?? "";

	const wikilinks = spec.anchorRefs.map((s) => `[[${s}]]`).join(", ");

	const dateLine = spec.dateContext ? `\n- Date context: ${spec.dateContext}` : "";
	const projectLine = spec.parentProjectSlug
		? `\n- Belongs under project: [[${spec.parentProjectSlug}]]`
		: "";
	const monthLine = spec.monthSnapshot ? `\n- Month snapshot: ${spec.monthSnapshot}` : "";
	const notesLine = spec.notes ? `\n- Notes: ${spec.notes}` : "";

	const userPrompt = `# Generation Spec

- Target type: ${spec.targetType}
- Target slug: ${spec.targetSlug}
- Target path: ${spec.targetPath}${dateLine}${projectLine}${monthLine}${notesLine}

## Required cross-references

You MUST cross-reference these entities as wikilinks: ${wikilinks}

## Anchor context

${anchorSection}

## Per-type instructions

${templateText}

## Voice / style

${styleGuide}

## Required frontmatter shape

\`\`\`
name: <human-readable name matching the slug>
aliases: [<optional aliases>]
type: ${spec.targetType}
description: <one-sentence description, used for agent triage>
created: <YYYY-MM-DD>
last_updated: <YYYY-MM-DD>
sources:
  - source_type: <calendar | crm | self | slack | gdrive>
    source_id: <fictional id>
    weight: <0..1>
\`\`\`

## Output rules

- Output ONLY the markdown file content. No code fences. No preamble. No commentary.
- The frontmatter delimiters are literal \`---\` lines, not code fences.
- The body uses the two-layer "## Compiled Truth" → \`---\` → "## Timeline" → "## See Also" structure.
- Use realistic, specific content (names from the anchor bodies, real-feeling dates near ${spec.dateContext ?? "the present"}, concrete numbers where appropriate).
`;

	return {
		systemPrompt: `${SYSTEM_PROMPT_BASE}\n\n${ctx.companyContext}`,
		userPrompt,
	};
}

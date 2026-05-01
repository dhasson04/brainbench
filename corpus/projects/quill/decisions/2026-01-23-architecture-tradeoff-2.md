---
name: "ADR — Quill: structured-prompt input schema (not free-text)"
type: decision
description: "Quill takes a structured JSON prompt schema as input (contract type, parties, key terms) rather than free-text instructions; reduces hallucination from ambiguous input."
created: 2026-01-23
last_updated: 2026-01-23
---

# ADR — [[quill]]: structured-prompt input schema

## Compiled Truth

**Decision**: Quill's user-facing input is a structured JSON schema (contract type, party names, jurisdiction, key commercial terms as named fields) rather than free-text natural-language instructions.

**Context**: [[raj]]'s POC tested both input modes. Free-text ("draft an MSA between Acme and Crestwood for SaaS services, 24 months, California law") produced high hallucination rates — the model often invented terms not mentioned in the prompt. Structured schema ("contract_type: MSA, party_a: Acme AI, party_b: Crestwood, jurisdiction: California, term_months: 24") reduced hallucination significantly because the model had no ambiguity to fill.

**Rationale**: A structured input schema also enables the UI to validate completeness before generation — preventing errors from missing information rather than letting the model guess. [[priya]] designed the schema UX as a form, not a chat interface.

**Consequences**: Users cannot use natural-language instructions. The input form must cover all relevant fields for each contract type. Adding a new contract type requires designing a new schema form — more work per contract type but much higher quality.

## Timeline

- 2026-01-23: Decision

## See Also

- [[quill]] — project
- [[raj]] — evaluated
- [[priya]] — UX design

---
name: "ADR — Vector: embedding-similarity approach explicitly rejected for Quill quality measurement"
type: decision
description: "The Vector lesson formally applied to Quill: embedding similarity between generated and reference contracts rejected as quality metric; Athena-as-auditor chosen instead."
created: 2026-02-16
last_updated: 2026-02-16
---

# ADR — [[vector]]: embedding similarity rejected for [[quill]] quality measurement

## Compiled Truth

**Decision**: Embedding similarity between AI-generated contracts ([[quill]]) and reference human-drafted contracts is explicitly rejected as a quality measurement approach. [[athena]]'s structured review pipeline (Athena-as-auditor) is used instead.

**Context**: During Quill architecture discussions, [[raj]] noted that a natural quality metric for generated contracts would be cosine similarity to "good" human contracts. He also noted: "This is exactly what Vector tried. We learned that similarity doesn't tell you if a contract is legally correct — it tells you if it looks like contracts you've seen before."

**Rationale**: The Vector lesson is directly applicable: legal correctness is a structured-reasoning question, not a similarity question. A generated contract could be very similar to a human MSA while still containing material errors in specific clauses. Only a structured review (Athena) catches those.

**Consequences**: Quill's quality gate is permanently tied to Athena's quality. If Athena's review precision improves, Quill's quality bar automatically rises.

## Timeline

- 2026-02-16: Decision

## See Also

- [[vector]] — lesson source
- [[quill]] — applying lesson
- [[raj]] — applied lesson explicitly
- [[athena]] — quality gate

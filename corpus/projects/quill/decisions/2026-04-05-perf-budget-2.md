---
name: "ADR — Quill: trust-score extension — reviewed-draft score for generated content"
type: decision
description: "Extended the trust-score concept to Quill-generated drafts; score reflects Athena audit confidence rather than reviewer acceptance; separate metric from Athena's trust-score."
created: 2026-04-05
last_updated: 2026-04-05
---

# ADR — [[quill]]: trust-score extension for generated content

## Compiled Truth

**Decision**: Quill will surface a "draft confidence score" on each generated contract — calculated from the [[athena]] audit pass result, not from human reviewer acceptance. This is a separate metric from Athena's [[trust-score]], which measures reviewer acceptance of AI review suggestions.

**Context**: [[andreas]] had raised concern that the trust-score concept doesn't extend naturally to generated content (no ground truth to compare acceptance against). [[raj]] proposed a workaround: use the Athena error count and severity as an inverse confidence signal. Zero material errors = high confidence; 3+ material errors = low confidence.

**Rationale**: The draft confidence score is transparent and auditable — reviewers can see exactly which error categories drove a low confidence rating. It's honest about what it measures (Athena audit quality) vs what it doesn't measure (whether the contract is legally correct by human judgment).

**Consequences**: The draft confidence score must not be marketed as a legal accuracy guarantee — it's an internal quality signal. [[alex]] and [[marcus]] to ensure sales materials are precise about what the score means.

## Timeline

- 2026-04-05: Decision

## See Also

- [[quill]] — project
- [[raj]] — proposed
- [[andreas]] — raised concern
- [[trust-score]] — related concept
- [[athena]] — audit basis

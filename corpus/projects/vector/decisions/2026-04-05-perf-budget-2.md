---
name: "ADR — Vector: no further investment or revival; architecture lesson is the artifact"
type: decision
description: "Formal close-out ADR; Vector will not be revived or extended; the architectural lesson and post-mortem are the permanent artifacts; S3 archive retained passively."
created: 2026-04-05
last_updated: 2026-04-05
---

# ADR — [[vector]]: formal close-out

## Compiled Truth

**Decision**: Vector will not be revived, extended, or refactored. The project is permanently closed. The architectural lesson (embedding similarity is insufficient for structured-domain legal review) and the post-mortem are the permanent artifacts. The S3 archive is retained passively.

**Context**: Periodic checks have confirmed no active use of Vector assets beyond the archived labels (already transferred to [[athena]]). The post-mortem has been cited in three product architectures and the engineering onboarding checklist. No engineer has proposed reviving the embedding approach.

**Rationale**: Formally closing the project prevents any future ambiguity about whether Vector could be revived. The lesson is embedded in the company's institutional knowledge; the code and infrastructure are deprovisioned.

**Consequences**: Any future proposal to use embedding similarity for a primary quality signal in Acme's products should reference this ADR and the Vector post-mortem before proceeding. The lesson is a standing constraint, not a one-time decision.

## Timeline

- 2026-04-05: Formal close-out ADR

## See Also

- [[vector]] — archived project (closed)
- [[athena]] — primary beneficiary
- [[raj]] — post-mortem author

---
name: "ADR — Vector: sunset in favor of Athena's clause-extraction approach"
type: decision
description: "Formal sunset decision; embedding-retrieval approach hit a structural precision ceiling; Athena's structured clause extraction is architecturally superior for legal review."
created: 2025-10-19
last_updated: 2025-10-19
---

# ADR — [[vector]]: sunset in favor of [[athena]]

## Compiled Truth

**Decision**: Vector is formally sunset. [[lina]] and [[raj]] transition to [[athena]] full-time. Infrastructure deprovisioned December 15.

**Context**: Head-to-head precision comparison on the [[crestwood]] pilot dataset showed Athena (81% precision) materially outperforming Vector (71% precision). Three improvement approaches (larger model, hybrid search, fine-tuning) improved Vector to 74% — still below Athena and below the 80% internal quality bar.

**Rationale**: The precision gap is structural, not tunable. Embedding similarity retrieves clauses *similar to* problematic clauses but cannot determine *why* a clause is problematic — that requires the structured clause representation and reasoning step that Athena provides. No amount of embedding refinement closes this gap.

**Consequences**: Vector's labeled dataset (clause types, issue flags) is transferred to Athena to accelerate classifier training. The post-mortem captures the architectural lesson for future reference.

## Timeline

- 2025-10-19: Decision formalized
- 2025-12-15: Infrastructure shutdown

## See Also

- [[vector]] — project
- [[athena]] — replacement
- [[lina]] — transitioned
- [[raj]] — transitioned; post-mortem owner

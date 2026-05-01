---
name: "ADR — Vector: labeled dataset transferred to Athena classifier training"
type: decision
description: "Vector's clause-type and issue-flag labeled dataset transferred to Athena's classifier training pipeline; saves 2–3 weeks of labeling work; transfer is one-directional."
created: 2025-12-06
last_updated: 2025-12-06
---

# ADR — [[vector]]: labeled dataset transferred to [[athena]]

## Compiled Truth

**Decision**: Vector's labeled dataset (847 clauses with clause-type labels, party-role labels, and issue flags from the [[crestwood]] pilot) is transferred to [[athena]]'s classifier training pipeline. The embeddings are not transferred (not useful for Athena's architecture); only the human-verified labels.

**Context**: [[lina]] identified the transfer opportunity during the knowledge transfer session. Athena's clause classifier needs labeled clause data for training; Vector's labeling work produced exactly this data as a byproduct of the fine-tuning experiments.

**Rationale**: The labels represent weeks of human annotation work (by [[raj]] and [[lina]] + Crestwood legal reviewers). Throwing them away when they directly feed Athena's training pipeline is wasteful. Transfer is read-only — Athena receives the labels; Vector's archive is unchanged.

**Consequences**: [[raj]] estimated the label transfer saves 2–3 weeks of new labeling work for Athena. This partially offsets the cost of the Vector investment.

## Timeline

- 2025-12-06: Decision

## See Also

- [[vector]] — project
- [[lina]] — identified opportunity
- [[raj]] — executed transfer
- [[athena]] — beneficiary

---
name: "ADR — Athena classifier v0.5: opt-in rollout to Crestwood and Halberd"
type: decision
description: "Classifier v0.5 (Lina's ranker rework, +6pts precision) rolled out to Crestwood and Halberd on opt-in basis; both accepted; v0.5 becomes the new default for new customers."
created: 2026-03-25
last_updated: 2026-03-25
---

# ADR — [[athena]] classifier v0.5 opt-in rollout

## Compiled Truth

**Decision**: [[athena]] classifier v0.5 ([[lina]]'s ranker rework, from 81% to 87% precision) is offered to [[crestwood]] and [[halberd]] as an opt-in upgrade. Both accepted. v0.5 becomes the default classifier for all new customers from March 25 onward.

**Context**: v0.5 was staged in the Acme internal environment for 3 weeks. [[raj]] ran a precision regression suite: 87% precision, 85% recall (up from 81%/78%). No regressions on contract types [[crestwood]] and [[halberd]] use most.

**Rationale**: Per the model versioning ADR (February 2026), customers opt in to classifier upgrades. Both [[crestwood]] and [[halberd]] were briefed on the precision improvement and agreed to upgrade. The upgrade note showed specific improvement on the contract types they process most.

**Consequences**: Both existing customers are now on v0.5. If any precision regression is discovered post-rollout, Acme can revert either customer to v0.4 independently (immutable version architecture enables this).

## Timeline

- 2026-03-25: v0.5 rollout decision
- 2026-03-25: Crestwood and Halberd upgraded

## See Also

- [[lina]] — v0.5 author
- [[raj]] — regression testing
- [[crestwood]] — upgraded
- [[halberd]] — upgraded
- [[athena]] — product

---
name: 2025-12-29 Crestwood batch saturation incident review
type: meeting
description: Post-incident review of the December 29 Crestwood batch saturation; vertical-scaling bridge cut too close to capacity; Maya owns tighter capacity-load coupling.
created: 2025-12-29
last_updated: 2025-12-29
---

# 2025-12-29 [[crestwood]] batch saturation incident review

## Compiled Truth

[[maya]], [[andreas]], [[james]] (Acme); Karen Osei ([[crestwood]]). Post-incident review.

Incident: December 29, Crestwood's Tuesday batch processing queue (end-of-year contract volume) hit 3x normal load. [[athena]]'s vertical-scaling bridge had been sized for 1.5x peak — it saturated, causing a 3-hour queue delay for Crestwood's nightly batch.

Root cause: the scaling bridge capacity was set based on average-quarter load; end-of-year contract volume wasn't factored into the ceiling. Three-hour delay before the on-call engineer manually scaled.

Fix: (1) raise the scaling ceiling to 5x average; (2) add end-of-year load factor to the quarterly capacity plan; (3) add an alert at 70% bridge saturation (previously 90%). Maya owns the load-forecasting improvement; [[james]] owns the alerting threshold change.

Karen: "We need this resolved before January — we have another batch cycle January 3."

## Timeline

- 2025-12-29: Incident + review
- 2026-01-03: Next batch cycle (deadline for fix)

## See Also

- [[maya]] — owns load-forecasting fix
- [[james]] — owns alerting fix
- [[crestwood]] — impacted customer
- [[athena]] — affected system

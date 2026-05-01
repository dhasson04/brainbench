---
name: 2025-11-20 Lina scope-shift
aliases: [adr-scope-lina-2025-11-20]
type: decision
description: Lina expands scope to include eval infrastructure ownership, not just classifier modeling.
created: 2025-11-20
last_updated: 2025-11-20
---

# 2025-11-20 Lina scope-shift

## Decision

[[lina]] expands scope to formal ownership of the eval infrastructure (calibration sets, holdout management, [[trust-score]] recalibration cadence), not just classifier modeling. Lina's second model engineer (started November 4) takes day-to-day modeling IC.

## Why now

Eval cost is now the second-largest variable line ([[sofia]] flagged in November). Eval discipline directly drives [[trust-score]] reliability. The work has been ad-hoc; needs an owner.

## Options considered

- **Lina owns eval, second engineer takes modeling** — chosen.
- **Hire eval engineer separately** — rejected. Premature given size; the second engineer fills both gaps.
- **Andreas owns eval** — rejected. Wrong fit; Lina has the model-quality intuition.

## What this means

- For [[lina]]: adds eval-infra to standing scope; quarterly cost report due to [[sofia]].
- For second model engineer: primary on modeling IC.
- For [[sofia]]: gets a single counterpart for eval-cost discussions.

## Timeline

- 2025-11-20: Decision shipped at the board strategy review

## See Also

- [[lina]] — subject
- [[trust-score]] — context
- [[sofia]] — finance counterpart

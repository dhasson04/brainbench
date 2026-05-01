---
name: 2026-04-05 Athena post-pivot perf budget reset
type: decision
description: Reset performance budgets for the per-stage architecture; latency-per-stage targets defined; aggregate end-to-end target preserved.
created: 2026-04-05
last_updated: 2026-04-05
---

# 2026-04-05 [[athena]] post-pivot perf budget reset

## Decision

Reset performance budgets for the per-stage architecture (effective with the [[2026-04-05-microservices-pivot]] ADR). Per-stage targets: extraction 1.5s/document, classification 0.5s/clause, suggestion 0.8s/clause. Aggregate end-to-end target preserved at <8s for 95th-percentile contract length. Front-end FCP/TTI budgets unchanged (FCP 1.5s, TTI 3.0s).

## Why now

The pivot adds ~40ms per inter-service hop. The old monolithic-pipeline budgets don't apply cleanly. Per-stage budgets give clearer signal when one stage regresses.

## Options considered

- **Per-stage budgets + preserved aggregate** — chosen.
- **Aggregate-only budgets** — rejected. Hides per-stage regressions; harder to debug.
- **Looser end-to-end target** — rejected. Customer-visible target shouldn't move backward.

## What this means

- For [[maya]]: per-stage budget enforcement in CI starting April 12.
- For [[lina]]: classifier-stage budget includes inference time; bake into v0.5 design.
- For [[james]]: front-end budgets unchanged; aggregation-endpoint perf becomes a thing to measure.

## Timeline

- 2026-04-05: Decision (same day as pivot ADR)
- 2026-04-12: Per-stage CI budgets enforced

## See Also

- [[athena]] — project
- [[2026-04-05-microservices-pivot]] — pivot ADR
- [[maya]] — execution

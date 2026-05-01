---
name: 2026-01-23 Athena architecture tradeoff — parallel-run vs hard cutover
type: decision
description: Decision to use parallel-run for the per-stage migration, with explicit per-stage cutover gates rather than a single big-bang cutover.
created: 2026-01-23
last_updated: 2026-01-23
---

# 2026-01-23 [[athena]] architecture tradeoff — parallel-run vs hard cutover

## Decision

The decomposition migration will use parallel-run with explicit per-stage cutover gates: extraction service cuts over independently, then classification, then suggestion. Each stage runs in parallel for at least 2 weeks before its monolith counterpart is deprecated. Reject single big-bang cutover.

## Why now

Migration sequencing decision needed before extraction-service work begins in March. Big-bang vs staged is the most consequential design question.

## Options considered

- **Parallel-run with per-stage gates** — chosen. Lowest customer-impact risk.
- **Single big-bang cutover** — rejected. One bad migration = customer-visible failure across the whole pipeline.
- **Per-stage with hard cutover (no parallel-run)** — rejected. No safety net; rollback would require redeploying the monolith mid-day.

## What this means

- For [[maya]]: design per-stage cutover gates and rollback runbooks.
- For [[andreas]]: parallel-run-window length still open (3 vs 2 weeks); decided post extraction-service cutover.
- For [[raj]]: convenience-aggregation endpoint (`POST /v1/aggregate`) becomes critical — it's the front-end's parallel-run interface.

## Timeline

- 2026-01-23: Decision

## See Also

- [[athena]] — project
- [[maya]] — execution
- [[2026-04-05-microservices-pivot]] — implements this design

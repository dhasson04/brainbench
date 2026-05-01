---
name: 2025-12-30 Athena perf budget — front-end FCP target 1.5s
type: decision
description: Formalize front-end performance budget (FCP 1.5s, TTI 3s); enforce in CI starting January 12.
created: 2025-12-30
last_updated: 2025-12-30
---

# 2025-12-30 [[athena]] perf budget — front-end FCP target 1.5s

## Decision

Formalize the [[athena]] front-end performance budget at FCP 1.5s, TTI 3.0s, on Crestwood-spec test rig (Lighthouse "throttled fast 4G + 4x CPU slowdown"). Enforce budget in CI starting January 12 — PRs that regress past budget block merge until reviewed.

## Why now

[[priya]] flagged the perf gap in September; the September pre-James-start cleanup pulled FCP from 2.1s → 1.4s. Without an enforced budget, regression is inevitable.

## Options considered

- **Hard budget enforced in CI** — chosen.
- **Soft budget tracked but not enforced** — rejected. Doesn't prevent regression.
- **Tier per-page budgets** — rejected for now. One number simpler; revisit if a specific page becomes a chronic problem.

## What this means

- For [[james]]: own budget; review CI breaks; weekly perf trace report.
- For [[priya]]: design-spec sign-off requires perf consideration.
- For [[andreas]]: CI gating change in his Jan-week-2 work.

## Timeline

- 2025-12-30: Decision
- 2026-01-12: CI enforcement live

## See Also

- [[athena]] — project
- [[james]] — owner
- [[priya]] — design partner

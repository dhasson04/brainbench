---
name: 2025-10-19 Athena architecture tradeoff — Tuesday-batch handling
type: decision
description: Decision to bridge with vertical-scaling buy and prepare decomposition; rejected horizontal-scaling-only path.
created: 2025-10-19
last_updated: 2025-10-19
---

# 2025-10-19 [[athena]] architecture tradeoff — Tuesday-batch handling

## Decision

Bridge Tuesday-batch CPU pressure with a vertical-scaling buy ($1,400/month additional infra) for 4-6 weeks, while preparing for full architecture decomposition in Q1 2026. Reject horizontal-scaling-only path.

## Why now

Tuesday-batch CPU hit 88% this week (up from 76% three weeks ago). [[halberd]] onboarding ramp will push it past 95% by mid-November.

## Options considered

- **Vertical-scaling buy + Q1 decomposition** — chosen.
- **Horizontal-scaling only** — rejected. Orchestration-node design doesn't scale horizontally without re-architecting; horizontal scale would require the decomposition work anyway.
- **Defer mitigation, defer decomposition** — rejected. Risk of customer-impact incident inside the holiday window.

## What this means

- For [[andreas]]: scope vertical-scaling buy, target execute by Nov 28.
- For [[maya]]: take execution ownership of decomposition planning starting Q1.
- For [[raj]]: own the bridge-period monitoring discipline.

## Timeline

- 2025-10-19: Decision

## See Also

- [[athena]] — project
- [[andreas]] — owner
- [[maya]] — Q1 execution lead

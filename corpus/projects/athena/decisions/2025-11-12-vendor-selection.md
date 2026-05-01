---
name: 2025-11-12 Athena vendor selection — Cohere reservation extension
type: decision
description: Extend Cohere reserved-instance capacity through Q1 to handle decomposition validation work; reject Anthropic switch evaluation.
created: 2025-11-12
last_updated: 2025-11-12
---

# 2025-11-12 [[athena]] vendor selection — Cohere reservation extension

## Decision

Extend [[cohere]] reserved-instance capacity through Q1 2026 to handle the decomposition prototype-validation workload (parallel inference + eval-volume increase from [[trust-score]] recalibration). Defer any vendor-switch evaluation until post-pivot stability.

## Why now

Q1 decomposition work will increase Cohere spend by ~25%. Pre-committing the reservation locks in the volume-discount tier.

## Options considered

- **Cohere reservation extension** — chosen.
- **Switch to Anthropic for inference** — rejected. Mid-architecture-change vendor swap multiplies risk; eval their newer model post-pivot when migration risk is gone.
- **Stay on-demand pricing** — rejected. ~22% cost premium over reserved at our usage profile.

## What this means

- For [[sofia]]: file procurement extension by Nov 20.
- For [[andreas]]: no operational change; continue with current Cohere model.
- For [[lina]]: factor reservation into the v0.4 eval timeline.

## Timeline

- 2025-11-12: Decision
- 2025-11-20: Sofia procurement filing target

## See Also

- [[athena]] — project
- [[cohere]] — vendor
- [[sofia]] — procurement

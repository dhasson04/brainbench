---
name: 2025-11-20 Raj scope-shift
aliases: [adr-scope-raj-2025-11-20]
type: decision
description: Raj takes API-contract ownership across the orchestration ↔ front-end ↔ model boundaries.
created: 2025-11-20
last_updated: 2025-11-20
---

# 2025-11-20 Raj scope-shift

## Decision

[[raj]] takes formal API-contract ownership across orchestration ↔ front-end ↔ model boundaries. All breaking-change PRs touching these contracts require Raj's review prior to merge. Raj remains IC primary for orchestration.

## Why now

The decomposition will introduce new service contracts. Cross-team contract drift is already a small but real friction (Priya flagged in September). One named owner closes the gap.

## Options considered

- **Raj owns contracts** — chosen. Already the central node.
- **Per-service contract ownership** — rejected. Diffuses accountability; we're too small.
- **Andreas reviews all contract PRs** — rejected. Bottleneck.

## What this means

- For [[raj]]: gets contract-review authority; targeted SLA 24h for review turnaround.
- For [[james]] and [[lina]]: route contract-touching PRs through Raj.
- For [[andreas]]: releases contract-review burden.

## Timeline

- 2025-11-20: Decision shipped at the board strategy review

## See Also

- [[raj]] — subject
- [[james]] — affected
- [[lina]] — affected

---
name: 2026-02-16 Athena vendor selection — Cohere new-model upgrade path
type: decision
description: Decision to evaluate Cohere's new model release via side-by-side eval and swap if precision improves materially; defer Anthropic re-eval to H2.
created: 2026-02-16
last_updated: 2026-02-16
---

# 2026-02-16 [[athena]] vendor selection — Cohere new-model upgrade path

## Decision

Evaluate [[cohere]]'s new model release (announced February) via Lina's side-by-side eval against Acme's holdout. Swap if precision improves >2pts on Crestwood holdout. Defer any Anthropic re-eval to H2 2026 post-pivot stabilization.

## Why now

Cohere's new model is a meaningful capability upgrade per their published claims (+4pts on standard benchmarks). Acme's eval is the only way to know whether the gain transfers.

## Options considered

- **Eval Cohere new model, swap if material** — chosen.
- **Auto-adopt Cohere new model** — rejected. Trust-but-verify is policy.
- **Re-eval Anthropic now** — rejected. Mid-pivot vendor switch is too risky.

## What this means

- For [[lina]]: eval owner; deliverable March 15.
- For [[andreas]]: swap decision authority post-eval.
- For [[sofia]]: no procurement change unless swap proceeds.

## Timeline

- 2026-02-16: Decision
- 2026-03-15: Lina eval deliverable

## See Also

- [[athena]] — project
- [[cohere]] — vendor
- [[lina]] — eval owner

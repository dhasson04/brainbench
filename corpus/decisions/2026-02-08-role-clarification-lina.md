---
name: 2026-02-08 Lina role-clarification
aliases: [adr-role-lina-2026-02-08]
type: decision
description: Lina owns the v0.5 ranker scope (Q2) end-to-end; second model engineer takes classifier maintenance.
created: 2026-02-08
last_updated: 2026-02-08
---

# 2026-02-08 Lina role-clarification

## Decision

[[lina]] owns the v0.5 ranker scope (training run + eval + production rollout) end-to-end through Q2 2026. Second model engineer takes classifier maintenance (no breaking changes pre-pivot completion). Lina's Q2 GPU budget locked at $28K via [[sofia]] / [[cohere]] procurement.

## Why now

The January [[smart-suggest]] gain is about to plateau without a deeper ranker rework. Q2 timing aligns with completing the [[2026-04-05-microservices-pivot]] (which makes the suggestion service the ideal swap-in surface for v0.5).

## Options considered

- **Lina owns v0.5, modeler holds classifier** — chosen.
- **Both work on v0.5 in parallel** — rejected. Classifier needs an operator; can't be no-ops for two months.
- **Defer v0.5 to Q3** — rejected. Competitive pressure ([[lexcortex]] underpricing) requires product-quality lead.

## What this means

- For [[lina]]: full v0.5 ownership; weekly status to Andreas.
- For second model engineer: classifier ops ownership; no breaking changes.
- For [[james]] and [[raj]]: receive v0.5 in May for suggestion-service swap-in.

## Timeline

- 2026-02-08: Decision shipped

## See Also

- [[lina]] — subject
- [[2026-04-05-microservices-pivot]] — depends on
- [[smart-suggest]] — surface

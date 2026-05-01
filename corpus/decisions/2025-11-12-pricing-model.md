---
name: 2025-11-12 — Pricing model
aliases: [pricing-model, 2025-11-12-pricing-model]
type: decision
description: Adopted per-seat with usage tier as the Acme AI pricing model after a 6-week debate between per-seat and per-document.
created: 2025-11-12
last_updated: 2025-11-12
sources:
  - source_type: notion-adr
    source_id: adr-007
    weight: 1.0
---

# 2025-11-12 — Pricing model

## Compiled Truth

**Decision:** Acme AI prices on a per-seat-per-month basis, with a usage tier that limits each seat to 200 contract-reviews/month before usage-based overage at $0.40/review.

**Status:** Implemented November 12, 2025; in production with [[crestwood]] and [[halberd]].

**Context:** [[marcus]] argued strongly for per-document pricing (better unit economics on heavy users like [[crestwood]]); [[daniel]] and [[sofia]] pushed for per-seat (simpler procurement, predictable revenue). [[lina]] provided model-cost data showing both pricings could be margin-positive. Final decision tilted toward per-seat after a benchmark against [[lexcortex]]'s pricing structure (also per-seat with usage caps).

**Trade-off accepted:** Heavy users (>200 reviews/seat/month) cost less than they would on per-document. Mitigated by the usage-tier overage. Revisit at Series A close.

---

## Timeline

- 2025-11-12: Decision finalized; rolled out to existing accounts on next renewal
- 2025-10-04: First proposal from [[marcus]] (per-document)
- 2025-09-30: Pricing review meeting with [[daniel]], [[marcus]], [[sofia]], [[lina]]

## See Also

- [[marcus]] — argued the dissenting side
- [[lexcortex]] — competitive benchmark
- [[crestwood]] — primary affected account

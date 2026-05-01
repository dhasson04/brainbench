---
name: "ADR — Pricing: per-seat SaaS over usage-based for v1"
type: decision
description: "Chose per-seat annual subscription over usage-based pricing for Athena v1; enterprise legal buyers prefer predictable spend; usage-based deferred to future product tiers."
created: 2025-09-10
last_updated: 2025-09-10
---

# ADR — Pricing: per-seat SaaS over usage-based

## Compiled Truth

**Decision**: [[athena]] v1 is priced as a per-seat annual subscription ($X/seat/year, minimum 25 seats). Usage-based pricing (per-contract or per-clause) is not offered in v1.

**Context**: [[daniel]] and [[marcus]] evaluated pricing models before the [[crestwood]] pilot close. Enterprise legal buyers (the target segment) strongly prefer predictable annual spend — they have budget cycles and can't get approval for variable monthly bills. [[crestwood]]'s Karen Osei explicitly said: "Our legal ops budget is fixed annually. I need to know what this costs."

**Rationale**: Per-seat pricing is the standard for enterprise legal software (iManage, NetDocuments, Ironclad all use it). It's familiar to buyers, easy to justify in procurement, and aligns with how legal teams are staffed. Usage-based pricing optimizes for high-volume, price-sensitive customers — not the enterprise legal segment Acme is targeting.

**Consequences**: Customers with few seats but high contract volume (e.g., a 10-seat team that reviews 1,000 contracts/month) may feel they're overpaying. Accepted tradeoff for v1. Usage tiers can be introduced in v2 once the customer base is larger.

## Timeline

- 2025-09-10: Decision

## See Also

- [[daniel]] — decision
- [[marcus]] — pricing research
- [[crestwood]] — buyer preference input
- [[athena]] — product

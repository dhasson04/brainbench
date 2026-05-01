---
name: "ADR — Data residency: AWS us-east-1 only for v1; EU region deferred"
type: decision
description: "All customer data processed and stored in AWS us-east-1 for v1; EU data residency (required for GDPR-sensitive customers) deferred to post-Series A; blocks EU enterprise sales."
created: 2025-11-01
last_updated: 2025-11-01
---

# ADR — Data residency: AWS us-east-1 only for v1

## Compiled Truth

**Decision**: All [[athena]] customer data (contracts, parsed clauses, review outputs) is processed and stored in AWS us-east-1 for v1. EU data residency is not offered.

**Context**: [[sofia]] evaluated the cost and complexity of multi-region data residency. AWS eu-west-1 for GDPR-compliant EU data storage requires: a separate Athena deployment, per-region key management, and data-sovereignty audit documentation. Estimated engineering cost: 6–8 weeks + $4K/month additional infra.

**Rationale**: Current [[crestwood]] and [[halberd]] are both US-headquartered and comfortable with US data residency. No current pipeline deal requires EU residency. The 6–8 week engineering investment is better spent on product features that close current deals.

**Consequences**: EU-headquartered enterprise prospects (and US companies with EU data-processing subsidiaries under GDPR) cannot be served until EU region is added. [[marcus]] to flag this limitation in EU-based prospect conversations.

## Timeline

- 2025-11-01: Decision
- Post-Series A: EU region planned

## See Also

- [[sofia]] — decision owner
- [[daniel]] — approved
- [[marcus]] — sales impact

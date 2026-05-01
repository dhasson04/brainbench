---
name: "ADR — Helix: few-shot calibration over per-tenant fine-tuning (v1)"
type: decision
description: "Chose few-shot prompt calibration over per-tenant fine-tuning for v1 redaction modes; faster to ship, migration path preserved for enterprise tier."
created: 2025-10-19
last_updated: 2025-10-19
---

# ADR — [[helix]]: few-shot calibration over per-tenant fine-tuning (v1)

## Compiled Truth

**Decision**: Use few-shot prompt calibration (customer-supplied labeled examples injected at inference time) rather than per-tenant fine-tuned model adapters for v1.

**Context**: [[raj]] and [[andreas]] evaluated both options during the October design phase. Fine-tuning offers a higher precision ceiling but requires a 2–3 week onboarding pipeline per customer and per-tenant GPU storage. Few-shot calibration ships in days — customer provides 20–30 labeled examples at setup, stored as a calibration library.

**Rationale**: v1 is about validating the redaction thesis with [[crestwood]] and [[halberd]]. Speed to customer feedback outweighs precision ceiling. Fine-tuning preserved as an enterprise-tier upgrade path once demand is proven.

**Consequences**: v1 precision floor is calibration-data quality–dependent. Customers with poor or sparse labeled examples will see lower precision. Mitigated by [[alex]]'s calibration session process.

## Timeline

- 2025-10-19: Decision

## See Also

- [[helix]] — project
- [[andreas]] — decision maker
- [[raj]] — evaluated options
- [[alex]] — calibration process owner

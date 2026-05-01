---
name: 2026-04-05 — Microservices pivot
aliases: [microservices-pivot, 2026-04-05-microservices-pivot]
type: decision
description: Decomposed [[athena]] from a monolith into per-stage microservices to enable parallel development, vendor-swap, and the [[helix]] sister service.
created: 2026-04-05
last_updated: 2026-04-29
sources:
  - source_type: notion-adr
    source_id: adr-016
    weight: 1.0
---

# 2026-04-05 — Microservices pivot

## Compiled Truth

**Decision:** Decompose [[athena]] from a single deployment unit into per-stage microservices: extraction, classification, suggestion, scoring. Each service owns its eval harness and can be deployed independently.

**Status:** Approved April 5, 2026; phase 1 of the migration completed April 29, 2026.

**Context:** Co-authored by [[daniel]] and [[andreas]]; [[maya]] owned the engineering rollout. Three motivating forces: (1) [[helix]] needs to be a sibling service in the same architecture rather than a feature inside [[athena]]; (2) per-tenant vendor-swap (e.g. swapping [[cohere]] embeddings for an enterprise-mandated alternative) is much cleaner with isolated services; (3) the [[2026-01-08-deploy-cadence]] gate makes monolithic deploys painful when only one stage has changed.

**Trade-off accepted:** Operational complexity rises (more deploys, more on-call surface). Mitigated by the same observability rigor [[raj]] established for the monolith. The lessons from sunset [[vector]] cited as supporting evidence — agentic extraction needs to be a first-class architectural unit, not a layer inside something else.

---

## Timeline

- 2026-04-29: Migration phase 1 complete
- 2026-04-05: Decision approved
- 2026-03-25: First architectural sketch shared with eng team
- 2026-02-25: [[helix]] greenlight surfaced the architectural pressure

## See Also

- [[daniel]] — co-author
- [[andreas]] — co-author
- [[athena]] — affected system
- [[helix]] — sister service enabled
- [[vector]] — cited lessons learned

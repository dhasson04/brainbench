---
name: 2026-02-08 Raj role-clarification
aliases: [adr-role-raj-2026-02-08]
type: decision
description: Raj takes data-layer ownership from Maya effective Feb 16; convenience-aggregation endpoint is his Q1 deliverable.
created: 2026-02-08
last_updated: 2026-02-08
---

# 2026-02-08 Raj role-clarification

## Decision

[[raj]] takes data-layer slice of [[2026-04-05-microservices-pivot]] from [[maya]] effective February 16. Convenience-aggregation endpoint (`POST /v1/aggregate`) is his Q1 deliverable — OpenAPI spec by February 13, implementation by mid-March, consumed by [[james]]'s front-end migration.

## Why now

Maya needs full migration-leadership bandwidth. Raj has orchestration context to inherit data-layer cleanly. Aggregation endpoint shape was decided February 8; implementation owner needs naming.

## Options considered

- **Raj takes data-layer + builds aggregation** — chosen.
- **Maya keeps data-layer, Raj builds aggregation only** — rejected. Maya bandwidth.
- **Hire to fill data-layer slice** — rejected. Time pressure.

## What this means

- For [[raj]]: data-layer slice ownership; aggregation endpoint deliverable; contract-review authority intact.
- For [[maya]]: releases data-layer review burden.
- For [[james]]: aggregation endpoint reduces front-end migration risk.

## Timeline

- 2026-02-08: Decision shipped
- 2026-02-13: OpenAPI spec deliverable
- 2026-02-16: Data-layer ownership effective

## See Also

- [[raj]] — subject
- [[maya]] — releases
- [[2026-04-05-microservices-pivot]] — central
- [[james]] — downstream consumer

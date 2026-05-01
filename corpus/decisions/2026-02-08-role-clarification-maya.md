---
name: 2026-02-08 Maya role-clarification
aliases: [adr-role-maya-2026-02-08]
type: decision
description: Maya transfers data-layer ownership to Raj; reduces direct-IC further to make room for migration leadership.
created: 2026-02-08
last_updated: 2026-02-08
---

# 2026-02-08 Maya role-clarification

## Decision

[[maya]] transfers data-layer slice of [[2026-04-05-microservices-pivot]] to [[raj]] effective February 16. Maya's direct IC drops to <20% for the migration window (March–April); the rest is migration sequencing, runbook authoring, and pair work with Andreas.

## Why now

Migration sequencing decided in February requires a single execution lead with bandwidth to handle the cross-cutting concerns (rollback runbooks, parallel-run coordination, customer comms). Maya can't do that and IC.

## Options considered

- **Maya transfers data layer, drops IC** — chosen.
- **Maya keeps data-layer, hires migration coordinator** — rejected. Wrong-shape hire under time pressure.
- **Andreas takes data-layer slice** — rejected. Andreas has the architecture-design seat, can't also do execution slices.

## What this removes / adds

- Removes from Maya: data-layer slice direct IC; ~10 hours/week of typical IC review.
- Adds: migration sequencing ownership; runbook authoring; March–April 1:1 with Andreas weekly (vs current biweekly).

## Timeline

- 2026-02-08: Decision shipped
- 2026-02-16: Effective date for Raj's data-layer ownership

## See Also

- [[maya]] — subject
- [[raj]] — receiver
- [[2026-04-05-microservices-pivot]] — central

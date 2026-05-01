---
name: 2026-02-08 James role-clarification
aliases: [adr-role-james-2026-02-08]
type: decision
description: James is named front-end migration owner for the microservices-pivot; design-systems engineer onboarding plan locked.
created: 2026-02-08
last_updated: 2026-02-08
---

# 2026-02-08 James role-clarification

## Decision

[[james]] is named front-end migration owner for [[2026-04-05-microservices-pivot]]: receives the convenience-aggregation endpoint from [[raj]] in March; ships the parallel-run UI by end of March; cuts over to per-service consumption by April 30. Design-systems engineer (starts March 2) reports to James with onboarding plan: week 1 ship one component, weeks 2-4 own design tokens migration.

## Why now

Migration sequencing decided February 8. Front-end requires single-throat-to-choke for the migration window. DS-engineer onboarding plan needed before they start.

## Options considered

- **James owns migration; DS-engineer reports immediately** — chosen.
- **Hire migration-specific contract front-end engineer** — rejected. James has the context; contractor would slow not speed.
- **Defer DS-engineer ownership 30 days** — rejected. Front-end work overlaps from day 1.

## What this means

- For [[james]]: migration ownership; DS-engineer manager.
- For DS-engineer: clear week-1 deliverable; clear month-1 scope.
- For [[priya]]: spec authority intact; partners on first ship.

## Timeline

- 2026-02-08: Decision shipped
- 2026-03-02: DS-engineer starts (referenced)

## See Also

- [[james]] — subject
- [[priya]] — spec partner
- [[2026-04-05-microservices-pivot]] — central

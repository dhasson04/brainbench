---
name: 2026-03-12 Athena deprecation plan — monolith API
type: decision
description: Monolith API deprecation begins April 8; convenience-aggregation endpoint as the migration bridge; full removal end of May.
created: 2026-03-12
last_updated: 2026-03-12
---

# 2026-03-12 [[athena]] deprecation plan — monolith API

## Decision

Begin monolith API deprecation on April 8 (per the cutover sequencing). The convenience-aggregation endpoint (`POST /v1/aggregate`, owned by [[raj]]) replaces the monolith API for any consumer that hasn't migrated to per-service consumption by then. Full monolith API removal target: end of May.

## Why now

Per the [[2026-01-23-architecture-tradeoff]] decision, monolith deprecation begins after the last service migration. Front-end migration timing requires the bridge endpoint; this ADR formalizes the bridge as the official interim path.

## Options considered

- **Aggregation endpoint as bridge; monolith full-remove end of May** — chosen.
- **Hard cutover at monolith deprecation start** — rejected. Forces same-day front-end ship.
- **Indefinite bridge** — rejected. Carries dual-stack maintenance burden.

## What this means

- For [[james]]: front-end can consume aggregation endpoint until end of May; per-service migration target April 30.
- For [[raj]]: aggregation endpoint must hold through May.
- For external (no external API customers today): n/a, but documented for future.

## Timeline

- 2026-03-12: Decision
- 2026-04-08: Monolith deprecation start
- 2026-05-31: Full removal target

## See Also

- [[athena]] — project
- [[raj]] — aggregation owner
- [[james]] — migration target
- [[2026-01-23-architecture-tradeoff]] — sequencing decision

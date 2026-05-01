---
name: "ADR — On-call: weekly rotation, 2-engineer escalation chain, PagerDuty alerts"
type: decision
description: "Established formal on-call rotation after the December 29 Crestwood incident; weekly rotation, primary + secondary, PagerDuty for P0/P1 alerts; no on-call for individual contributors below senior level."
created: 2026-01-15
last_updated: 2026-01-15
---

# ADR — On-call rotation established

## Compiled Truth

**Decision**: Formal on-call rotation established for [[athena]] production system. Weekly rotation (Monday – Sunday). Primary on-call: senior engineers ([[andreas]], [[james]], [[raj]] rotating). Secondary on-call: [[maya]] (product escalation) + [[daniel]] (executive escalation). PagerDuty configured for P0 (immediate, 24/7) and P1 (< 2 hour response, business hours extended).

**Context**: The December 29 [[crestwood]] batch saturation incident went undetected for 2 hours because there was no formal on-call. [[maya]] was paged manually by a Crestwood engineer. Unacceptable for a production enterprise system.

**Rationale**: Formalized rotation distributes on-call burden equitably and ensures clear accountability for every production hour. PagerDuty integration replaces the informal Slack monitoring.

**Consequences**: Senior engineers carry on-call burden every 3 weeks. Rotation must be adjusted as headcount grows (target: no engineer on-call more than 1 week in 6 once 12 engineers are on staff).

## Timeline

- 2026-01-15: Rotation established
- 2026-01-03: Informal ad-hoc patch for January 3 Crestwood batch (preceding this formal policy)

## See Also

- [[maya]] — initiated after incident
- [[andreas]] — on-call rotation
- [[james]] — on-call rotation
- [[raj]] — on-call rotation
- [[crestwood]] — incident catalyst

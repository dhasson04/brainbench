---
name: 2026-02-08 Andreas ↔ Maya 1:1
aliases: [1on1-andreas-maya-2026-02-08]
type: meeting
description: CTO direct; covered the microservices-pivot prototype validation status and Maya's request for an EM hire by Q3.
created: 2026-02-08
last_updated: 2026-02-08
sources:
  - source_type: calendar
    source_id: gcal:1on1-andreas-maya
    weight: 1.0
---

# 2026-02-08 Andreas ↔ Maya 1:1

## Compiled Truth

Standing biweekly between [[andreas]] (CTO) and [[maya]] (platform lead). Two main topics: prototype validation for the [[2026-04-05-microservices-pivot]] (still on track for an early-April ADR), and Maya raising the question of an EM hire to take her current people-management load.

Maya walked through the prototype results: per-stage service decomposition cleanly handles 3x current peak load with no orchestration-node saturation, latency added ~40ms per request (acceptable). She's blocked on one thing — the [[helix]] sibling-service contract needs a final pass with [[lina]] and [[raj]] before she can finalize the migration sequencing. Andreas offered to pair-review with her this Thursday.

On the EM hire: Maya now has 4 reports (her two infra ICs plus [[james]] and dotted-line on the new design-systems engineer). She's spending ~30% of her week on people management and feels the architecture work is suffering. Andreas: agreed the timing is right; he's planning to scope an EM role with [[daniel]] in March. Interim: Maya can reduce her direct-IC ownership of the migration's data-layer slice and have [[raj]] take it.

## Timeline

- 2026-02-08: 1:1 — pivot prototype + EM hire conversation
- 2026-02-12: Andreas + Maya pair-review on helix contract (commitment)

## See Also

- [[andreas]] — CTO
- [[maya]] — platform lead
- [[2026-04-05-microservices-pivot]] — prototype validation context
- [[helix]] — sibling service contract

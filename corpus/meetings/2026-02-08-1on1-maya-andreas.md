---
name: 2026-02-08 Maya ↔ Andreas pivot-tracking 1:1
aliases: [1on1-maya-andreas-2026-02-08]
type: meeting
description: Pivot-tracking between Maya and Andreas; concrete migration sequencing and the data-layer ownership handoff to Raj.
created: 2026-02-08
last_updated: 2026-02-08
sources:
  - source_type: calendar
    source_id: gcal:maya-andreas-pivot
    weight: 1.0
---

# 2026-02-08 Maya ↔ Andreas pivot-tracking 1:1

## Compiled Truth

Standing biweekly between [[maya]] and [[andreas]] — second instance of this conversation today (the morning's was the platform-lead 1:1; this one runs in the late afternoon and is purely pivot-tracking, kept on a separate calendar to protect both blocks). [[2026-04-05-microservices-pivot]] is the agenda.

Two concrete decisions: (1) the data-layer slice of the migration, currently owned by Maya, transfers to [[raj]] effective February 16. Maya will run a 60-minute handoff session with him on the 12th; Raj inherits the migration plan and the rollback runbook. (2) The cutover sequencing locks as: extraction service first (mid-March), classification second (late March), suggestion last (early April), monolith deprecation begins April 8. Andreas will socialize this sequencing with [[james]] and [[lina]] before announcing internally.

Open: the parallel-run window length. Andreas wants 3 weeks; Maya wants 2 to avoid carrying the dual-stack maintenance burden past late April. They'll decide once the extraction-service migration completes.

## Timeline

- 2026-02-08: Pivot-tracking 1:1
- 2026-02-12: Maya/Raj handoff session (commitment)
- 2026-02-16: Raj formally owns data-layer slice (commitment)

## See Also

- [[maya]] — platform lead
- [[andreas]] — CTO
- [[2026-04-05-microservices-pivot]] — central
- [[raj]] — receiving the data-layer ownership

---
name: 2026-02-20 — Engineering hiring bar
aliases: [eng-hiring-bar, 2026-02-20-eng-hiring-bar]
type: decision
description: Engineering hiring bar tightened to senior+ only for 2026; no new junior or new-grad hires until the team passes 25 engineers.
created: 2026-02-20
last_updated: 2026-02-20
sources:
  - source_type: notion-adr
    source_id: adr-012
    weight: 1.0
---

# 2026-02-20 — Engineering hiring bar

## Compiled Truth

**Decision:** Acme will hire only senior-level engineers (5+ years, demonstrated production-system ownership) through 2026. Junior, new-grad, and L3-equivalent hires are paused until the engineering team reaches 25 FTEs.

**Status:** In effect since February 20, 2026; affects the in-flight Q2 2026 hiring loop run by [[maya]].

**Context:** Authored by [[andreas]] as a response to a near-miss on a junior offer in February that would have stretched [[maya]]'s onboarding capacity. Argument: at our stage, every engineer needs to operate independently across the [[athena]] stack; juniors require mentorship cycles we can't afford during the [[2026-04-05-microservices-pivot]] migration.

**Trade-off accepted:** Higher per-hire cost; smaller candidate pool. Revisited at the next executive cadence in Q3.

---

## Timeline

- 2026-02-20: Decision finalized; communicated to [[maya]] and the eng team
- 2026-02-12: Near-miss junior offer (rescinded)

## See Also

- [[andreas]] — author
- [[maya]] — affected (runs the loop)
- [[2026-04-05-microservices-pivot]] — referenced as motivating context

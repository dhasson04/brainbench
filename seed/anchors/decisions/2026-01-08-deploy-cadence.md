---
name: 2026-01-08 — Deploy cadence
aliases: [deploy-cadence, 2026-01-08-deploy-cadence]
type: decision
description: Moved from daily continuous deploys to a weekly release cadence with hotfix exceptions, after a series of late-2025 production incidents.
created: 2026-01-08
last_updated: 2026-01-08
sources:
  - source_type: notion-adr
    source_id: adr-009
    weight: 1.0
---

# 2026-01-08 — Deploy cadence

## Compiled Truth

**Decision:** Acme deploys to production weekly (Tuesdays 10am Amsterdam time) with hotfix exceptions only for SEV1/SEV2 incidents. Replaces the previous "deploy whenever main is green" model.

**Status:** In effect since January 9, 2026.

**Context:** Authored by [[maya]] and informed by post-mortem data from [[raj]] on three incidents in November and December 2025. Two of the three incidents traced to deploys made within 30 minutes of model changes from [[lina]]'s pipeline; the deploy cadence change pairs with a stricter pre-deploy ML eval gate (managed by [[lina]]).

**Trade-off accepted:** Slower iteration on bug fixes (now bounded by next-Tuesday or hotfix exception). [[andreas]] dissented on principle ("we're losing the agility advantage of being small"); deferred to [[maya]] as the line owner.

---

## Timeline

- 2026-01-08: Decision finalized
- 2025-12-22: Third incident; triggered the policy review
- 2025-11-15 / 2025-12-03 / 2025-12-22: Incidents informing the decision

## See Also

- [[maya]] — author
- [[raj]] — post-mortem data source
- [[lina]] — eval-gate counterpart
- [[andreas]] — dissented

---
name: 2026-03-15 — Customer-call recording policy
aliases: [recording-policy, 2026-03-15-recording-policy]
type: decision
description: Customer calls are recorded only with explicit opt-in; recordings are retained 90 days then auto-deleted; access is logged.
created: 2026-03-15
last_updated: 2026-03-15
sources:
  - source_type: notion-adr
    source_id: adr-014
    weight: 1.0
---

# 2026-03-15 — Customer-call recording policy

## Compiled Truth

**Decision:** Acme records customer calls only with explicit opt-in (per call, not per account); recordings auto-delete after 90 days; every read access is logged and surfaced in the customer's account portal.

**Status:** In effect since March 15, 2026.

**Context:** Authored by [[sofia]] after [[crestwood]]'s risk team flagged recording handling as a blocker for the 200-seat expansion. Original Acme practice (record every call, retain indefinitely, accessible to the team broadly) was an unacceptable risk profile for an F500 in-house legal customer. Policy applies to calls run by [[marcus]], [[alex]], or [[daniel]].

**Trade-off accepted:** Lose recording-as-default (some product-feedback signal harder to recover); manual logging of access creates ops overhead for [[sofia]]. Required for [[crestwood]] expansion close.

---

## Timeline

- 2026-03-15: Policy finalized and communicated externally to [[crestwood]]
- 2026-03-04: [[crestwood]] risk-team flag

## See Also

- [[sofia]] — author
- [[crestwood]] — primary driver
- [[marcus]] — affected
- [[alex]] — affected

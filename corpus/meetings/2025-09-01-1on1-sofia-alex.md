---
name: 2025-09-01 Sofia ↔ Alex onboarding-process review
aliases: [1on1-sofia-alex-2025-09-01]
type: meeting
description: Ops ↔ CSM sync; covered the customer-onboarding checklist Alex inherited and the contract-data-handling step that needs Sofia's sign-off.
created: 2025-09-01
last_updated: 2025-09-01
sources:
  - source_type: calendar
    source_id: gcal:sofia-alex-onboarding
    weight: 1.0
---

# 2025-09-01 Sofia ↔ Alex onboarding-process review

## Compiled Truth

Cross-functional between [[sofia]] (Ops) and [[alex]] (CSM). Alex took over CSM ownership of [[crestwood]] from Daniel three weeks ago and is reviewing every step of the customer-onboarding process for gaps.

Topic: the contract-data-handling step. Currently when a new customer ingests their first contracts, the data flows to a generic intake bucket before being routed to per-customer storage. Alex flagged this as a procurement red-flag if a customer auditor looked at it. Sofia: agreed it's not great; it predates having more than one customer; she'll work with [[andreas]] this week to get a proper per-tenant ingest path scoped.

Second topic: an onboarding checklist Alex inherited that has 14 items, only 9 of which are still relevant. They paired-edited the doc on the call and shipped a v2 with 9 items.

## Timeline

- 2025-09-01: Onboarding-process review
- 2025-09-08: Per-tenant ingest path scoping with Andreas (commitment from Sofia)

## See Also

- [[sofia]] — Ops
- [[alex]] — CSM
- [[crestwood]] — current onboarding context
- [[andreas]] — owner of ingest-path scoping

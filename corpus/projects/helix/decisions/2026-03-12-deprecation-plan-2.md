---
name: "ADR — Helix: redaction-mode v1.0 scope freeze (party-identifying included, bulk-historical deferred)"
type: decision
description: "Froze v1.0 scope at three redaction modes; bulk-historical archive redaction (Halberd request) deferred to v1.1 to avoid scope creep before GA."
created: 2026-03-12
last_updated: 2026-03-12
---

# ADR — [[helix]]: v1.0 scope freeze

## Compiled Truth

**Decision**: v1.0 scope frozen at three redaction modes (PII, confidential-financial, party-identifying) plus the confidence-annotation UX. Bulk-historical archive redaction (processing thousands of existing contracts in a one-time batch) is deferred to v1.1.

**Context**: [[halberd]] procurement lead asked during the Feb calibration session whether Helix could process their historical contract archive (estimated 15,000 contracts) as a one-time bulk job at GA. [[alex]] escalated to [[maya]] and [[daniel]]. Bulk-historical requires queue management, progress reporting, and cost-control tooling not yet designed.

**Rationale**: Adding bulk-historical to v1.0 would delay GA by 4–6 weeks and introduce reliability surface that hasn't been tested. The three-mode GA with per-contract API already validates the core thesis. Halberd was informed; they accepted deferral given the early-preview compensation for dataset contribution.

**Consequences**: v1.1 milestone added to the roadmap. [[james]] to spec the bulk-job API in Q3 post-GA.

## Timeline

- 2026-03-12: Decision

## See Also

- [[helix]] — project
- [[maya]] — approved scope freeze
- [[daniel]] — decision
- [[halberd]] — requested bulk-historical
- [[james]] — v1.1 spec owner

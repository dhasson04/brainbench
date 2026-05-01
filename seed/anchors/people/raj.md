---
name: Raj Patel
aliases: [raj, rp]
type: person
description: Senior Backend Engineer at Acme AI; tech lead on the [[athena]] orchestration layer; on-call escalation point for production.
created: 2025-04-10
last_updated: 2026-04-15
sources:
  - source_type: hris
    source_id: rippling:emp_0014
    weight: 1.0
---

# Raj Patel

## Compiled Truth

Senior Backend Engineer; reports to [[maya]]. Tech lead on the [[athena]] orchestration layer (tool dispatch, result aggregation, retry semantics). The escalation point on the on-call rotation; co-author of the runbook for the post-mortem of the December 2025 outage that motivated [[2026-01-08-deploy-cadence]].

Previously infra engineer at a payments unicorn for 4 years; brought the deploy-pipeline patterns Acme now uses. Strong opinions on observability (insists every tool call emit structured spans); less interested in ML-side debates, defers to [[lina]] and [[andreas]] on model questions.

## Open Threads

- [[athena]] retry-budget — v2 rollout monitoring; expanding spans coverage to the redaction path for [[helix]]
- Observability spans — bringing the in-flight tool-call instrumentation up to the standard he wants before [[helix]] launches
- On-call escalation runbook — refresh after [[2026-01-08-deploy-cadence]] adoption

## Network

- **Direct manager:** [[maya]]
- **Direct reports:** none
- **Close cross-functional:** [[lina]] (model–orchestration interface), [[andreas]] (architecture review)

## Assessment

- Authoritative on backend orchestration trade-offs (tool dispatch, retries, span emission).
- Load-bearing on observability — every Athena tool call emits structured spans because Raj insisted on it.
- Defers to [[lina]] and [[andreas]] on model questions; not a dual-domain engineer.

---

## Timeline

- 2026-04-15: Shipped the [[athena]] retry-budget refactor
- 2026-04-05: Engineering reviewer for [[2026-04-05-microservices-pivot]]
- 2026-01-08: Provided the post-mortem data behind [[2026-01-08-deploy-cadence]]
- 2025-04-10: Joined as 4th eng hire

## See Also

- [[maya]] — manager
- [[athena]] — owns the orchestration layer
- [[2026-01-08-deploy-cadence]]

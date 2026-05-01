---
name: "ADR — Model versioning: immutable deployed versions, customer opt-in for upgrades"
type: decision
description: "Athena classifier versions are immutable once deployed; customers stay on their deployed version until they opt in to an upgrade; prevents surprise quality changes."
created: 2026-02-05
last_updated: 2026-02-05
---

# ADR — Model versioning: immutable deployed versions

## Compiled Truth

**Decision**: [[athena]] classifier model versions are immutable once deployed to a customer. A new classifier version (e.g., v0.4 → v0.5) is deployed to a staging environment first; customers are notified and can opt in to upgrade. No automatic rollout to production customers.

**Context**: [[raj]] proposed rolling upgrades (automatic deployment of new classifier versions). [[andreas]] and [[maya]] pushed back: enterprise legal buyers are auditing AI decisions against the model version that made them — "I need to know that the AI I approved in our procurement audit is the same AI reviewing contracts today."

**Rationale**: Model version immutability is a trust and compliance requirement, not just a preference. Legal teams document which AI version was active at any given time for internal audit trails. Automatic upgrades would break this audit chain.

**Consequences**: New classifier improvements require customer communication and opt-in, adding friction to model improvement deployment. Mitigated by making upgrade communication light-weight and by showing precision improvement evidence at upgrade time.

## Timeline

- 2026-02-05: Decision

## See Also

- [[raj]] — original proposal
- [[andreas]] — pushback
- [[maya]] — approved immutable policy
- [[athena]] — product
- [[crestwood]] — audit trail concern source

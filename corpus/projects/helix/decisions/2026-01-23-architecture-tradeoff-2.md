---
name: "ADR — Helix: circuit-breaker pattern on Athena API dependency"
type: decision
description: "Added circuit-breaker to Helix's Athena API call to degrade gracefully during Athena's microservices migration window; queues jobs for retry rather than failing hard."
created: 2026-01-23
last_updated: 2026-01-23
---

# ADR — [[helix]]: circuit-breaker on [[athena]] API dependency

## Compiled Truth

**Decision**: Helix's integration with the [[athena]] parsed-clause API uses a circuit-breaker pattern (Opossum library). When Athena is unreachable or returns 5xx, Helix queues the redaction job for retry (max 3 attempts, exponential backoff) and returns a `202 Accepted / queued` response to the caller rather than a hard error.

**Context**: [[athena]]'s microservices migration is running concurrently with Helix development. During migration cutover windows, transient Athena unavailability is expected. [[james]] flagged this in the Jan 9 architecture kickoff; [[maya]] approved adding the circuit-breaker.

**Rationale**: Helix is a batch-oriented service — customers tolerate queue-and-retry semantics. A hard failure during an Athena migration window would be invisible to the operations team and block redaction jobs silently. Queued retry makes the failure visible and self-healing.

**Consequences**: [[james]] must add a job-status polling endpoint and a dead-letter queue for jobs that exhaust retries. Adds ~2 days to the API scaffold.

## Timeline

- 2026-01-23: Decision

## See Also

- [[helix]] — project
- [[james]] — implementer
- [[maya]] — approved
- [[athena]] — dependency

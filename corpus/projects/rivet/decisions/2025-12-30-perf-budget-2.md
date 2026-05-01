---
name: "ADR — Rivet: near-real-time sync (webhook) over batch for annotation delivery"
type: decision
description: "Rivet delivers annotations via DMS webhook triggers rather than scheduled batch; annotations appear within 60 seconds of Athena review completion."
created: 2025-12-30
last_updated: 2025-12-30
---

# ADR — [[rivet]]: near-real-time sync via webhooks

## Compiled Truth

**Decision**: Rivet uses webhook-based event delivery — when [[athena]] completes a review, Rivet is notified via an internal event and writes the annotations to the DMS within 60 seconds. No scheduled batch jobs.

**Context**: [[james]] evaluated two delivery modes: (1) near-real-time webhooks (annotations appear in the DMS shortly after review completes) vs (2) nightly batch (annotations accumulated and delivered overnight). Customer preference was clear: [[crestwood]]'s Karen Osei: "If I submit a contract for review at 3pm and the annotations show up in iManage at 3:01pm, that's magic. If they show up tomorrow morning, I'll forget I submitted it."

**Rationale**: Near-real-time delivery is the experience customers expect from modern SaaS. The webhook approach adds 60 seconds of latency (event → annotation write) which is imperceptible in a review workflow. Batch would be simpler to implement but the UX degradation is too high.

**Consequences**: Rivet must handle DMS write failures gracefully (retry queue, dead-letter for manual intervention). Tariq to design the retry policy during Q3 implementation.

## Timeline

- 2025-12-30: Decision

## See Also

- [[rivet]] — project
- [[james]] — evaluated
- [[crestwood]] — customer preference input
- [[athena]] — upstream event source

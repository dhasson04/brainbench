---
name: "ADR — Rivet: annotation delivery SLA — 60s p95 from Athena completion"
type: decision
description: "Formal SLA for Rivet annotation delivery set at 60s p95 from Athena review completion to DMS annotation visible; webhook architecture is the mechanism."
created: 2026-04-05
last_updated: 2026-04-05
---

# ADR — [[rivet]]: annotation delivery SLA — 60s p95

## Compiled Truth

**Decision**: Rivet's formal SLA for annotation delivery is p95 < 60 seconds from [[athena]] review completion to DMS annotation visible in the customer's environment. This SLA will be included in the iManage integration addendum to customer contracts.

**Context**: [[crestwood]]'s Karen Osei explicitly asked for a latency commitment during the Crestwood pilot commitment discussion. [[james]] benchmarked the webhook-based architecture in the iManage sandbox: annotation write latency is 3–8 seconds per document. The 60-second SLA includes the Athena event propagation (< 5s), the Rivet processing (< 10s), and the DMS write latency plus DMS-side propagation.

**Rationale**: 60 seconds is well within the benchmark range; it gives 40+ seconds of headroom for network variability and edge cases. Tighter SLAs (e.g., 15 seconds) would require dedicated infrastructure and alert thresholds that are premature for a v1 integration.

**Consequences**: Tariq must design a monitoring system for annotation delivery latency — alerts when p95 approaches 45 seconds (15-second warning before SLA breach). [[james]] to define the alerting spec.

## Timeline

- 2026-04-05: Decision

## See Also

- [[rivet]] — project
- [[james]] — benchmarked
- [[crestwood]] — SLA beneficiary
- [[athena]] — upstream event source

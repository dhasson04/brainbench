---
name: "ADR — Helix: p95 latency target met; pre-warmed worker pool approved for production"
type: decision
description: "Pre-warmed WeasyPrint worker pool approved for production deployment after bringing p95 latency from 40s to 24s; additional cost justified by SLA."
created: 2026-04-05
last_updated: 2026-04-05
---

# ADR — [[helix]]: pre-warmed worker pool approved for production

## Compiled Truth

**Decision**: Pre-warmed WeasyPrint worker pool (pool size 4, always-on) approved for production. Estimated additional infrastructure cost: ~$180/month.

**Context**: The Dec 2025 performance budget ADR set p95 < 30s, and noted that WeasyPrint pre-warming was the required optimization. [[james]] implemented and benchmarked: p95 dropped from ~40s (cold) to ~24s (pre-warmed). The $180/month cost covers four always-on instances.

**Rationale**: [[crestwood]] and [[halberd]] SLAs (to be signed at GA) will carry a 60-second p95 guarantee. 24s gives sufficient headroom. Cost is trivial relative to ACV. [[daniel]] approved.

**Consequences**: Infrastructure cost line added to Helix's operational budget. [[sofia]] to include in the next board cost update.

## Timeline

- 2026-04-05: Decision

## See Also

- [[helix]] — project
- [[james]] — implemented and benchmarked
- [[daniel]] — approved
- [[sofia]] — budget tracking
- [[crestwood]] — SLA beneficiary
- [[halberd]] — SLA beneficiary

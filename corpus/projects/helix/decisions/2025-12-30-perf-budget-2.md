---
name: "ADR — Helix: performance budget for v1 (batch mode, p95 < 30s per contract)"
type: decision
description: "v1 performance budget set at p95 < 30s per contract in batch mode; real-time mode deferred; budget driven by Crestwood's overnight-batch workflow."
created: 2025-12-30
last_updated: 2025-12-30
---

# ADR — [[helix]]: performance budget for v1

## Compiled Truth

**Decision**: v1 performance budget is p95 < 30 seconds per contract (end-to-end: [[athena]] parse call + redaction inference + PDF rendering). Real-time preview mode is deferred to v2.

**Context**: [[crestwood]]'s primary workflow is overnight batch — they queue contracts for redaction in the evening, retrieve in the morning. [[halberd]]'s workflow is similar. No customer has expressed a real-time requirement for v1. [[andreas]] profiled the pipeline: Athena parse is ~5s, redaction inference is ~12s for a 30-page contract, WeasyPrint render is ~8s. Total: ~25s p50, ~40s p95 at current scale.

**Rationale**: The p95 target requires one infrastructure optimization — moving WeasyPrint to a pre-warmed worker pool. James will implement; expected to bring p95 below 30s. Without real-time mode, no further optimization is required.

**Consequences**: Any customer requiring real-time redaction preview (e.g., in-editor redaction during drafting) cannot be served until v2. Sales to flag this limitation during pre-GA conversations.

## Timeline

- 2025-12-30: Decision

## See Also

- [[helix]] — project
- [[andreas]] — profiled pipeline
- [[james]] — pre-warmed worker pool
- [[crestwood]] — batch workflow driver
- [[halberd]] — batch workflow

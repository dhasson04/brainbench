---
name: "ADR — Quill: draft generation latency budget (p95 < 60s per contract)"
type: decision
description: "Quill draft generation latency budget set at p95 < 60s per contract; batch generation is the primary workflow; real-time typing assistance is out of scope for v1."
created: 2025-12-30
last_updated: 2025-12-30
---

# ADR — [[quill]]: draft generation latency budget

## Compiled Truth

**Decision**: Quill v1 latency budget is p95 < 60 seconds per contract draft (end-to-end: prompt processing + generation + Athena audit pass + document formatting). Real-time typing assistance (sub-second clause suggestions during editing) is out of scope for v1.

**Context**: [[raj]]'s POC measured generation latency on the Claude API: MSA generation took 25–40 seconds depending on contract complexity. Adding the Athena audit pass adds ~12 seconds. Total: 37–52 seconds on current infrastructure.

**Rationale**: [[crestwood]] and [[halberd]] workflows are draft-on-demand, not real-time editing — they give a structured prompt and expect a document back in under a minute. The 60-second budget gives 8–23 seconds of headroom for production overhead. Real-time assistance requires a fundamentally different architecture (streaming, incremental generation) that's out of scope for v1.

**Consequences**: Any customer requiring real-time AI typing assistance cannot be served until v2. Sales to position Quill as a "generate and refine" workflow, not a "write with AI" workflow.

## Timeline

- 2025-12-30: Decision

## See Also

- [[quill]] — project
- [[raj]] — measured baseline
- [[crestwood]] — workflow reference
- [[halberd]] — workflow reference

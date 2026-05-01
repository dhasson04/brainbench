---
name: RFI flow
aliases: [rfi, rfi-flow, request-for-information]
type: concept
description: The agent-loop pattern at the heart of [[athena]]; every user query triggers a sequence of tool calls (search, read, classify) until a confidence threshold is reached.
created: 2025-04-12
last_updated: 2026-04-22
sources:
  - source_type: notion-glossary
    source_id: glossary:rfi
    weight: 1.0
---

# RFI flow

## Compiled Truth

"RFI" stands for Request for Information — internal jargon for the agent-loop pattern that drives every [[athena]] request. The shape: a user query enters; an agent uses a constrained tool surface (filesystem-style: search, read, classify) to gather evidence; the loop terminates when either (a) a [[trust-score]] confidence threshold is reached, or (b) an iteration cap is hit (currently 25). The transcript is preserved per request for audit and benchmark replay.

The pattern is borrowed from the constrained-bash agent shape that [[andreas]] worked on at Prosus AI; it's why Acme uses small, primitive tools rather than complex domain-specific verbs. The [[2026-04-05-microservices-pivot]] left the RFI flow itself untouched — only the per-stage execution changed.

---

## Timeline

- 2026-04-22: RFI iteration cap raised from 20 to 25 after [[lina]]'s eval pass
- 2025-04-12: Term coined; first appearance in the [[athena]] charter

## See Also

- [[athena]] — the canonical instance
- [[trust-score]] — the termination signal
- [[andreas]] — pattern originator

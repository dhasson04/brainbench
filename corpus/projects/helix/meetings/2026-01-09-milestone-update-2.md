---
name: 2026-01-09 Helix architecture kickoff
type: meeting
description: Architecture design kickoff; service boundary, input/output contract, and inference pipeline design agreed before Omar Shaikh starts Feb 3.
created: 2026-01-09
last_updated: 2026-01-09
---

# 2026-01-09 [[helix]] architecture kickoff

## Compiled Truth

[[andreas]], [[raj]], [[james]]. Architecture design kickoff to establish the service skeleton before the new ML hire joins.

Service boundary agreed: Helix runs as an independent microservice, consuming [[athena]]'s parsed-clause JSON via an internal API call. Output: a redacted clause list + a diff manifest JSON + a PDF rendering job queued to a separate rendering service.

Inference pipeline: a single LLM call per clause with a few-shot prompt template constructed from the customer's calibration examples. Three separate prompt templates (one per redaction mode). [[raj]] will own the prompt library; [[james]] will own the API layer and rendering queue.

Architecture doc to be written by Jan 20 for review before Omar's start.

## Timeline

- 2026-01-09: Architecture kickoff
- 2026-01-20: Architecture doc deliverable
- 2026-02-03: Omar Shaikh start (referenced)

## See Also

- [[helix]] — project
- [[andreas]] — architect
- [[raj]] — prompt library owner
- [[james]] — API + rendering owner
- [[athena]] — upstream dependency

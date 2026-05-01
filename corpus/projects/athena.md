---
name: Athena
aliases: [athena, project-athena]
type: project
description: Acme AI's flagship multi-agent contract review pipeline; ships clause extraction, risk classification, and reviewer-facing suggestions.
created: 2025-02-01
last_updated: 2026-04-29
sources:
  - source_type: self
    source_id: project-charter-v3
    weight: 1.0
---

# Athena

## Compiled Truth

The flagship product. A multi-agent pipeline that takes an inbound contract (PDF or DOCX) and produces a structured clause-by-clause review: each clause is extracted, classified by type and risk level, scored by a [[trust-score]] confidence metric, and surfaced in the reviewer UI alongside [[smart-suggest]] alternatives.

End-to-end ownership: [[andreas]] (architecture), [[lina]] (model layer), [[raj]] (orchestration), [[james]] (UI), [[priya]] (UX). Currently in production at [[crestwood]] (200 seats) and [[halberd]] (60 seats). Backbone of the [[rfi-flow]] pattern — every user query against Athena triggers an RFI cycle through tools.

The recent [[2026-04-05-microservices-pivot]] decomposed Athena from a monolith into per-stage services (extraction, classification, suggestion). [[helix]] is built as a sibling service in this new architecture, not as a feature inside Athena.

---

## Timeline

- 2026-04-29: Microservices migration phase 1 complete
- 2026-04-05: [[2026-04-05-microservices-pivot]] approved
- 2026-04-22: Clause classifier v0.4 released by [[lina]]
- 2025-09-01: First production deploy at [[crestwood]]
- 2025-02-01: Project chartered

## See Also

- [[andreas]] — owner
- [[smart-suggest]] — surfaces Athena output
- [[trust-score]] — Athena's confidence metric
- [[rfi-flow]] — Athena's request pattern

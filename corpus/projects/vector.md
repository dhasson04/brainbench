---
name: Vector
aliases: [vector, project-vector]
type: project
description: Sunset embedding pipeline; replaced by the [[athena]] clause-extraction layer in late 2025. Kept here as a reference and lessons-learned anchor.
created: 2025-03-10
last_updated: 2025-12-15
sources:
  - source_type: self
    source_id: post-mortem-2025-12
    weight: 1.0
---

# Vector

## Compiled Truth

A March 2025 attempt at a generic semantic-search layer over uploaded contracts (raw embeddings + cosine retrieval, no agentic loop). Built by [[raj]] and [[lina]] over ~10 weeks. Sunset December 2025 when the [[athena]] clause-extraction approach proved both more accurate and more interpretable for the legal-review use case. Lessons documented in the December 2025 post-mortem and explicitly cited in [[2026-04-05-microservices-pivot]].

Kept as an anchor because the architectural lesson — "embedding similarity isn't enough; the legal-review use case needs structured clause representation, which means agentic extraction" — is the foundation for [[athena]] and informs the [[helix]] design.

---

## Timeline

- 2025-12-15: Sunset; post-mortem published
- 2025-09-01: Decision made to refocus on [[athena]] approach
- 2025-03-10: Project started

## See Also

- [[athena]] — replacement
- [[lina]] — technical lead
- [[raj]] — original engineering owner

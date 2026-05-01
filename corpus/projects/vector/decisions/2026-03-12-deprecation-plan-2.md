---
name: "ADR — Vector: post-mortem cited in Athena microservices pivot ADR background"
type: decision
description: "Vector post-mortem formally cited in the Athena microservices pivot ADR to explain the historical origin of Athena's clause-extraction architecture."
created: 2026-03-12
last_updated: 2026-03-12
---

# ADR — [[vector]]: cited in [[2026-04-05-microservices-pivot]] background

## Compiled Truth

**Decision**: The Vector post-mortem is formally cited in the [[2026-04-05-microservices-pivot]] ADR under the "Background" section, completing the architectural lineage: Vector (failed) → Athena monolith (succeeded) → Athena microservices (scaling).

**Context**: [[raj]] was writing the microservices pivot ADR and needed to explain why Athena's structured clause-extraction approach is the core design invariant that must be preserved through the migration. Rather than re-explaining the reasoning, he cited the Vector post-mortem as the definitive explanation.

**Rationale**: Cross-referencing the post-mortem in the pivot ADR creates an explicit knowledge chain. Future engineers reading the pivot ADR can trace the architectural reasoning back to the Vector experiment and understand why the structured-extraction approach is treated as non-negotiable.

**Consequences**: The post-mortem is now embedded in Athena's formal architecture history as a permanent reference. It should not be deleted or significantly edited without updating the pivot ADR.

## Timeline

- 2026-03-12: Cited in pivot ADR

## See Also

- [[vector]] — archived project
- [[2026-04-05-microservices-pivot]] — citing ADR
- [[athena]] — architectural lineage
- [[raj]] — connected the chain

---
name: "ADR — Rivet: Athena output format extension for bounding boxes"
type: decision
description: "Extended Athena's review output format to include PDF bounding box coordinates per clause; required for DMS annotation positioning; backward-compatible addition."
created: 2026-01-23
last_updated: 2026-01-23
---

# ADR — [[rivet]]: Athena output format extension for bounding boxes

## Compiled Truth

**Decision**: [[athena]]'s review output format is extended to include a `boundingBox` field per clause (`{ page: number, x: number, y: number, width: number, height: number }`). This data is already computed internally during PDF parsing; the extension makes it externally available.

**Context**: Rivet needs to know the position of each clause in the source document to write annotations at the correct location in the DMS. [[athena]] already computes bounding boxes for its internal UI highlighting. Exposing them in the API output enables Rivet to use them without a separate parsing step.

**Rationale**: Reusing Athena's existing PDF parsing work avoids duplicating the coordinate computation. The output format change is backward-compatible (new field, existing consumers can ignore it). Rivet can be built without any changes to the PDF parsing infrastructure.

**Consequences**: All existing [[athena]] API consumers receive the new field but are not required to use it. [[james]] to update the API documentation.

## Timeline

- 2026-01-23: Decision

## See Also

- [[rivet]] — project
- [[james]] — implementer
- [[athena]] — API change

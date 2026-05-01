---
name: "ADR — Rivet: annotation write-back over document replacement"
type: decision
description: "Rivet writes Athena review output as annotations to existing DMS documents rather than replacing or duplicating them; preserves document history and DMS audit trail."
created: 2025-10-19
last_updated: 2025-10-19
---

# ADR — [[rivet]]: annotation write-back over document replacement

## Compiled Truth

**Decision**: Rivet writes [[athena]]'s review output as annotations on the original DMS document (inline comments/highlights) rather than replacing the document with an annotated version or uploading a separate copy.

**Context**: [[james]] evaluated three approaches: (1) annotate in place, (2) replace document with annotated version, (3) upload a parallel copy. Option 2 breaks DMS version history; option 3 creates document sprawl and confusion about which version is authoritative.

**Rationale**: Annotation-in-place is the DMS-native pattern — iManage, NetDocuments, and SharePoint all have annotation APIs designed for this use case. The source document remains authoritative; annotations are a layer on top. DMS audit trails stay intact; document version history is unaffected.

**Consequences**: Requires the DMS annotation API to support all of Athena's output types (clause-level comments, severity ratings, suggested edits). Some annotation types may not map cleanly to all DMS annotation schemas — James to identify gaps per DMS.

## Timeline

- 2025-10-19: Decision

## See Also

- [[rivet]] — project
- [[james]] — evaluated
- [[athena]] — output source

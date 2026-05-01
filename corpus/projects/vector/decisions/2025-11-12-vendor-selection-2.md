---
name: "ADR — Vector: Pinecone archive retained in S3 post-shutdown"
type: decision
description: "Vector's Pinecone index snapshot archived to S3 rather than deleted; negligible cost, retained as reference artifact; clause-type labels separately transferred to Athena."
created: 2025-11-12
last_updated: 2025-11-12
---

# ADR — [[vector]]: Pinecone archive retained in S3

## Compiled Truth

**Decision**: The Pinecone vector index is snapshotted to S3 (`acme-ai-archives/vector/`) before deletion. The archive is retained indefinitely as a reference artifact. It is not deleted.

**Context**: [[james]] evaluated three disposal options: (1) delete everything, (2) export to S3 and retain, (3) migrate the embeddings to a cheaper vector store for continued read-only access. Option 3 adds ongoing cost; option 1 is irreversible. Option 2 is the middle path.

**Rationale**: The 847-clause embedding archive costs ~$0.04/month in S3. If the embedding approach is ever revisited (different domain, different use case), having the original vectors for comparison is valuable. The cost of retention is trivially low; the cost of needing it and not having it is non-zero.

**Consequences**: The archive is a research artifact, not a production dependency. It requires no maintenance. [[james]] tagged it "retain indefinitely — reference artifact."

## Timeline

- 2025-11-12: Decision

## See Also

- [[vector]] — project
- [[james]] — decision

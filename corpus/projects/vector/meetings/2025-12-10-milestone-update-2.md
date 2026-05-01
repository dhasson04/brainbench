---
name: 2025-12-10 Vector Pinecone archive export complete
type: meeting
description: Pinecone index snapshot archived to S3; index deletion scheduled December 15; GPU endpoint shutdown same day.
created: 2025-12-10
last_updated: 2025-12-10
---

# 2025-12-10 [[vector]] Pinecone archive export complete

## Compiled Truth

[[james]] completed the Pinecone index snapshot export to S3 (`acme-ai-archives/vector/pinecone-snapshot-2025-12-10.parquet`). The snapshot contains 847 clause embeddings from the [[crestwood]] pilot dataset — retained for potential future reference.

[[raj]] confirmed the snapshot is readable and the metadata is intact. Index deletion and GPU instance shutdown scheduled for December 15 per the deprovisioning plan.

Post-mortem document finalized and ready. [[raj]] will publish to the internal wiki and send the all-hands Slack on December 15.

## Timeline

- 2025-12-10: Archive export complete
- 2025-12-15: Full shutdown + post-mortem publication

## See Also

- [[vector]] — project
- [[james]] — deprovisioning
- [[raj]] — post-mortem ready
- [[crestwood]] — pilot dataset (archived)

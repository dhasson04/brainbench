---
name: 2025-10-21 Vector infrastructure deprovisioning plan
type: meeting
description: Infrastructure deprovisioning plan finalized; GPU embedding endpoint and vector DB cluster to be shut down December 15; cost savings ~$2,400/month.
created: 2025-10-21
last_updated: 2025-10-21
---

# 2025-10-21 [[vector]] infrastructure deprovisioning plan

## Compiled Truth

[[james]], [[raj]]. Infrastructure deprovisioning plan.

Vector infrastructure: one A10G GPU instance ($1,800/month) for the embedding endpoint; one Pinecone p1 index ($600/month) for the vector database. Total: $2,400/month in standby mode.

Deprovisioning plan:
1. Archive the Pinecone index export (snapshot for potential future reference) — December 10
2. Delete the Pinecone index — December 12
3. Shut down the GPU instance — December 15
4. Remove environment variables and AWS IAM role — December 15

[[james]] to run the deprovisioning steps; [[raj]] to confirm the archive export is complete before deletion. No data is customer-identifiable (embeddings are mathematical representations, not raw text).

## Timeline

- 2025-10-21: Deprovisioning plan finalized
- 2025-12-10: Archive export
- 2025-12-15: Full shutdown

## See Also

- [[vector]] — project
- [[james]] — deprovisioning owner
- [[raj]] — archive confirmation

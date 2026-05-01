---
name: 2025-09-01 Vector precision review — Athena comparison
type: meeting
description: Precision comparison between Vector (embedding retrieval) and Athena (clause-extraction) on the Crestwood pilot dataset; Athena is ahead on every metric.
created: 2025-09-01
last_updated: 2025-09-01
---

# 2025-09-01 [[vector]] precision review — [[athena]] comparison

## Compiled Truth

[[raj]], [[lina]], [[andreas]]. Head-to-head precision comparison on the [[crestwood]] pilot dataset (100 contracts, 847 clauses).

Vector (embedding cosine retrieval): 71% precision, 68% recall on clause-level issue detection. Latency: 180ms p95.

[[athena]] (structured clause extraction + agentic loop): 81% precision, 78% recall. Latency: 420ms p95.

Athena is ahead on precision and recall; Vector is faster. [[raj]] noted Vector's precision has plateaued — the embedding approach can't distinguish between clauses that are *similar* to problematic clauses and clauses that *are* problematic without understanding the clause structure. Athena's extraction approach handles this by design.

[[andreas]] position: Vector's speed advantage doesn't justify the precision deficit for legal review. Piloting with Crestwood at 71% precision risks losing the customer.

## Timeline

- 2025-09-01: Comparison run

## See Also

- [[vector]] — project
- [[raj]] — evaluation
- [[lina]] — technical lead
- [[athena]] — comparison
- [[crestwood]] — pilot dataset

---
name: 2025-09-11 Vector precision improvement attempts
type: meeting
description: Lina and Raj tried three approaches to improve Vector precision; none materially moved the needle; confirms the embedding-retrieval ceiling is a structural limitation.
created: 2025-09-11
last_updated: 2025-09-11
---

# 2025-09-11 [[vector]] precision improvement attempts

## Compiled Truth

[[lina]], [[raj]]. Three improvement attempts over 10 days:

1. **Larger embedding model (text-embedding-3-large)**: +1pt precision. Not meaningful.
2. **Hybrid search (BM25 + embedding re-rank)**: +3pt precision (74%). Better but still behind Athena.
3. **Fine-tuned embeddings on legal contract domain**: +2pt precision on the fine-tuned distribution, -1pt on out-of-distribution contracts. Net zero.

[[lina]]'s conclusion: "The ceiling is structural. Embedding similarity captures 'this clause is similar to problematic clauses' but legal review requires 'this clause *is* problematic *because* of specific language in clause 7.3.' That's a reasoning step that embeddings don't do." The Athena approach (structured extraction + LLM reasoning over extracted clauses) solves the reasoning step natively.

[[raj]] agrees. Recommended to [[andreas]]: plan the Vector sunset.

## Timeline

- 2025-09-11: Improvement attempts concluded

## See Also

- [[vector]] — project
- [[lina]] — technical lead
- [[raj]] — co-author
- [[athena]] — comparison basis

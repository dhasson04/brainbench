---
name: 2026-03-20 Quill second fine-tuning run — 1.9 error rate
type: meeting
description: Second fine-tuning run with EU-US MSA pairs; error rate at 1.9, below the 2.0 target; team considers this POC success; charter discussion moves to April planning.
created: 2026-03-20
last_updated: 2026-03-20
---

# 2026-03-20 [[quill]] second fine-tuning run — 1.9 error rate

## Compiled Truth

[[raj]] second fine-tuning run results. Added 52 EU-US cross-border MSA pairs to the training set; re-ran fine-tune on 532-pair corpus.

Error rate on holdout: **1.9 material errors per contract** — below the 2.0 target. Still above the human baseline (1.2) but meaningfully competitive with what [[lexcortex]] preview reviewers reported (2–4 errors/contract).

[[daniel]] called this a POC success. The technical bet is now: fine-tuned model + Athena-as-auditor closed-loop quality improvement can get Acme to parity with LexCortex within 2 training iterations, then ahead with ongoing improvement.

Charter discussion moves to April planning. [[maya]] to add Quill to the April agenda alongside [[rivet]]. The June board deadline is now achievable with a concrete charter proposal.

## Timeline

- 2026-03-20: POC success declared
- 2026-04: Charter discussion

## See Also

- [[quill]] — future project
- [[raj]] — experiment owner
- [[daniel]] — declared POC success
- [[maya]] — added to April planning
- [[rivet]] — competing for Q4 capacity
- [[lexcortex]] — benchmark

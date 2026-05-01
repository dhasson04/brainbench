---
name: 2026-02-18 Quill fine-tuning experiment design
type: meeting
description: Raj designs fine-tuning experiment to push error rate below 2.0; uses 500 labeled MSA pairs (human draft + AI draft + error annotations) as training data.
created: 2026-02-18
last_updated: 2026-02-18
---

# 2026-02-18 [[quill]] fine-tuning experiment design

## Compiled Truth

[[raj]], [[andreas]]. Following the board presentation, [[daniel]] authorized [[raj]] to spend 20% time on Quill fine-tuning research while [[helix]] is the primary project.

Experiment design: 500 labeled MSA pairs — each pair has a human-drafted clause, an AI-drafted clause, and annotations marking which errors exist in the AI version and why. Training goal: reduce the three systematic error categories (liability cap, jurisdiction gaps, undefined terms) to near-zero.

Data source: [[crestwood]] has agreed in principle to share 200 anonymized MSA pairs (redacted for counterparty info) as part of the existing data partnership. [[alex]] to confirm. Remaining 300 sourced from public contract repositories.

Timeline: experiment design ready by March 1; training and evaluation through March.

## Timeline

- 2026-02-18: Experiment designed
- 2026-03-01: Training data target
- 2026-03: Training and evaluation

## See Also

- [[quill]] — future project
- [[raj]] — experiment owner
- [[andreas]] — reviewed design
- [[crestwood]] — data source
- [[alex]] — data partnership confirmation

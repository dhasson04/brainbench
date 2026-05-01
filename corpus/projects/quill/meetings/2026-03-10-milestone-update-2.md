---
name: 2026-03-10 Quill fine-tuning run — initial results
type: meeting
description: First fine-tuning run complete; error rate drops to 2.8 (down from 4.1 baseline); liability cap errors near-zero; jurisdiction gaps stubborn.
created: 2026-03-10
last_updated: 2026-03-10
---

# 2026-03-10 [[quill]] fine-tuning run — initial results

## Compiled Truth

[[raj]] first fine-tuning run complete on 480-pair dataset. Results on holdout evaluation set (100 AI-generated MSAs audited by [[athena]] review pipeline):

Material errors per contract: **2.8** (down from 4.1 prompt-only baseline, target: <2.0).

By category:
- Liability cap miscalibration: 0.3 errors/contract (near-zero — fine-tuning worked well here)
- Jurisdiction gaps: 1.2 errors/contract (stubborn — dataset has few EU-US cross-border examples)
- Undefined term references: 1.3 errors/contract (improvement but not eliminated)

[[andreas]] assessment: the 2.8 result is genuinely impressive for a first run. The jurisdiction gap is a data problem, not a model problem — needs more cross-border examples in the training set.

[[raj]] to source 50 additional EU-US MSA pairs and run a second fine-tune iteration in March.

## Timeline

- 2026-03-10: First fine-tune results

## See Also

- [[quill]] — future project
- [[raj]] — experiment owner
- [[andreas]] — reviewed results
- [[athena]] — audit pipeline

---
name: 2025-10-11 Helix technical feasibility review
type: meeting
description: Technical feasibility review; Andreas prototyped PII redaction on Athena parsed output; precision 91% on internal test set.
created: 2025-10-11
last_updated: 2025-10-11
---

# 2025-10-11 [[helix]] technical feasibility review

## Compiled Truth

[[andreas]] built a weekend prototype using [[athena]]'s parsed clause JSON as input and a fine-tuned NER model for PII detection. On a 200-clause internal test set: 91% PII precision, 87% recall. Confidential-financial mode not prototyped yet — trickier because the boundary between "pricing" and "general financial context" is domain-specific.

[[raj]] identified the key unsolved problem: model needs per-customer calibration data to learn what each company considers confidential. A zero-shot model will have high false-negative rate on confidential-financial mode.

Andreas flagged that [[lina]]'s work on the v0.5 ranker has relevant signal-extraction approaches worth borrowing.

## Timeline

- 2025-10-11: Feasibility review

## See Also

- [[helix]] — project
- [[andreas]] — prototyped
- [[raj]] — identified calibration problem
- [[lina]] — relevant signal work
- [[athena]] — upstream parse dependency

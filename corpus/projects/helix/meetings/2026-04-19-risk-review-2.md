---
name: 2026-04-19 Helix confidence-annotation UX spec review
type: meeting
description: Confidence-annotation UX spec reviewed; Priya's design approved; Lina's ranker signals improve confidential-financial recall to 87%; GA timeline holding Q3.
created: 2026-04-19
last_updated: 2026-04-19
---

# 2026-04-19 [[helix]] confidence-annotation UX spec review

## Compiled Truth

[[priya]] presented the confidence-annotation UX spec. Each redacted clause now shows: a confidence tier (High/Medium/Low), a one-sentence rationale ("redacted: contains dollar-denominated pricing term"), and an override toggle. [[james]] estimated 3 days implementation. [[maya]] approved the spec; James to ship by April 28.

[[lina]]'s ranker signal reuse experiment: a soft-attention signal from the classification ranker applied to confidential-financial mode improved recall from 84% to 87% — now above the 85% bar. Both precision and recall cleared on all three modes.

GA timeline: Q3 2026 holding. [[crestwood]] beta feedback incorporated; [[halberd]] private preview planned for May 15 to gather a second customer signal before GA.

## Timeline

- 2026-04-19: UX spec approved
- 2026-04-28: Confidence UI shipped (target)
- 2026-05-15: Halberd private preview (planned)

## See Also

- [[helix]] — project
- [[priya]] — UX spec
- [[james]] — implementation
- [[lina]] — ranker signal contribution
- [[crestwood]] — beta partner
- [[halberd]] — preview planned

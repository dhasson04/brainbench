---
name: 2026-01-20 Design research readout — smart-suggest acceptance gap
type: meeting
description: Priya's design research readout on why smart-suggest acceptance rate was stuck at 62%; confidence score UX is the fix; overhaul shipped January 15–19.
created: 2026-01-20
last_updated: 2026-01-20
---

# 2026-01-20 Design research readout — [[smart-suggest]] acceptance gap

## Compiled Truth

[[priya]], [[maya]], [[marcus]]. Design research readout.

[[priya]] ran 5 user interviews with [[crestwood]] reviewers in December. Root cause of 62% acceptance rate: reviewers couldn't interpret the raw 0–1 confidence score display — "0.73 doesn't mean anything to me." They were rejecting suggestions they didn't understand rather than suggestions they disagreed with.

Fix (shipped January 15–19): replaced numeric confidence with a three-tier label (High/Medium/Low) + a one-line rationale per suggestion. Acceptance rate in the first week: 78%.

[[priya]] framing: "This is a classic UX mistake — we optimized the model and forgot to optimize the interface. The model was right 62% of the time; users were just confused about when to trust it."

[[marcus]]: "78% acceptance is now a key marketing stat — reviewers actively agree with the AI 4 out of 5 times."

## Timeline

- 2026-01-20: Readout
- 2026-01-15: Smart-suggest overhaul shipped

## See Also

- [[priya]] — research + design
- [[maya]] — product
- [[marcus]] — marketing stat
- [[smart-suggest]] — feature
- [[crestwood]] — research participants

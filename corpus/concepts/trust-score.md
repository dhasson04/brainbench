---
name: Trust Score
aliases: [trust-score, ts, confidence-score]
type: concept
description: Acme's internal confidence metric for any [[athena]]-generated output; surfaced in-UI per [[priya]]'s 2026-02 decision; owned by [[lina]].
created: 2025-09-04
last_updated: 2026-04-22
sources:
  - source_type: notion-glossary
    source_id: glossary:trust-score
    weight: 1.0
---

# Trust Score

## Compiled Truth

A 0.0–1.0 confidence metric attached to every [[athena]] output (extracted clause, classification, suggestion). Computed as a function of model log-probabilities, [[provenance-chain]] source weights, and (for classifications) historical accuracy on similar input. Owned end-to-end by [[lina]] — definition, production monitoring, and the eval harness that calibrates it monthly.

Surfaced in the reviewer UI per [[priya]]'s February 2026 decision. Used as the termination signal for the [[rfi-flow]]: when the loop reaches a configurable confidence threshold (default 0.85), it stops; if the cap is hit first, the request degrades to "low-confidence" output flagged in [[smart-suggest]].

Open question (per [[quill]] discussion): does the same metric apply to *generated* content where there's no ground truth to grade against? [[andreas]] is on record skeptical; [[lina]] is exploring per-token entropy as a proxy.

---

## Timeline

- 2026-04-22: Recalibrated against the v0.4 classifier
- 2026-02-14: In-UI surfacing decision by [[priya]]
- 2025-09-04: Metric defined; first version shipped

## See Also

- [[lina]] — owner
- [[athena]] — produces the score
- [[smart-suggest]] — surfaces the score
- [[rfi-flow]] — uses it as a termination signal

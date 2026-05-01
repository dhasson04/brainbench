---
name: 2026-02-08 Lina ↔ Sofia 1:1
aliases: [1on1-lina-sofia-2026-02-08]
type: meeting
description: Cross-functional sync; covered the model-eval cost line item Sofia is tracking and the open question of compute reservation for the Q2 classifier-v0.5 training run.
created: 2026-02-08
last_updated: 2026-02-08
sources:
  - source_type: calendar
    source_id: gcal:lina-sofia-finance
    weight: 1.0
---

# 2026-02-08 Lina ↔ Sofia 1:1

## Compiled Truth

Quarterly cross-functional between [[lina]] (model layer) and [[sofia]] (Ops / finance). Sofia tracks the model-eval line item monthly because it's now the second-largest variable cost after compute serving.

Sofia surfaced that January eval spend was $14,200 — up from $9,800 in December — and asked Lina whether that level holds. Lina explained: the December [[trust-score]] recalibration pushed eval volume up, and January was the first full month of recalibrated load. February-March should hold near $14K, then drop ~25% in April once the recalibrated baselines stabilize.

Second topic: classifier v0.5 training run, planned for Q2. Lina needs ~$28K of one-time GPU reservation. Sofia confirmed the budget exists in the Q2 forecast; she asked Lina to file the compute-procurement request through [[cohere]] (current vendor) by mid-March to avoid waitlist risk.

## Timeline

- 2026-02-08: 1:1 — eval cost + Q2 compute reservation
- 2026-03-15: Lina to file compute reservation (commitment)

## See Also

- [[lina]] — model-layer lead
- [[sofia]] — Ops
- [[trust-score]] — eval-cost driver
- [[cohere]] — compute vendor

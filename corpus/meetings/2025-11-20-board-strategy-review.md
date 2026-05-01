---
name: 2025-11-20 Board strategy review
aliases: [board-2025-11-20]
type: meeting
description: Quarterly strategy review; ARR $380K, pricing-model decision shipped, athena scaling concerns surfaced, two senior eng offers out.
created: 2025-11-20
last_updated: 2025-11-20
sources:
  - source_type: calendar
    source_id: gcal:board-q4-2025-review
    weight: 1.0
  - source_type: self
    source_id: daniel-recap
    weight: 0.9
---

# 2025-11-20 Board strategy review

## Compiled Truth

Quarterly strategy review, on-cadence. [[daniel]], [[andreas]], Sarah Chen (Forge). Marc Hollander absent — diligence-prep deferred to next session. ~80 minutes.

**Operating metrics.** ARR $380K end of October, $410K mid-November. Growth rate on Q4 trajectory matching the model Daniel sent the board September 1. Burn $205K/month (full Q4 hiring plan absorbed). Runway 14 months. NDR not meaningful yet but [[crestwood]] expansion alone (50→75 → likely 100 in Q1) is currently driving 38% of the period-over-period growth.

**GTM update.** [[2025-11-12-pricing-model]] shipped November 12 — flat per-seat ($1,600/seat/year up to 50 seats, $1,400 above 50, no per-document fee). [[marcus]] reports that two stalled mid-market deals re-engaged within five days of the announcement. [[crestwood]] renewal conversation kicked off November 17, scheduled to close late January at expected 100-seat conversion ($160K ACV). [[halberd]] in healthy production at 60 seats; first NPS survey returned 9.1.

**Product update.** [[athena]] scaling concerns are real. [[andreas]] presented the data: Tuesday batch processing for [[crestwood]] is regularly hitting 95%+ CPU on the orchestration node, and the next two SMB customers will push us past peak capacity by mid-December. The fix path is clear — decompose into per-stage services — but the work is 4–6 weeks. Andreas asked the board for cover to deprioritize one Q1 product item to make room. Sarah: agreed in principle, requested explicit decision via ADR. Item moved to architecture sprint planning, target Q1.

**People update.** Headcount 9 ([[lina]]'s second model engineer started November 4). Two senior backend offers out as of November 18 — both candidates from Sarah's network, expected response next week. CSM hire (third headcount add of the quarter) starts December 1. Q1 hiring slate: design systems engineer, data analyst.

**Strategic discussion — competitive map.** Per the September ask, Daniel walked through a one-page comparison of [[lexcortex]], two horizontal contract-AI players, and a niche e-discovery vendor that occasionally appears in mid-market deals. Top concern: [[lexcortex]] is fundraising aggressively (TechCrunch piece three weeks ago) and is likely to underprice us in mid-market once they have capital. Mitigation: Daniel proposed accelerating the [[crestwood]] reference-customer program so we have unimpeachable proof points by their next funding cycle. Sarah agreed.

**Strategic discussion — H1 2026 priorities.** Three boulders: (1) Series A close, (2) [[athena]] architecture decomposition + [[helix]] GA, (3) double the lighthouse-customer count from 2 to 4. Board endorsed; Sarah asked whether the third is achievable given current [[marcus]]/[[alex]] capacity and Daniel committed to bring a hiring/capacity model to February.

**Asks of the board.** Sarah to make two reference-customer intros for the lighthouse-doubling effort. Andreas asked Sarah to flag any portfolio-company architecture leaders he should learn from on the decomposition.

---

## Timeline

- 2025-11-20: Board strategy review
- 2025-11-17: [[crestwood]] renewal conversation kicked off (referenced in GTM)
- 2025-11-12: [[2025-11-12-pricing-model]] decision shipped (referenced in GTM)

## See Also

- [[daniel]] — CEO
- [[andreas]] — CTO; led the architecture concerns
- [[2025-11-12-pricing-model]] — recent decision discussed
- [[athena]] — central to the architecture concern
- [[lexcortex]] — competitive map subject

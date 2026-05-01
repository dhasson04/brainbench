---
name: 2026-03-20 Board strategy review
aliases: [board-2026-03-20]
type: meeting
description: Quarterly strategy review; ARR $1.05M, Crestwood 200-seat closed, microservices-pivot proposed, Series A diligence kickoff scheduled for May.
created: 2026-03-20
last_updated: 2026-03-20
sources:
  - source_type: calendar
    source_id: gcal:board-q1-2026-review
    weight: 1.0
  - source_type: self
    source_id: daniel-recap
    weight: 0.9
---

# 2026-03-20 Board strategy review

## Compiled Truth

Quarterly strategy review. [[daniel]], [[andreas]], Sarah Chen, Marc Hollander. ~95 minutes; the architecture-pivot discussion ran long and Daniel cut the H2-priorities item to next session.

**Operating metrics.** ARR $1.05M end of February, $1.12M mid-March. Crossed the $1M run-rate milestone February 21 — three weeks ahead of the December plan. Burn $268K/month; cash $2.4M; runway 9 months pre-A. Q1 net new ARR will close at ~$590K once [[crestwood]] expansion contract is fully booked. NDR climbed to 168%; gross margin holds at 73%.

**GTM update.** [[crestwood]] 200-seat expansion closed March 12 — [[daniel]] led the close call with [[marcus]]; total Crestwood ACV now $320K (largest single account). [[halberd]] expanded to 80 seats March 5 ($128K ACV). Two of the three midmarket deals from the February pipeline closed (~$240K combined). The 400-seat F500 from the December update went quiet in late February — [[marcus]] is reopening with a different sponsor.

**Product update.** [[andreas]] presented the [[2026-04-05-microservices-pivot]] proposal for board buy-in. The architecture decomposes [[athena]] from a monolith into three per-stage services (extraction, classification, suggestion) with [[helix]] as a sibling service rather than an embedded feature. Estimated 5–6 week migration with parallel-run safety net. Sarah's questions focused on customer-impact risk (Andreas: parallel-run mitigates); Marc's questions focused on whether the timing pulls focus from Series A close (Daniel: no, eng team can absorb both). Board agreed the decision sits with [[daniel]] and [[andreas]]; ADR target April 5. [[lina]]'s classifier at 89% precision; [[helix]] smart-suggest acceptance hit 81% in March.

**People update.** Headcount 15 ([[sofia]] hired data analyst February 18; design-systems eng joined March 2; second CSM started March 16). [[2026-02-20-eng-hiring-bar]] decision shipped on time; Daniel notes that the bar has been applied cleanly to two recent senior interviews (one offer extended, one declined). [[andreas]] flagged that we're now at the "introduce one EM layer" trigger size; Daniel will scope an EM hire for Q3.

**Strategic discussion — Series A.** Pitch meetings completed with all 5 priority targets between February 23 and March 14. Two passed, three are in active diligence. Lead candidate signaled term sheet incoming the week of April 6. Diligence kickoff scheduled for the week of May 4 (data room ready, Marc handled the prep). Daniel: target signing by mid-June, close end of July.

**Strategic discussion — competitive update.** [[lexcortex]] raised $20M Series B reported March 11. They've started underpricing aggressively in midmarket — one of the two passed Series A leads cited [[lexcortex]] as a comparable in their pass rationale. Daniel's read: the moat is the [[crestwood]]/[[halberd]] proof points + [[athena]] architecture quality; [[lexcortex]] will run hot for 12 months, our job is to keep our customer-traction story tight.

**Asks of the board.** One ask deferred from the H2-priorities discussion: review and feedback on the post-Series A 18-month plan, due to Daniel by April 30. Sarah and Marc both took it.

---

## Timeline

- 2026-03-20: Board strategy review
- 2026-03-12: [[crestwood]] 200-seat expansion contract booked (referenced in GTM)
- 2026-03-11: [[lexcortex]] Series B announcement (referenced in competitive)
- 2026-03-05: [[halberd]] 80-seat expansion (referenced in GTM)

## See Also

- [[daniel]] — CEO
- [[andreas]] — CTO; presented architecture pivot
- [[2026-04-05-microservices-pivot]] — pivot ADR queued for April 5
- [[crestwood]] — 200-seat expansion closed
- [[lexcortex]] — competitive update central to strategic discussion
- [[forge-ventures]] — Series A diligence partner

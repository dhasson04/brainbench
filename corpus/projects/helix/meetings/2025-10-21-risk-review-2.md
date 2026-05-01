---
name: 2025-10-21 Helix per-customer calibration design
type: meeting
description: Design session on per-customer calibration; two approaches evaluated (few-shot prompting vs fine-tune on customer-labeled examples).
created: 2025-10-21
last_updated: 2025-10-21
---

# 2025-10-21 [[helix]] per-customer calibration design

## Compiled Truth

[[andreas]] and [[raj]] evaluated two approaches to per-customer confidential-financial calibration:

**Option A — few-shot prompting**: Customer provides 10–20 labeled redaction examples at setup; injected into model context at inference time. Low engineering cost, no training loop. Downside: context-window pressure at scale.

**Option B — fine-tune per customer**: Customer labels a batch of contracts; fine-tuned adapter stored per tenant. Higher precision ceiling but 2–3 week onboarding lead time and infra cost.

Tentative lean: Option A for v1 (shipping velocity), with a migration path to Option B for enterprise-tier customers who demand higher precision. Decision to be formalized once charter is live.

## Timeline

- 2025-10-21: Design session

## See Also

- [[helix]] — project
- [[andreas]] — led design
- [[raj]] — co-design

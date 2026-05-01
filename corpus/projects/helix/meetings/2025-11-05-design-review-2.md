---
name: 2025-11-05 Helix customer requirements session — Crestwood legal
type: meeting
description: Requirements session with Crestwood legal lead; three redaction modes validated; outbound-only scope confirmed (no internal redaction use case).
created: 2025-11-05
last_updated: 2025-11-05
---

# 2025-11-05 [[helix]] customer requirements session — [[crestwood]] legal

## Compiled Truth

[[alex]], [[priya]] (Acme); Karen Osei and one associate (Crestwood legal). Requirements validation session.

Karen confirmed the three-mode scope covers their primary use cases. One clarification: they don't need internal redaction (for board packages or internal audits) — the workflow is specifically outbound-to-third-party. This simplifies the redaction policy model: Acme doesn't need per-recipient rules, only per-document rules.

New requirement: the redacted PDF must include a visible watermark "REDACTED — [DATE] — [CONTRACT ID]" on each page for chain-of-custody logging. Karen: "We need to prove to auditors that we sent the redacted version, not the live one." [[james]] to add watermark support to the WeasyPrint rendering layer.

Crestwood confirmed they'll participate in the beta. Karen offered to review Acme's redaction policy model before GA to ensure it aligns with their legal requirements.

## Timeline

- 2025-11-05: Requirements session

## See Also

- [[helix]] — project
- [[alex]] — customer liaison
- [[priya]] — UX
- [[crestwood]] — customer
- [[james]] — watermark implementation

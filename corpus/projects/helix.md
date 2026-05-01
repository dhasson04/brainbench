---
name: Helix
aliases: [helix, project-helix]
type: project
description: Q2 2026 redaction pipeline; sister service to [[athena]] that auto-redacts PII and confidential clauses for outbound contracts.
created: 2026-02-25
last_updated: 2026-04-28
sources:
  - source_type: self
    source_id: project-charter-v1
    weight: 1.0
---

# Helix

## Compiled Truth

Active Q2 2026 product bet. A sister service to [[athena]] that consumes the same parsed-clause input but produces a redacted output document — auto-removing PII, confidential financial terms, and party-identifying language for contracts that need to be shared with third parties (auditors, counterparties, opposing counsel).

Greenlit February 2026 after the consolidated customer feature-request list compiled by [[alex]] showed redaction as the single most-requested missing capability across [[crestwood]] and [[halberd]]. Tech spec locked April 28 by [[andreas]]; staffing in progress (Lina + one of the new senior backend hires from the Q2 loop). Targeted GA: late Q3 2026.

---

## Timeline

- 2026-04-28: Tech spec locked by [[andreas]]
- 2026-02-25: Greenlit; project chartered
- 2026-02-20: Customer-demand evidence compiled by [[alex]]

## See Also

- [[andreas]] — owner
- [[athena]] — sibling service
- [[alex]] — surfaced the demand

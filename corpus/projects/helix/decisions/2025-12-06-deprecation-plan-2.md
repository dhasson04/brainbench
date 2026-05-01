---
name: "ADR — Helix: manual redaction workflow deprecated at Crestwood GA"
type: decision
description: "Agreed with Crestwood to deprecate their manual redaction workflow at Helix GA; 90-day parallel run required; legal team owns approval."
created: 2025-12-06
last_updated: 2025-12-06
---

# ADR — [[helix]]: manual redaction workflow deprecated at [[crestwood]] GA

## Compiled Truth

**Decision**: [[crestwood]] will deprecate their existing manual redaction workflow (contract-by-contract legal review before outbound sharing) upon Helix GA. A 90-day parallel run (Helix output reviewed alongside manual output) is required before full cutover.

**Context**: Karen Osei raised the deprecation question during the December pipeline review. [[alex]] and [[maya]] negotiated: Acme cannot commit to a specific deprecation date, but Crestwood legal lead will own the sign-off once the parallel-run accuracy is satisfactory.

**Rationale**: Parallel run reduces Crestwood's risk exposure — they're not legally or commercially exposed if Helix misses a clause during the parallel window. Gives Acme real-world data to validate precision metrics against the manual-review ground truth.

**Consequences**: Acme must retain manual-review audit logs for the parallel-run period (90 days minimum) for comparison. [[james]] to add an audit-export endpoint to the Helix API.

## Timeline

- 2025-12-06: Decision
- Parallel run: begins at GA; 90-day minimum

## See Also

- [[helix]] — project
- [[alex]] — negotiated with Crestwood
- [[crestwood]] — customer
- [[james]] — audit endpoint owner

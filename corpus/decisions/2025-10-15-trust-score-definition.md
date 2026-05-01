---
name: "ADR — Trust score: reviewer acceptance rate as the primary quality signal"
type: decision
description: "Defined trust-score as the rolling 30-day reviewer acceptance rate of AI suggestions; human acceptance is the ground truth; model precision is a secondary metric."
created: 2025-10-15
last_updated: 2025-10-15
---

# ADR — [[trust-score]]: reviewer acceptance rate as primary signal

## Compiled Truth

**Decision**: The [[trust-score]] for [[athena]]'s AI review suggestions is defined as the rolling 30-day rate at which reviewers accept (keep without modification) AI-flagged clause suggestions. Formula: `accepted_suggestions / (accepted + rejected + ignored)` over 30 days per customer.

**Context**: [[priya]] and [[raj]] debated three candidate definitions: (1) model precision on a held-out test set, (2) reviewer acceptance rate, (3) weighted combination. [[daniel]] made the call.

**Rationale**: Test-set precision measures what the model does; acceptance rate measures what the reviewer trusts. For a legal-AI product, customer trust is the ultimate metric. A model could be 95% precise but if reviewers ignore its suggestions, it has no value. Acceptance rate is the honest signal.

**Consequences**: Trust score is customer-specific (each customer's reviewers have different standards) and time-varying (it changes as the model improves and reviewers calibrate). Cannot be used as a universal "Athena quality score" — it must always be contextualized per customer.

## Timeline

- 2025-10-15: Decision

## See Also

- [[trust-score]] — concept
- [[daniel]] — decision
- [[priya]] — co-author
- [[raj]] — co-author
- [[athena]] — product

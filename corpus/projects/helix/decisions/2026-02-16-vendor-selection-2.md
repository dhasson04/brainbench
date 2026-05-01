---
name: "ADR — Helix: Halberd as second calibration dataset partner (not LexCortex)"
type: decision
description: "Selected Halberd over LexCortex as the second calibration dataset partner; LexCortex's redaction needs are adversarial (competitive risk); Halberd's are complementary."
created: 2026-02-16
last_updated: 2026-02-16
---

# ADR — [[helix]]: [[halberd]] as second calibration dataset partner

## Compiled Truth

**Decision**: Use [[halberd]] as the second calibration dataset partner for confidential-financial mode (not [[lexcortex]]).

**Context**: Improving confidential-financial precision requires a second customer domain beyond [[crestwood]] legal. Three candidates: Halberd (procurement focus, existing customer), [[lexcortex]] (legal analytics, also an existing customer), and a cold-outreach prospect. [[alex]] surfaced the options; [[daniel]] and [[maya]] decided.

**Rationale**: LexCortex was ruled out — they compete in contract intelligence and sharing labeled financial-clause data with Acme creates an information-sharing risk. If LexCortex ever churns or becomes adversarial, the calibration data contribution is a liability. Halberd's procurement contracts are a genuinely different domain from Crestwood legal and add real calibration diversity without competitive risk.

**Consequences**: Halberd receives early preview access to Helix as compensation for the dataset contribution. Alex to formalize a data-sharing addendum to the Halberd MSA.

## Timeline

- 2026-02-16: Decision

## See Also

- [[helix]] — project
- [[daniel]] — decision maker
- [[maya]] — decision maker
- [[halberd]] — selected partner
- [[lexcortex]] — ruled out
- [[alex]] — surfaced options

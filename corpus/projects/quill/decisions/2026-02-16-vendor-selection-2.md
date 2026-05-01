---
name: "ADR — Quill: training data governance — no customer contracts in training without explicit opt-in"
type: decision
description: "Established that no customer contract data (from Crestwood, Halberd, or any customer) will be used in Quill fine-tuning training data without explicit written opt-in consent."
created: 2026-02-16
last_updated: 2026-02-16
---

# ADR — [[quill]]: training data governance

## Compiled Truth

**Decision**: No customer contract data — whether reviewed through [[athena]], provided for [[helix]] calibration, or shared via any other partnership — will be used as Quill fine-tuning training data without explicit written opt-in consent from the data owner. This is a hard policy, not a default.

**Context**: [[sofia]] raised the governance question in February after reviewing the Quill fine-tuning data plan. The Crestwood data-sharing addendum for Helix permits use "solely for improving Helix calibration" — Quill is a separate product. Using Crestwood's contracts to train Quill's drafting model would violate the existing addendum terms.

**Rationale**: Beyond the legal issue, training Quill on customer contracts without consent creates a confidentiality risk — if the model memorizes specific clause language from Customer A's contracts and generates similar language for Customer B, that's a material breach of trust. Public corpus training (ContractNLI, OpenContracts) is the baseline; customer data only with explicit consent.

**Consequences**: Acme must renegotiate data-sharing agreements to add Quill training scope if customers want to contribute data. [[sofia]] to draft a standard "Model Training Data Consent" addendum.

## Timeline

- 2026-02-16: Decision

## See Also

- [[quill]] — project
- [[sofia]] — raised governance issue
- [[crestwood]] — referenced existing addendum
- [[helix]] — data partnership context

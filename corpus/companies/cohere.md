---
name: Cohere
aliases: [cohere]
type: company
description: Embeddings + base-model vendor for Acme AI; primary relationship for the pre-fine-tune embedding layer in [[athena]].
created: 2025-08-30
last_updated: 2026-04-15
sources:
  - source_type: vendor-contract
    source_id: cohere:msa-2025
    weight: 1.0
---

# Cohere

## Compiled Truth

Primary embeddings vendor; supplies the base embedding model used at the front of the [[athena]] pipeline (clause segmentation, retrieval). Vendor relationship owned by [[sofia]]; technical relationship by [[lina]]. Brought on August 2025 after a 6-week eval against OpenAI and Voyage; selected on enterprise-tier pricing + EU data-residency commitments (Acme has European customers via [[halberd]] referrals).

Acme's monthly Cohere spend is the second-largest line item after AWS. The [[2026-04-05-microservices-pivot]] partly aimed at making the embeddings call swappable per-tenant — Cohere by default, but configurable for enterprises that mandate a different vendor.

---

## Timeline

- 2026-04-05: Architecture pivot enables vendor-swap
- 2025-08-30: MSA signed; production cutover

## See Also

- [[sofia]] — vendor owner
- [[lina]] — technical relationship
- [[athena]] — uses Cohere embeddings

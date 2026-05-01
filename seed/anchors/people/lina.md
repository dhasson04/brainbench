---
name: Lina Sørensen
aliases: [lina, ls]
type: person
description: ML Engineer at Acme AI; owns model fine-tuning, eval harness, and the [[trust-score]] metric pipeline.
created: 2025-08-04
last_updated: 2026-04-22
sources:
  - source_type: hris
    source_id: rippling:emp_0019
    weight: 1.0
---

# Lina Sørensen

## Compiled Truth

ML Engineer, hired August 2025 as the first dedicated model-side engineer. Reports to [[andreas]] (dotted line to [[maya]] for line-level operations). Owns model fine-tuning for the [[athena]] clause classifier, the internal eval harness, and the [[trust-score]] metric definition + production monitoring.

Came from a PhD program in NLP at TU Delft; first industry role. Skeptical of LLM-judge evaluations without human spot-check; this view shaped [[athena]]'s eval methodology. Frequently the swing vote in [[andreas]] vs [[maya]] disputes about whether a model release is "production-ready."

## Open Threads

- Clause classifier v0.5 — fine-tune in progress; targeting May release on the [[trust-score]] dashboard
- [[helix]] eval harness — expanding the human-spot-check stage to redaction tasks
- [[trust-score]] monthly review — owns the metric definition and the threshold tuning

## Network

- **Direct manager:** [[andreas]]; dotted line to [[maya]] for line-level operations
- **Direct reports:** none
- **Close cross-functional:** [[raj]] (model–orchestration interface), [[priya]] (trust-score UX), [[sofia]] ([[cohere]] vendor relationship)

## Assessment

- Authoritative on model evaluation methodology; insists every release passes both LLM-judge and human spot-check.
- Load-bearing as the swing vote in [[andreas]] vs [[maya]] production-readiness disputes — both sides defer to her data.
- Trusted by [[daniel]] for the model-cost numbers underlying [[2025-11-12-pricing-model]].

---

## Timeline

- 2026-04-22: Released v0.4 of the clause classifier; tracked via [[trust-score]]
- 2026-03-01: Added human-spot-check stage to the eval harness
- 2025-11-12: Provided the model-cost breakdown for [[2025-11-12-pricing-model]]
- 2025-08-04: Joined as first ML engineer

## See Also

- [[andreas]] — manager
- [[athena]] — owns the model layer
- [[trust-score]] — author of the metric
- [[cohere]] — vendor relationship for the embeddings used pre-fine-tune

---
name: Provenance chain
aliases: [provenance, provenance-chain]
type: concept
description: The per-fact source-attribution model — each fact in [[compiled-truth]] traces to one or more weighted sources; trust derives from source weight × recency × corroboration.
created: 2025-07-19
last_updated: 2026-04-30
sources:
  - source_type: notion-glossary
    source_id: glossary:provenance
    weight: 1.0
---

# Provenance chain

## Compiled Truth

The per-fact source-attribution model that underpins how Acme reasons about trust in its own brain. Every fact in a [[compiled-truth]] section traces back to one or more sources (frontmatter `sources:` array); each source carries a weight 0.0–1.0; aggregate trust for a fact is a function of source weight × time decay × corroboration count.

In Phase 1 the model is implicit — the validator counts cross-references but doesn't enforce per-fact attribution; sources are file-level, not fact-level. Phase 2 (per the architectural note in `.unison-entity-brain-research.md`) introduces fact-level provenance and the [[trust-score]] computation that depends on it.

Currently the most theoretical concept in the brain — referenced often but rarely operationalized in product. Will become load-bearing when [[helix]] needs to surface "this redaction is suggested because policy X says so, source weight 0.95, last reviewed 2026-03-15."

---

## Timeline

- 2025-07-19: Term coined in [[andreas]]'s architecture doc

## See Also

- [[compiled-truth]] — source-tracking partner
- [[trust-score]] — derives from this

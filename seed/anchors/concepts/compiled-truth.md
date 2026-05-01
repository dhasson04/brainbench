---
name: Compiled Truth
aliases: [compiled-truth, ct]
type: concept
description: The above-the-line synthesis section of every brain entity — the always-current canonical view, derived from but separate from the underlying Timeline.
created: 2025-05-08
last_updated: 2026-04-30
sources:
  - source_type: notion-glossary
    source_id: glossary:compiled-truth
    weight: 1.0
---

# Compiled Truth

## Compiled Truth

The above-the-line section of every entity file in the Acme brain. Contains the always-current synthesized view of what we know about the entity, regardless of when individual facts were learned. Pairs with the Timeline section below the line, which is append-only evidence — every Compiled Truth claim should be derivable from Timeline entries.

Currently authored by hand. Phase 2 will introduce a "compiler" that derives Compiled Truth from Timeline automatically with [[provenance-chain]] tracking.

The two-layer pattern is universal across the brain — every `people/`, `companies/`, `projects/`, `decisions/`, and similar file uses it. The validator (`src/cortex/validator.ts`) doesn't currently enforce the two-layer structure; that's a Phase 2 concern when we have the compiler.

---

## Timeline

- 2026-04-30: Two-layer pattern formalized in the seed brain README
- 2025-05-08: Term coined; pattern documented

## See Also

- [[provenance-chain]] — the source-tracking partner
- [[andreas]] — pattern advocate

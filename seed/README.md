# Seed Brain

A fictional company brain modeling **Acme AI**, a B2B legal-tech startup that builds an LLM-powered contract review and clause-suggestion platform. Used as the corpus for the MarkdownBrainQA benchmark (sub-plan #5) and as a reference example for how a Unison-managed brain is structured.

> **Acme AI is fictional.** Daniel Hasson and Andreas appear as real-named co-founders for grounding (per the research recommendation in `.unison-seed-brain-research.md`), but the company they operate, all customers/investors/competitors named, and every fact about the business are synthetic.

## Layout

```
seed/
├── AGENTS.md       # universal entry point — read first when an agent boots
├── RESOLVER.md     # numbered MECE filing decision tree + disambiguation rules
├── templates/      # entity templates (person-internal.md, person-external.md, …)
├── anchors/        # ~30 hand-authored anchor entities — the seed for generation
│   ├── people/
│   ├── companies/
│   ├── projects/
│   ├── decisions/
│   └── concepts/
├── prompts/        # per-entity-type generation prompts (added in Phase D)
└── brain/          # the full ~800-file corpus (generated in Phase F)
    ├── style/          # voice / style guides (not entities; validator skips this dir)
    ├── people/         # 50–80 files
    ├── companies/      # 40–60 files
    ├── projects/       # 175–340 files
    ├── decisions/      # 30–60 files
    ├── meetings/       # 350–650 files
    ├── concepts/       # 30–60 files
    ├── processes/      # 15–30 files (mostly handbook-mined)
    ├── policies/       # 10–20 files (mostly handbook-mined)
    ├── metrics/        # 110–165 files (definitions + monthly snapshots)
    ├── inbox/          # 20–40 files
    └── archive/        # 30–50 files
```

## Per-file shape

Every file uses YAML frontmatter (parsed by `src/cortex/entity.ts`) + a two-layer body:

```markdown
---
name: Daniel Hasson
aliases: [DH, daniel]
type: person
description: Co-founder and CEO of Acme AI.
created: 2025-01-15
last_updated: 2026-04-30
sources:
  - source_type: hris
    source_id: rippling:emp_0001
    weight: 1.0
---

# Daniel Hasson

## Compiled Truth
[Always-current synthesis of what we know about this entity.]

---

## Timeline
- 2026-04-30: [evidence event]
- 2026-04-15: [evidence event]

## See Also
- [[andreas]]
- [[athena]]
```

Cross-references use wiki-style `[[entity-slug]]` and are validated by `src/cortex/validator.ts`. Broken refs > 5% of total fail the pre-commit gate.

## Regeneration

The `brain/` corpus is generated from `anchors/` + `prompts/`:

1. `bun run scripts/generate-brain.ts` — expands anchors into derived entities (~$15–20 in API spend, ~30–60 min)
2. `bun run scripts/mine-gitlab-handbook.ts` — pulls 50–100 process/policy pages from the GitLab handbook (CC-BY-SA)
3. `bun run scripts/stats-brain.ts seed/brain` — gate: file count ≥ 500, tokens ≥ 200K, broken-refs ≤ 5%, schema clean

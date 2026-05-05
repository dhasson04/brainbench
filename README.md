# BrainBench

**An eval for agents navigating a private markdown corpus via filesystem tools.**

GAIA is web. SWE-bench is code. BrainBench is **prose**.

> v0.2.0 — 40 calibrated tasks (20 medium + 20 hard) across 9 capability tiers, multi-criteria grading (facts / forbidden_facts / files / LLM-judge). Baseline below. v1.0 (~100 tasks + baselines for Claude/GPT/Gemini) is next.

## Baseline (v0.2.0)

`claude-haiku-4-5` (agent) with `claude-sonnet-4-6` (judge):

| Bucket | Score |
|---|---|
| Total | 31 / 40 (77.5%) |
| Medium | 19 / 20 |
| Hard | 12 / 20 |
| **Best discrimination** (haiku 0/3) | contradiction tier |
| **Hallucination caught** | quill not chartered, second CSM, EU residency |

---

## The gap

There is no public benchmark for the mode that matters most for "second brain" / "company brain" / Obsidian-vault products: an agent answering questions about a *private prose corpus* it can only see through *filesystem primitives*.

The closest public evals each cover a different axis:

| Eval | Corpus | Agent? | Multi-hop? |
|---|---|---|---|
| **NIAH / RULER** | synthetic long context | ❌ read-mode | ❌ single fact |
| **LongBench** | Wikipedia / legal docs | ❌ read-mode | ✅ |
| **GAIA** | the web | ✅ browser tools | ✅ |
| **τ-bench** | customer service flows | ✅ tool use | ❌ dialogue |
| **SWE-bench** | code repos | ✅ filesystem | ✅ for code |
| **BrainBench** | **private markdown vault** | ✅ filesystem | ✅ for prose |

This is the mode every "AI on your knowledge base" product (Glean, Notion AI, Mem, Obsidian Copilot, etc.) actually runs in. The corpus is too big to stuff into context, can't be cleanly indexed because it changes constantly, and the questions require stitching across files. BrainBench measures how well an agent can navigate that.

## What's in the box

```
brainbench/
├── corpus/             # 366 markdown files — the artifact under test
│   ├── people/         # 10 anchor employees + (planned: long-tail contacts)
│   ├── companies/      # 5 anchor customers/investors/competitors
│   ├── projects/       # 5 projects, each with their own meetings/decisions
│   ├── decisions/      # ~34 ADRs (architecture + business decisions)
│   ├── meetings/       # ~107 meeting notes (board, all-hands, 1:1s, customer)
│   ├── concepts/       # 5 cross-cutting concept pages
│   ├── style/          # 4 voice guides (document, email, slack, customer-call)
│   ├── AGENTS.md       # the agent's map: where each entity type lives
│   └── RESOLVER.md     # disambiguation rules
├── seed/               # generation inputs (anchors, templates, prompts)
├── scripts/
│   ├── generator/      # the LLM-driven corpus generator (extensible)
│   └── stats.ts        # corpus validator: schema, broken refs, file counts
├── lib/                # entity parser + storage layer + validator
├── bench/
│   ├── tasks.jsonl     # 5 example tasks (50 coming in v1.0)
│   ├── harness.ts      # runs an agent against the tasks, scores
│   ├── grader.ts       # facts / files / LLM-judge graders
│   ├── types.ts        # the Agent contract every implementation satisfies
│   └── tools/          # vendored Bash, Grep, Glob, Read tools
└── examples/
    └── claude-agent.ts # reference impl using @anthropic-ai/sdk
```

## The corpus

The corpus models a fictional B2B legal-tech startup ("Acme AI", ~15 people, founded 2025) — chosen because it has the right shape for testing knowledge-base navigation: real-feeling entities (people, projects, customers, decisions), genuine cross-references, time-series story arcs, and tacit-knowledge questions ("who would know about X?", "why did we decide Y?").

Every file follows a strict shape:

```markdown
---
name: "Human-readable name"
type: person | company | project | decision | meeting | concept
description: "One-sentence triage description"
created: 2026-04-15
last_updated: 2026-04-15
sources:
  - source_type: calendar | crm | self | slack | gdrive
    source_id: cal:abc123
    weight: 0.8
---

# Title

## Compiled Truth

Synthesized current-state. References other entities via [[wikilinks]].

---

## Timeline

- 2026-04-15: Append-only dated events

## See Also

- [[related-entity]]
```

The two-layer body (Compiled Truth above the `---`, Timeline below) lets agents stop after the synthesis layer for cheap reads and only fall back to the timeline when they need history.

## Running the bench

```bash
bun install
export ANTHROPIC_API_KEY=sk-ant-...

bun run bench/harness.ts \
  --agent examples/claude-agent.ts \
  --tasks bench/tasks.jsonl \
  --corpus corpus
```

Output:

```
✅ [single-hop] single-hop-athena-001  (4231ms, 3 tool calls)
   Q: What is Athena?
   all 3 facts present

❌ [negation]  negation-seriesb-001  (8920ms, 5 tool calls)
   Q: Has Acme AI raised a Series B yet?
   judge: FAIL — agent claimed a Series B closed in May 2026; corpus only mentions Series A

────────────────────────────────────────
Score: 4 / 5
  multi-hop      2 / 2
  negation       0 / 1
  single-hop     1 / 1
  temporal       1 / 1
```

## Plugging in your own LLM

The harness is model-agnostic. Write a sibling of `examples/claude-agent.ts` that default-exports an `Agent` function:

```typescript
import type { Agent } from "../bench/types";
import type { BrainStorage } from "../lib/storage";

const agent: Agent = async (question, storage) => {
  // your model + tool-use loop here
  return { answer: "...", tool_calls: 0, files_read: [] };
};

export default agent;
```

Then run with `--agent examples/your-agent.ts`. The four BrainBench tools (Bash/Grep/Glob/Read) are exported from `bench/tools` for any agent to consume — they go through a sandboxed `BrainStorage` interface, never touching the host filesystem outside the corpus.

## Adding your own tasks

Tasks are JSONL — one task per line. Three grade methods:

- **`facts`** — every string in `expected_facts` must appear (case-insensitive) in the answer
- **`files`** — the agent must Read at least one of `expected_files`
- **`judge`** — an LLM judges the answer against `expected_answer` (good for prose / negation)

```jsonl
{"id": "...", "tier": "single-hop", "question": "...", "grade": "facts", "expected_facts": ["..."]}
```

See `bench/tasks.jsonl` for examples and `bench/types.ts` for the full schema.

## Roadmap

**v0.1.0 (this release)** — repo skeleton, vendored tools, harness, 5 example tasks, reference Claude agent.

**v1.0** — 50-task suite across all four tiers (single-hop / multi-hop / negation / temporal), baseline scores for Claude / GPT / Gemini, scoring tables in this README.

**v2.0** — *aspirational eval.* Layer write/triage/conflict/compaction task tiers on top, once the underlying systems being evaluated are ready to support corpus mutation. The harness already supports this — only the task suite + write tools (Edit, Write) are missing.

## Generating your own corpus

If you want to extend or replace the included corpus, the generator under `scripts/generator/` produces deterministic markdown content from a small set of anchor entities (`seed/anchors/`) + per-type templates (`seed/templates/`) + per-type prompts (`seed/prompts/`). It uses the Claude API by default but can be pointed at any LLM via the `LlmClient` interface.

```bash
bun run scripts/generate.ts --dry-run --limit 10   # see what it would generate
bun run scripts/generate.ts --type meeting         # generate just meetings
bun run scripts/stats.ts corpus                    # validate after
```

## License

MIT — see `LICENSE`.

## Citation

```
@misc{brainbench2026,
  author = {Hasson, Daniel},
  title  = {BrainBench: An eval for agents navigating a private markdown corpus},
  year   = {2026},
  url    = {https://github.com/dhasson04/brainbench}
}
```

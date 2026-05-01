# AGENTS.md — orient yourself

You are an agent operating over a **company brain** for Acme AI, a fictional B2B legal-tech startup. The brain is a directory of markdown files. You read it with `Bash` / `Grep` / `Glob` / `Read` — the same surface you'd use over a codebase. Treat this directory as you'd treat an unfamiliar repo.

This file is the universal entry point. Read it first. Then read `RESOLVER.md` if you need to file or locate something specific. Then start querying.

## What lives where

| Directory | What goes here |
|---|---|
| `people/` | One file per person (employees, advisors, candidates, key external contacts) |
| `companies/` | Customers, prospects, investors, competitors, vendors |
| `projects/` | Active and completed work — overview + status snapshots + project-scoped decisions |
| `decisions/` | Org-wide ADR-style decisions with `YYYY-MM-DD-slug.md` naming |
| `meetings/` | Meeting notes, dated, filed under the meeting type folder |
| `concepts/` | Internal jargon, product concepts, recurring topics referenced across files |
| `processes/` | Sequences of steps the org runs ("how an RFI is handled") |
| `policies/` | Rules the org follows ("recording-policy") |
| `metrics/` | Metric definitions + monthly snapshots |
| `inbox/` | Unsorted residue not yet categorized — refile when relevance becomes clear |
| `archive/` | Pages that are no longer current but kept for audit trail |
| `style/` | **Read-only.** How Acme AI writes (doc / email / slack / customer-call voice) |

If you're unsure where something belongs, read `RESOLVER.md` — numbered MECE decision tree.

## Per-file shape

Every entity file has YAML frontmatter (`name`, `type`, `description`, `created`, `last_updated`, optional `aliases`, `sources`) followed by a two-layer body:

```markdown
## Compiled Truth
[Always-current synthesis of what we know. Rewritten as evidence accrues.]

---

## Timeline
- 2026-04-30: [dated event, append-only]
- 2026-04-15: [dated event]

## See Also
- [[other-entity-slug]]
```

When you read an entity, the **Compiled Truth** is the authoritative model — trust it. The **Timeline** is the audit trail — use it to verify a claim or reconstruct how something evolved.

## Cross-references

Cross-references are wiki-style: `[[entity-slug]]` where `entity-slug` is the basename of the target file (without `.md`).

To follow a reference:

1. `Glob '**/*-slug.md'` or `Glob '**/slug.md'` — locate the file (the slug is unique across the brain)
2. `Read` the resolved path

Wikilinks were chosen over `[Title](path)` markdown links because they're path-stable across file moves and easier for the LLM author to emit consistently. Tradeoff: they don't render natively in GitHub. Documented in `RESOLVER.md`.

## Style vs facts

`style/` is a separate read-only zone. It contains *how* Acme AI writes — voice, tone, document structure conventions. Everything outside `style/` is *what is true* — facts, claims, observations, decisions.

If a question asks for a draft (email, doc, customer reply) → consult `style/<surface>.md` plus the relevant facts.
If a question asks for a fact (who, when, why, how) → never read `style/`.

## Navigation patterns that work

Most questions fall into one of these shapes. Use the matching pattern:

- **"Who is X?"** — `Glob '**/X.md'` → `Read`
- **"What's the status of project Y?"** — `Glob 'projects/Y/*.md'` → `Read` the most recent status snapshot
- **"When did we decide Z?"** — `Grep 'Z' decisions/` then `Read` the matching decision file
- **"Multi-hop (e.g., who decided X, and what does that person currently work on)"** — chain: `Grep` → `Read` decision → extract owner slug → `Glob` person → `Read` → extract project slugs → `Glob` projects → `Read`
- **"Temporal (e.g., what changed about X in the last month)"** — `Grep` for X across `meetings/` and `decisions/` filtered by date prefix `2026-04-*`

When you don't know which directory to look in, `Glob '**/X.md'` first; `Grep` only if Glob misses (slug isn't always the obvious word).

## What you cannot do (in this version)

- You cannot edit or create files. This is a read-only surface for now.
- You cannot make API calls or run arbitrary commands — `Bash` is restricted to a safe allow-list (`ls`, `cat`, `head`, `tail`, `wc`, `find`, `grep`).
- You cannot follow links to external URLs. `[[wikilinks]]` are the only navigation primitive.

## When stuck

- `Glob '**/*.md' | head -50` to see what kind of files exist
- `Read AGENTS.md` to re-orient (this file)
- `Read RESOLVER.md` for filing/locating decisions

If after 5 tool calls you don't have an answer, take stock — you may be querying the wrong shape of file, or the question may not be answerable from this brain.

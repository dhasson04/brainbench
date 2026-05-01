# RESOLVER.md — where does this go, and why

Read `AGENTS.md` first for orientation. This file is the **numbered decision tree** for filing and locating entities. Walk it top-to-bottom; the first matching rule wins.

## Filing tree

When you need to decide where a new entity belongs, walk this tree in order. The first match is the answer — do not keep searching for a better fit.

1. **Is it a person** (employee, advisor, candidate, key external contact named individually)?
   → `people/<first-last>.md` — slug is `firstname-lastname`, lowercase, hyphens.

2. **Is it an organization** (customer, prospect, investor, competitor, vendor)?
   → `companies/<slug>.md` — slug is the company's common name, lowercase, hyphens.

3. **Is it a dated event** (meeting, call, all-hands, customer-call, board-meeting)?
   → `meetings/<YYYY-MM-DD>-<short-slug>.md` — slug describes the meeting, not the date.

4. **Is it a versioned, org-wide commitment** ("we decided X, here's why, here's what changes")?
   → `decisions/<YYYY-MM-DD>-<slug>.md` — slug describes what was decided.

5. **Is it a tracked stream of work** (initiative, product launch, deprecation, migration)?
   → `projects/<slug>/_index.md` for the overview; per-project status snapshots and project-scoped decisions go inside that subfolder.

6. **Is it a sequence of repeatable steps the org runs** ("how an RFI is handled", "how we onboard a new engineer")?
   → `processes/<slug>.md`

7. **Is it a rule the org follows** ("recording-policy", "approval-thresholds")?
   → `policies/<slug>.md`

8. **Is it a quantitative measure with a definition** ("ARR", "review-throughput")?
   → `metrics/<slug>.md` for the definition; monthly snapshots go in `metrics/<slug>/<YYYY-MM>.md`.

9. **Is it a recurring concept, term, or shared abstraction** (internal jargon, product idea referenced across files)?
   → `concepts/<slug>.md`

10. **None of the above, but it's a real fact you want recorded**?
    → `inbox/<YYYY-MM-DD>-<slug>.md`. Refile when its category becomes clear.

11. **Is it about how Acme AI writes** (tone, voice, doc structure)?
    → `style/<surface>.md`. **Read-only zone** — write only via PR review, never via agent.

12. **Is it a once-current entity that no longer reflects truth** (sunset project, departed employee whose context is needed for history, deprecated process)?
    → Move existing file to `archive/<original-path>.md`, leaving a stub with `status: archived` in the original location only if cross-references would otherwise break.

## Disambiguation rules — the hard cases

These are the pairs people get wrong most often. Apply the rule to break the tie.

### concept vs. process

A **concept** is a noun you can teach someone — a thing they need to *understand*. A **process** is a verb sequence the org *runs*.

> "RFI flow" → process (it has steps, it executes, it has triggers)
> "Compiled Truth" → concept (it's a primitive in the model; you understand it, you don't run it)

If both fit, ask: would changing this require updating *who does what when*? If yes → process. If it's just a redefinition → concept.

### decision vs. meeting

A **meeting** is a dated event — a time, a room, a list of attendees, what was discussed. A **decision** is a versioned commitment — a statement of "we will do X, because Y, until Z" that survives the meeting where it was made.

> "Q3 planning meeting on 2026-04-22" → meeting (it happened, here's what was discussed)
> "Adopt biweekly deploy cadence" → decision (it's a rule we're now operating under)

A meeting *can produce* decisions; both files exist, and the decision file should `[[link]]` back to the meeting it came from.

### process vs. policy

A **process** describes *how* the org does something. A **policy** describes a *rule* the org follows.

> "How we run a customer-discovery call" → process (sequence of steps)
> "All customer calls must be recorded with consent" → policy (a constraint on behavior)

A process can implement a policy. They're separate files; the process should `[[link]]` to the policies it operationalizes.

### project vs. decision

A **project** is a stream of work over time. A **decision** is a point-in-time commitment.

> "Project Athena" → project (multi-month, has status snapshots, has owners)
> "Adopt the monolith pivot for Athena" → decision (single moment, single rationale)

Project-scoped decisions go inside `projects/<project>/decisions/`, not the top-level `decisions/`. Org-wide decisions (pricing, hiring bar) go top-level.

### inbox vs. forced categorization

Resist forcing an entity into a category just to avoid `inbox/`. If you don't know what it is, file it in `inbox/` with a date prefix. Inbox is for triage, not failure. Refile in the next cleanup pass.

## Cross-reference convention

Cross-references use **wiki-style** `[[entity-slug]]` (slug is the basename without `.md`).

Why wikilinks and not markdown links `[Title](path/slug.md)`:

- **Path-stable across moves.** When `companies/cohere.md` becomes `companies/vendors/cohere.md`, every `[[cohere]]` survives. Markdown links would all break.
- **Easier for the LLM author.** Generating a slug correctly is near-zero failure rate. Generating a correct relative path with the right depth is a real failure mode.
- **Slug is the identity.** Filename-as-identity is the rule (no separate `slug:` field). Wikilinks make this explicit.
- **Single-pattern grep.** `grep '\[\[alice\]\]' .` finds every link to alice in one query.

Tradeoff: wikilinks don't render natively in GitHub or standard markdown viewers. We accept this for v1 because the brain is agent-consumed, not human-browsed. When a renderer ships in Phase 2, a one-pass codemod converts every `[[slug]]` to `[Title](resolved/path/slug.md)` using the validator's slug→path table.

## Tiebreaker rules

When two filing rules genuinely both apply:

- **Specificity wins.** `decisions/` is more specific than `meetings/`; pick `decisions/`.
- **Lifespan wins.** Choose the directory that matches how long the entity will remain authoritative. Project-scoped over org-scoped if it's a project artifact.
- **When still tied, pick the directory listed earliest in the filing tree above.** Determinism over judgment. Re-litigate via PR if it turns out wrong.

## Slug rules

- Lowercase, hyphens only. No underscores, no camelCase, no spaces.
- Stable. Renames break wikilinks; only rename when the entity itself changed (person changed name, project rebranded).
- `[a-z0-9][a-z0-9_-]*` — must start with an alphanumeric. The validator regex matches this.
- People: `<first-last>` (e.g., `daniel`, `andreas-muller`). Single-name slugs allowed when unambiguous.
- Companies / projects / concepts: common name (e.g., `cohere`, `athena`, `compiled-truth`).
- Decisions / meetings: `YYYY-MM-DD-<slug>` for filename; **slug for cross-reference** is the date-prefixed full basename (e.g., `[[2026-04-05-microservices-pivot]]`).

## When the resolver is wrong

If you discover a case the resolver doesn't cover or covers incorrectly, file the entity into `inbox/` and add a note in the file's body:

```markdown
> RESOLVER.md gap: this entity didn't fit any rule. Suggested addition: <one sentence>.
```

Then move on. Resolver updates happen in PR review, not at write time.

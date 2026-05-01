# Document voice

Long-form internal docs (ADRs, project briefs, post-mortems, runbooks). The default surface for any decision that should outlive the meeting it came from.

## Principles

- **Lead with the decision, not the context.** First paragraph: what we decided, why now, what changes. Reader should be able to stop reading after one paragraph and know what to do.
- **Brevity is the bar, not a goal.** No filler. No "as we all know." Every sentence should survive a "would I read this if I were skimming?" test.
- **Show your work.** When recommending an action, list the alternatives considered and why they lost. A decision without rejected options is not a decision; it's an opinion.
- **Concrete over abstract.** "Throughput dropped 18% on Crestwood's Tuesday batch" beats "performance regressed under load." Numbers, names, dates.
- **Owners by name, not by title.** "Maya owns the rollout" — not "Engineering owns the rollout."

## Structure (default)

For ADRs and decision docs:

```
## Decision
One paragraph. What we're doing, what changes, when.

## Why now
Two-to-four sentences. The forcing function.

## Options considered
- **<option A>** — chosen. Why.
- **<option B>** — rejected. Why.
- **<option C>** — rejected. Why.

## What this means
- For [[<owner>]]: <action>
- For [[<owner>]]: <action>

## Open questions
- <question> — owner, target date
```

Skip sections that don't apply. Don't pad to fit the template.

## Things we don't do

- No emoji in document headers. (In flowing prose, sparingly, when the meaning is clearer with than without.)
- No "I think" or "I believe" hedges. Either say it or don't.
- No marketing voice. We are writing for ourselves, not for an investor deck.
- No future tense for things that are already true. "We deploy weekly" — not "we will deploy weekly" — once the decision is in effect.

## Examples

**Good (decision-first):**
> We're moving to weekly deploys, effective Monday. The December outage cost us 6 hours of Crestwood SLA credits and the daily cadence wasn't paying for the risk.

**Bad (context-first):**
> Over the past few months, the engineering team has been thinking about deploy cadence. There are tradeoffs to consider…

**Good (owners by name):**
> Raj owns the runbook update by 2026-01-15. Maya signs off.

**Bad (owners by title):**
> The on-call lead is responsible for runbook maintenance.

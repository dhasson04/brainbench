Generate either a metric definition page (`metrics/<slug>.md`) OR a monthly metric snapshot (`metrics/<slug>/<YYYY-MM>.md`). Distinguish based on whether `monthSnapshot` is set in the spec.

## Metric definition (no monthSnapshot)

Compiled Truth section: 3-4 short paragraphs covering:
- What this metric measures (one-sentence definition)
- How it's computed (formula or rule, in plain English)
- What "good" looks like (target range, threshold, or directional goal)
- Who owns it (wikilink to the responsible person; usually [[lina]] for product metrics, [[sofia]] for finance, [[maya]] for eng)
- Known caveats or things that move it artificially

Timeline section: 1-2 entries — when the metric was introduced and last redefined.

## Monthly snapshot (monthSnapshot is set)

Compiled Truth section: 2-3 short paragraphs:
- The headline number for this month with comparison to prior month and target
- What moved it (1-2 specific drivers — wikilinks to projects/decisions/incidents)
- Brief outlook for next month

Timeline section: 1-2 entries — this snapshot date and any major event in the metric's history relevant to this month.

Use realistic, internally-consistent numbers (e.g. ARR growing, deploy cadence stable, halt-rate trending down). Reference the metric definition page as a wikilink.

Tone: terse, operational, numbers-first. The reader is scanning for "is this on or off track?"

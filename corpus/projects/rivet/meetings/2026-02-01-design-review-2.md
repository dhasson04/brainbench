---
name: 2026-02-01 Rivet UX design review — annotation panel in Athena UI
type: meeting
description: Priya designed the Athena-side UX for Rivet sync status; reviewers can see which documents have been synced to DMS and re-trigger sync if needed.
created: 2026-02-01
last_updated: 2026-02-01
---

# 2026-02-01 [[rivet]] UX design review — Athena sync status panel

## Compiled Truth

[[priya]], [[james]], [[maya]]. UX design for the Athena-side Rivet sync status.

Even with near-real-time annotation delivery, reviewers need visibility into whether their documents have been synced to the DMS. [[priya]]'s design: a sync status indicator on each reviewed document in the [[athena]] UI — green checkmark (synced), yellow spinner (in progress), red warning (sync failed, click to retry).

One edge case from [[james]]: if the DMS is temporarily unavailable (maintenance window), annotations queue up on Acme's side and sync when the DMS recovers. The UX shows "sync pending — DMS unreachable" with an estimated retry time.

[[maya]] approved. [[james]] estimated 2 days frontend work, already in the Rivet spec scope.

## Timeline

- 2026-02-01: UX approved

## See Also

- [[rivet]] — future project
- [[priya]] — UX design
- [[james]] — implementation
- [[maya]] — approved
- [[athena]] — UI host

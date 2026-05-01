---
name: 2025-12-06 Athena deprecation plan — v0.1 classifier path
type: decision
description: Formally deprecate the v0.1 classifier code-path on Dec 22 with v0.4 ship; remove v0.1 references entirely by end of January.
created: 2025-12-06
last_updated: 2025-12-06
---

# 2025-12-06 [[athena]] deprecation plan — v0.1 classifier path

## Decision

Formally deprecate the v0.1 classifier code-path on December 22 (when v0.4 ships). Remove all v0.1-specific configuration, metric labels, and code references by end of January 2026.

## Why now

v0.1 has been a no-op fallback path since v0.2 shipped (September). The path is unused but its existence in the code complicates the decomposition plan — every refactor has to consider three classifier versions.

## Options considered

- **Deprecate Dec 22; remove by end of Jan** — chosen.
- **Remove immediately** — rejected. Better to bundle with the v0.4 ship for clean rollback story.
- **Keep indefinitely** — rejected. Decomposition complexity tax outweighs any rollback safety value.

## What this means

- For [[lina]]: include deprecation announcement in v0.4 release notes.
- For [[andreas]]: code-removal task scoped into Jan-week-3 sprint.
- For [[james]]: front-end no longer renders the v0.1 fallback indicator post-Jan 31.

## Timeline

- 2025-12-06: Decision
- 2025-12-22: Deprecation effective
- 2026-01-31: Code removal complete

## See Also

- [[athena]] — project
- [[lina]] — model
- [[andreas]] — owner

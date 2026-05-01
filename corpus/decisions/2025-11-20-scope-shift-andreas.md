---
name: 2025-11-20 Andreas scope-shift
aliases: [adr-scope-andreas-2025-11-20]
type: decision
description: Andreas formalizes the athena decomposition as a Q1 line of work and reduces IC contribution to make room for execution leadership.
created: 2025-11-20
last_updated: 2025-11-20
---

# 2025-11-20 Andreas scope-shift

## Decision

[[andreas]] formalizes [[athena]] decomposition as a dedicated Q1 line of work (target ADR by end of Q1) and reduces IC contribution by ~50% to make room for the execution leadership. The two senior backend hires absorb the IC capacity gap.

## Why now

Architecture-load concerns are now customer-visible-adjacent (orchestration node 95%+ on Tuesday batches). Decomposition is the answer; it can't compete with founder IC time.

## Options considered

- **Andreas reduces IC, leads decomposition** — chosen.
- **Andreas continues IC, hires architect** — rejected. Wrong-shape hire for current size; can't onboard fast enough.
- **Defer decomposition** — rejected. Vertical-scaling buy is a bridge, not a fix.

## What this means

- For [[andreas]]: blocks Q1 calendar around decomposition; pair-codes with [[maya]] but doesn't own day-to-day commits.
- For [[maya]]: receives platform ownership of decomposition execution.
- For new senior backend hires: scoped onto IC slots Andreas vacates.

## Timeline

- 2025-11-20: Decision shipped at the board strategy review

## See Also

- [[andreas]] — subject
- [[maya]] — execution lead
- [[athena]] — decomposition target

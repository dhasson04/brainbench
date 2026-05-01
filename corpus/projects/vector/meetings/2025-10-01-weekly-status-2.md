---
name: 2025-10-01 Vector transition complete — Lina and Raj on Athena
type: meeting
description: Lina and Raj transitioned to Athena full-time; Vector codebase archived with a deprecation note; no outstanding Vector work items.
created: 2025-10-01
last_updated: 2025-10-01
---

# 2025-10-01 [[vector]] transition complete

## Compiled Truth

[[lina]] and [[raj]] are now full-time on [[athena]] as of today. The Vector codebase has been archived in the monorepo under `packages/legacy/vector/` with a deprecation notice in the README pointing to Athena.

No production traffic was on Vector; the transition required no customer-facing changes. The infrastructure (GPU embedding endpoint, vector DB cluster) will run in a low-cost standby mode until the December sunset, then deprovisioned.

[[raj]] has the post-mortem outline drafted; will write the full document in November for December publication.

## Timeline

- 2025-10-01: Transition complete
- 2025-11: Post-mortem drafting
- 2025-12-15: Sunset + post-mortem

## See Also

- [[vector]] — project
- [[lina]] — transitioned
- [[raj]] — transitioned; post-mortem owner
- [[athena]] — destination

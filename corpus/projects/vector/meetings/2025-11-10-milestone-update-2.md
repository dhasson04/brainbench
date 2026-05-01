---
name: 2025-11-10 Vector post-mortem draft complete
type: meeting
description: Raj circulated the post-mortem draft; Andreas and Lina reviewed; one major addition requested on the fast-failure protocol recommendation.
created: 2025-11-10
last_updated: 2025-11-10
---

# 2025-11-10 [[vector]] post-mortem draft complete

## Compiled Truth

[[raj]] circulated the post-mortem draft. [[andreas]] and [[lina]] reviewed. Overall assessment: well-written, honest, and practically useful.

[[andreas]]'s major addition request: the "what we'd do differently" section should include a concrete protocol for testing architectural assumptions faster. His recommendation: a "2-week assumption test" format — before committing to an architecture, define the top 3 assumptions, design the cheapest test that would invalidate each, run the tests, only then start building.

Vector's failure mode: the team built for 10 weeks before the precision ceiling became undeniable. With a structured assumption test, the embedding-retrieval ceiling could have been identified in 2 weeks on a smaller dataset.

[[raj]] to add the section. Final draft by November 20 for December publication.

## Timeline

- 2025-11-10: Draft reviewed
- 2025-11-20: Final draft

## See Also

- [[vector]] — project
- [[raj]] — author
- [[andreas]] — reviewer
- [[lina]] — reviewer

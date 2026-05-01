---
name: 2025-09-21 Vector sunset decision
type: meeting
description: Sunset decision made; Vector to be wound down by December 2025; Lina and Raj transition to Athena full-time; post-mortem planned for December.
created: 2025-09-21
last_updated: 2025-09-21
---

# 2025-09-21 [[vector]] sunset decision

## Compiled Truth

[[daniel]], [[andreas]], [[raj]], [[lina]]. Sunset decision meeting.

Decision: Vector is formally sunset effective December 15, 2025. [[lina]] and [[raj]] transition to [[athena]] full-time, effective October 1. No customer is currently using Vector in production (Crestwood pilot is on Athena); no migration work required.

[[daniel]]'s framing: "This is a good shutdown. We learned something real — embeddings aren't the right abstraction for legal review, structured extraction is. That lesson is now built into Athena and will inform everything we build on this stack."

[[raj]] to write a post-mortem in December capturing the architectural lesson in detail. The post-mortem is expected to be a referenceable document for future product decisions.

## Timeline

- 2025-09-21: Sunset decision
- 2025-10-01: Lina and Raj transition to Athena
- 2025-12-15: Formal sunset
- 2025-12-15: Post-mortem published

## See Also

- [[vector]] — project
- [[daniel]] — decision
- [[andreas]] — decision
- [[lina]] — transitioning to Athena
- [[raj]] — post-mortem owner
- [[athena]] — continuation

---
name: "ADR — Vector: 2-week assumption test protocol adopted company-wide"
type: decision
description: "The 2-week assumption test protocol from the Vector post-mortem adopted into the project proposal template; all new engineering projects must list top 3 assumptions and cheapest invalidation tests."
created: 2025-12-30
last_updated: 2025-12-30
---

# ADR — [[vector]]: 2-week assumption test protocol adopted

## Compiled Truth

**Decision**: The "2-week assumption test" protocol from [[raj]]'s Vector post-mortem is formally adopted into Acme's project proposal template. All new engineering projects must list: (1) top 3 architectural assumptions, (2) cheapest test to invalidate each assumption, (3) timeline for running the tests before committing to full development.

**Context**: [[andreas]] requested the protocol addition to the post-mortem. [[maya]] incorporated it into the project proposal template in December. The first application was the [[quill]] POC in January 2026.

**Rationale**: Vector ran 10 weeks before the embedding-ceiling was undeniable. The same ceiling could have been identified in 2 weeks with a structured assumption test. The protocol prevents teams from falling in love with an architecture before validating its core assumptions.

**Consequences**: New projects require more upfront structuring (defining assumptions and tests before coding). This adds 1–2 days to the proposal process but saves weeks of misdirected development.

## Timeline

- 2025-12-30: Protocol formally adopted

## See Also

- [[vector]] — project (lessons source)
- [[maya]] — adopted into template
- [[raj]] — protocol author
- [[quill]] — first application

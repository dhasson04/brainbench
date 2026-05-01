---
name: "ADR — Vector: post-mortem added to engineering onboarding reading list"
type: decision
description: "Vector post-mortem added as required reading to engineering onboarding after Omar Shaikh reported it gave him the clearest context on Athena's architecture."
created: 2026-01-23
last_updated: 2026-01-23
---

# ADR — [[vector]]: post-mortem added to engineering onboarding

## Compiled Truth

**Decision**: [[raj]]'s Vector post-mortem is added as required reading to the engineering onboarding reading list, positioned before the [[athena]] architecture doc.

**Context**: Omar Shaikh (Helix ML hire) reported that reading the Vector post-mortem gave him better context on why Athena's architecture is structured the way it is than the architecture doc itself. [[andreas]] brought this feedback to [[maya]].

**Rationale**: The post-mortem provides the "why Athena exists the way it does" context that the architecture doc assumes as background. New engineers who read the post-mortem first build mental models faster because they understand the alternative that was tried and failed.

**Consequences**: All future engineering hires will read the Vector post-mortem in their first week. The post-mortem must remain accurate as Athena evolves — [[raj]] to update it if Athena's core architecture changes materially.

## Timeline

- 2026-01-23: Decision

## See Also

- [[vector]] — project (lessons)
- [[maya]] — updated onboarding
- [[andreas]] — surfaced the feedback
- [[athena]] — architecture context

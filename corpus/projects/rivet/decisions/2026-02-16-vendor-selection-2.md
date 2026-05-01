---
name: "ADR — Rivet: Crestwood iManage sandbox as primary test environment"
type: decision
description: "Crestwood's iManage sandbox (mirror of their production config) used as primary integration test environment; avoids maintaining a separate iManage tenant for testing."
created: 2026-02-16
last_updated: 2026-02-16
---

# ADR — [[rivet]]: Crestwood iManage sandbox as primary test environment

## Compiled Truth

**Decision**: [[crestwood]]'s iManage sandbox environment (a mirror of their production tenant configuration) serves as Rivet's primary integration test environment for the iManage integration, rather than Acme maintaining its own iManage tenant.

**Context**: iManage enterprise licenses are expensive and per-tenant. The developer partner sandbox is useful for API exploration but doesn't reflect real enterprise configuration (custom metadata schemas, permission models, document type configurations). Crestwood offered their sandbox, which mirrors their real configuration exactly.

**Rationale**: Testing against Crestwood's real configuration catches integration issues that the generic sandbox misses. If the integration works in Crestwood's sandbox, it's almost certainly ready for Crestwood's production environment — and likely ready for other iManage customers with similar configurations.

**Consequences**: Rivet's integration test environment is externally hosted. [[james]] must coordinate with Crestwood IT for access; there may be security review requirements. Crestwood's sandbox availability is outside Acme's control — tests can't run if the sandbox is down.

## Timeline

- 2026-02-16: Decision

## See Also

- [[rivet]] — project
- [[james]] — integration owner
- [[crestwood]] — sandbox host

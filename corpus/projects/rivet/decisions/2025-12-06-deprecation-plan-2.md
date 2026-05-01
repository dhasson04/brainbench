---
name: "ADR — Rivet: per-tenant auth via secrets manager (not env vars)"
type: decision
description: "Per-tenant DMS OAuth credentials stored in AWS Secrets Manager with rotation policy; env-var approach rejected as operationally unmanageable for multi-tenant SaaS."
created: 2025-12-06
last_updated: 2025-12-06
---

# ADR — [[rivet]]: per-tenant auth via secrets manager

## Compiled Truth

**Decision**: Each customer's DMS OAuth credentials (client ID, client secret, refresh token) are stored in AWS Secrets Manager under a namespaced key (`rivet/<customer-slug>/<dms-type>/`). Rotation policy: credentials rotated every 90 days with automated renewal where the DMS API supports it.

**Context**: The initial architecture stored credentials in environment variables per deployment. [[andreas]] flagged this as operationally unsafe: env vars are visible in deployment logs, don't rotate cleanly, and don't scale when each customer needs separate credentials.

**Rationale**: Secrets Manager is already in use for Acme's database credentials. Adding DMS credentials follows the same pattern. The namespaced key structure allows Tariq to look up credentials per customer per DMS without needing a separate config service.

**Consequences**: Tariq needs AWS IAM access to manage secrets during onboarding. [[james]] to define the least-privilege IAM policy for the integration role.

## Timeline

- 2025-12-06: Decision

## See Also

- [[rivet]] — project
- [[andreas]] — required the change
- [[james]] — IAM policy owner

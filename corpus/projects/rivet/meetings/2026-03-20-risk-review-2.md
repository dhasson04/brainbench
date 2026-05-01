---
name: 2026-03-20 Rivet architecture doc review
type: meeting
description: Rivet architecture doc reviewed by Andreas; approved with one change — per-tenant auth should use a secrets manager, not env vars, for DMS credentials.
created: 2026-03-20
last_updated: 2026-03-20
---

# 2026-03-20 [[rivet]] architecture doc review

## Compiled Truth

[[james]], [[andreas]], [[maya]]. Architecture doc review. Overall approval; one significant change required.

[[andreas]] flagged the per-tenant auth model: the current design stores each customer's DMS OAuth credentials in environment variables per deployment. For a multi-tenant SaaS, this is operationally unmanageable — secrets in env vars don't rotate cleanly and are visible in deployment logs. [[andreas]] required: per-tenant credentials must go in a secrets manager (AWS Secrets Manager or HashiCorp Vault) with a well-defined rotation policy.

[[james]] updated the design. Estimated 3–5 days additional work for the secrets manager integration, but operationally necessary.

Architecture doc approved after the update. Ready for Tariq's onboarding in July.

## Timeline

- 2026-03-20: Architecture doc approved (with change)

## See Also

- [[rivet]] — future project
- [[james]] — architecture doc
- [[andreas]] — reviewer
- [[maya]] — approved

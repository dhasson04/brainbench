---
name: "ADR — Policy: customer call recording requires dual consent; recordings stored 1 year"
type: decision
description: "Customer calls recorded only with dual consent (host + all participants); recordings stored in Gong for 1 year then deleted; EU participants require explicit GDPR consent dialog."
created: 2025-12-17
last_updated: 2025-12-17
---

# ADR — Customer call recording policy

## Compiled Truth

**Decision**: Customer calls (sales, onboarding, support) are recorded only with dual consent — both the Acme host and all customer participants must consent. Recordings stored in Gong for 1 year then automatically deleted. EU participants require an explicit GDPR consent dialog before recording starts.

**Context**: [[sofia]] drafted the policy after two incidents: (1) a [[crestwood]] participant asked at the start of a call "are you recording this?" and was surprised the answer was yes, (2) a lawyer flagged that attorney-client privilege may apply to some onboarding calls where legal strategy is discussed.

**Rationale**: Dual consent is the safer standard than single-party consent (which is legal in most US states but creates trust risk with legal buyers). One-year retention balances operational need (reviewing past calls for context) with data minimization principles.

**Consequences**: Any Acme host who forgets to get consent before recording must stop the recording immediately. [[marcus]] to add the consent prompt to the sales call checklist.

## Timeline

- 2025-12-17: Policy decision

## See Also

- [[sofia]] — policy owner
- [[marcus]] — sales implementation
- [[crestwood]] — incident reference

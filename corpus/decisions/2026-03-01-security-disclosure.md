---
name: "ADR — Security: responsible disclosure policy and bug bounty program"
type: decision
description: "Established a responsible disclosure policy (90-day timeline, good-faith researcher protection) and a $500–$5K bug bounty program for critical vulnerabilities."
created: 2026-03-01
last_updated: 2026-03-01
---

# ADR — Security responsible disclosure policy

## Compiled Truth

**Decision**: Acme AI adopts a responsible disclosure policy: security researchers who find and report vulnerabilities in good faith have 90 days to allow Acme to patch before public disclosure. Bug bounty program: $500 (medium severity) to $5,000 (critical) for valid reports. Scope: [[athena]] production API and web application.

**Context**: [[sofia]] and [[daniel]] reviewed the policy after a [[forge-ventures]] LP raised the question in Series A diligence: "What happens if someone finds a vulnerability in your system?" Acme had no formal policy; the answer was "we'd fix it."

**Rationale**: A documented responsible disclosure policy protects Acme legally (defines what constitutes good-faith research vs unauthorized access) and signals security maturity to enterprise buyers and investors. A bug bounty incentivizes external researchers to report rather than exploit.

**Consequences**: [[sofia]] to publish the policy on the Acme website by March 15. All engineers must read and sign off. Bug bounty reports go to a dedicated security@ email with [[james]] as primary triage.

## Timeline

- 2026-03-01: Policy decided
- 2026-03-15: Publication target

## See Also

- [[sofia]] — policy owner
- [[james]] — triage owner
- [[forge-ventures]] — diligence catalyst

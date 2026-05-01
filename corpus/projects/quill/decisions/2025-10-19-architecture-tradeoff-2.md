---
name: "ADR — Quill: Athena-as-auditor quality loop as core architecture"
type: decision
description: "Established Athena's review pipeline as the quality audit mechanism for AI-generated drafts; no external evaluation metric; closed-loop improvement via own review model."
created: 2025-10-19
last_updated: 2025-10-19
---

# ADR — [[quill]]: Athena-as-auditor quality loop

## Compiled Truth

**Decision**: Quill's quality measurement architecture uses [[athena]]'s existing contract review pipeline as the primary audit mechanism for AI-generated drafts. No external evaluation metric or human panel is required for automated quality gates.

**Context**: [[raj]]'s October spike memo established that no automated metric exists for AI drafting quality. The Athena-as-auditor approach was proposed as a workaround: Athena was trained to find errors in contracts; an AI-generated contract with errors should trigger the same error signals.

**Rationale**: This gives Acme a unique closed-loop quality improvement mechanism that [[lexcortex]] and Harvey lack — every time Athena improves, the quality bar for Quill-generated drafts automatically rises. The loop compounds.

**Consequences**: Quill is architecturally dependent on Athena remaining a reliable error detector. If Athena's review quality degrades, Quill's quality gate degrades silently. Requires explicit monitoring of Athena precision in the Quill context.

## Timeline

- 2025-10-19: Decision (memo)

## See Also

- [[quill]] — project
- [[raj]] — proposed
- [[athena]] — quality gate dependency

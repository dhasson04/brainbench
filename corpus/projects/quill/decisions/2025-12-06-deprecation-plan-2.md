---
name: "ADR — Quill: v1 scope limited to MSA and NDA; SOW deferred"
type: decision
description: "Quill v1 scoped to MSA and NDA contract types only; SOW deferred due to highly variable structure; scoping decision made in December planning."
created: 2025-12-06
last_updated: 2025-12-06
---

# ADR — [[quill]]: v1 scope limited to MSA and NDA

## Compiled Truth

**Decision**: Quill v1 (if chartered) will cover two contract types: Master Service Agreement (MSA) and Non-Disclosure Agreement (NDA). Statement of Work (SOW) is deferred to v1.1.

**Context**: [[raj]] evaluated three contract types for v1 scope during the October POC design. SOW structure varies significantly by industry, project type, and customer — a single fine-tuned model would need per-customer SOW templates, adding onboarding complexity. MSA and NDA have more standardized structures across the [[crestwood]]/[[halberd]] customer base.

**Rationale**: Starting with two high-volume, structurally consistent types maximizes quality gains from fine-tuning while minimizing scope. NDA is the simplest; MSA is the most-requested. Both give Acme enough to demonstrate vs [[lexcortex]] at the June board.

**Consequences**: Prospects requiring SOW generation at GA will need to wait for v1.1. [[alex]] to flag this limitation during pre-GA conversations.

## Timeline

- 2025-12-06: Decision

## See Also

- [[quill]] — project
- [[raj]] — scoped
- [[alex]] — customer communication
- [[lexcortex]] — comparison reference (3 types at GA)

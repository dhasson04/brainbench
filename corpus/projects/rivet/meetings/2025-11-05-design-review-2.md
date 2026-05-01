---
name: 2025-11-05 Rivet requirements session — Crestwood iManage workflow
type: meeting
description: Deep-dive requirements session with Crestwood on their iManage workflow; annotation format preferences and permission model documented.
created: 2025-11-05
last_updated: 2025-11-05
---

# 2025-11-05 [[rivet]] requirements session — [[crestwood]] iManage workflow

## Compiled Truth

[[james]], [[alex]] (Acme); Karen Osei + IT lead ([[crestwood]]). Deep-dive requirements session.

Crestwood's iManage workflow: contracts live in iManage under a matter-based folder structure. Legal team opens contracts in the iManage web or desktop client; they use iManage's native annotation feature to markup documents during manual review. Rivet needs to write annotations in the same format so they appear in the native iManage annotation panel — not as embedded PDF comments.

Key requirement from IT lead: Rivet must authenticate as a service account in Crestwood's iManage tenant (not as an individual user). Service account model is already in place for their existing integrations. [[james]] noted this for the secrets manager design.

Annotation format preference: one annotation per clause flag (not one annotation per issue within a clause). If a clause has 3 issues, collapse to one annotation with a bulleted list — reviewers don't want to be overwhelmed with 15 individual annotations per document.

## Timeline

- 2025-11-05: Requirements session

## See Also

- [[rivet]] — future project
- [[james]] — technical capture
- [[alex]] — liaison
- [[crestwood]] — customer

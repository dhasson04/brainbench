---
name: "ADR — Rivet: iManage as first integration target (not SharePoint)"
type: decision
description: "iManage chosen as first Rivet integration target because Crestwood and three pipeline prospects use it; SharePoint is technically easier but lower customer priority."
created: 2025-11-12
last_updated: 2025-11-12
---

# ADR — [[rivet]]: iManage as first integration target

## Compiled Truth

**Decision**: iManage Work 10 is the first Rivet integration to build and ship. NetDocuments second; SharePoint third.

**Context**: [[james]] evaluated sequencing based on: (1) customer/prospect coverage, (2) API complexity, (3) partner program requirements. SharePoint is technically the simplest (public Graph API, no partner program), but only one prospect uses SharePoint as primary DMS. iManage is used by [[crestwood]], three pipeline prospects, and is the most-common enterprise legal DMS.

**Rationale**: Shipping iManage first maximizes revenue impact — it unblocks the most pipeline and satisfies the most-vocal customer (Crestwood's Karen Osei). The iManage partner program also gives Acme marketplace visibility in the legal tech ecosystem.

**Consequences**: The one SharePoint-primary prospect must wait until the third integration ships. [[marcus]] to manage this expectation.

## Timeline

- 2025-11-12: Decision

## See Also

- [[rivet]] — project
- [[james]] — evaluated sequencing
- [[crestwood]] — iManage user
- [[marcus]] — prospect communication

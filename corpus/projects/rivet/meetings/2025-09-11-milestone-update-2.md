---
name: 2025-09-11 Rivet DMS landscape research
type: meeting
description: James researched the iManage and NetDocuments API landscape; both have REST APIs with document upload/annotation capabilities; SharePoint integration via Graph API.
created: 2025-09-11
last_updated: 2025-09-11
---

# 2025-09-11 [[rivet]] DMS landscape research

## Compiled Truth

[[james]] spent one day reviewing the DMS API landscape in response to the Crestwood objection.

iManage Work 10: REST API, document upload and metadata update supported. Requires per-tenant OAuth configuration. iManage has a developer partner program.

NetDocuments: REST API, document management and annotation supported. Similar OAuth requirements. Good documentation.

SharePoint: Microsoft Graph API, fully documented, widely integrated. Most complex to configure per-tenant (Azure AD permissions).

All three are technically feasible for a read-write integration. Main engineering cost is per-tenant auth config and the annotation format mapping (translating Athena's review output into each DMS's native annotation schema).

[[james]] estimated a 6-week integration project per DMS once the common integration layer is designed. Filed as a future project estimate.

## Timeline

- 2025-09-11: Landscape research

## See Also

- [[rivet]] — future project
- [[james]] — researcher
- [[athena]] — output to integrate
- [[crestwood]] — iManage users

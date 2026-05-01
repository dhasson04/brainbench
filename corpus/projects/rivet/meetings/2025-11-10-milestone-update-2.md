---
name: 2025-11-10 Rivet integration spec — coordinate mapping solution
type: meeting
description: James solved the clause-to-document coordinate mapping problem using Athena's PDF parsing layer; integration spec finalized at 5 weeks for iManage.
created: 2025-11-10
last_updated: 2025-11-10
---

# 2025-11-10 [[rivet]] integration spec — coordinate mapping solution

## Compiled Truth

[[james]] solved the coordinate mapping problem. [[athena]]'s PDF parsing layer already extracts clause bounding boxes (page + pixel coordinates) for each clause in the review pipeline. These coordinates map directly to iManage's position-based annotation API. No new parsing work required — the bounding box data just needs to be surfaced in Athena's review output format.

Integration spec finalized: 5 weeks for iManage integration (1 week Athena output format change to include bounding boxes + 4 weeks iManage integration layer). Separate scopes for NetDocuments (4 weeks) and SharePoint (3 weeks, simpler API).

Total Rivet scope: 12 weeks for all three DMSs sequentially. [[james]] confirmed he's the only engineer who can own this; no current bandwidth.

## Timeline

- 2025-11-10: Integration spec final

## See Also

- [[rivet]] — future project
- [[james]] — spec author
- [[athena]] — PDF parsing dependency

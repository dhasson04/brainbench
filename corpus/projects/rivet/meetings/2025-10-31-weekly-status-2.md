---
name: 2025-10-31 Rivet iManage sandbox access granted
type: meeting
description: iManage sandbox access granted; James began exploring the annotation API; document write-back works in sandbox; initial integration spec drafted.
created: 2025-10-31
last_updated: 2025-10-31
---

# 2025-10-31 [[rivet]] iManage sandbox access granted

## Compiled Truth

iManage developer partner application approved. [[james]] has sandbox API credentials. Initial exploration: the iManage Work 10 Annotation API allows writing annotations to document sections with a type, color, and text label. [[athena]]'s review output (clause-level issues with descriptions) maps reasonably well to the annotation format.

One gap identified: iManage annotations are flat (document-level), but Athena's output is clause-level. James needs to develop a mapping from Athena clause coordinates to iManage document position coordinates.

Integration spec draft started. Estimated engineering scope: 4–6 weeks for iManage integration (annotation write-back + document re-upload), assuming the coordinate mapping problem is solvable.

## Timeline

- 2025-10-31: Sandbox access
- 2025-11-15: Integration spec target

## See Also

- [[rivet]] — future project
- [[james]] — integration exploration
- [[athena]] — output to integrate

---
name: 2026-03-17 Rivet Crestwood IT sandbox access coordination
type: meeting
description: Crestwood IT coordinated sandbox access for Rivet integration testing; service account provisioned; James has read-write access to test matter in sandbox.
created: 2026-03-17
last_updated: 2026-03-17
---

# 2026-03-17 [[rivet]] [[crestwood]] IT sandbox access coordination

## Compiled Truth

[[james]] (Acme); [[crestwood]] IT lead. Sandbox access coordination call.

Crestwood IT provisioned a service account for Acme in their iManage sandbox. Service account has read-write access to a test matter folder ("Acme-Rivet-Test") with 20 sample contracts pre-loaded. iManage Work 10 REST API is accessible from Acme's dev environment.

[[james]] ran a quick annotation write-back test during the call: written successfully in 4 seconds. Crestwood IT confirmed the annotation appeared in their iManage client in the correct position on the correct document.

This is the first successful end-to-end Rivet write-back in a real enterprise iManage environment (not the developer partner sandbox). De-risks the entire iManage integration scope.

## Timeline

- 2026-03-17: Sandbox access confirmed
- First annotation test: successful same day

## See Also

- [[rivet]] — future project
- [[james]] — integration testing
- [[crestwood]] — sandbox host

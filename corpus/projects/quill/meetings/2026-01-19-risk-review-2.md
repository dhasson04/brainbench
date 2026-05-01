---
name: 2026-01-19 Quill POC interim results
type: meeting
description: POC interim results; AI-drafted MSA has 8 material errors per contract vs 1.2 for human drafts; top error categories identified; still generating.
created: 2026-01-19
last_updated: 2026-01-19
---

# 2026-01-19 [[quill]] POC interim results

## Compiled Truth

[[raj]] shared interim POC results with [[daniel]] and [[andreas]].

50 AI-generated SaaS MSAs run through [[athena]]'s review pipeline. Average material errors per contract: 8.3 (vs 1.2 for a comparable human-drafted MSA baseline). Top 3 error categories:

1. **Liability cap miscalibration** — model defaults to 12-month ACV cap; many generated clauses apply the cap inconsistently across different liability scenarios.
2. **Jurisdiction gaps** — governing law and dispute resolution clauses frequently omit required language for EU-US cross-border agreements.
3. **Undefined term references** — model uses terms in body clauses that aren't defined in the definitions section.

[[andreas]] noted: these are systematic, not random — they're teachable with better prompting or fine-tuning. The 8.3 error rate is a baseline, not a ceiling.

[[raj]] needs 4 more days to finalize the full 100-contract run. Report ready by January 23.

## Timeline

- 2026-01-19: Interim results

## See Also

- [[quill]] — future project
- [[raj]] — POC owner
- [[daniel]] — reviewed
- [[athena]] — audit pipeline

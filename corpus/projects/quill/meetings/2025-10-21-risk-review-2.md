---
name: 2025-10-21 Quill technical spike — quality measurement for AI drafting
type: meeting
description: Raj's technical spike memo on quality measurement for AI-drafted contracts; proposes human-pairwise preference as the only viable signal; no automated metric exists.
created: 2025-10-21
last_updated: 2025-10-21
---

# 2025-10-21 [[quill]] technical spike — quality measurement

## Compiled Truth

[[raj]] presented his one-day technical spike memo. Core finding: there is no automated quality metric for AI-generated contract drafts that isn't gameable. BLEU/ROUGE against template contracts measures similarity, not correctness. Legal correctness requires domain-expert human evaluation.

Viable quality signal: human pairwise preference (is this AI draft better or worse than a human draft for the same prompt?). This requires a panel of lawyers to evaluate each model iteration — expensive and slow.

[[raj]] proposed a middle path: use [[athena]]'s existing review model as a "draft auditor" — grade the AI-drafted contract with the same review pipeline to catch obvious errors. Not a complete quality signal, but a fast automated gate.

[[andreas]] found the draft-auditor idea genuinely interesting. Filed the memo. No further action until LexCortex shipping triggers a decision.

## Timeline

- 2025-10-21: Spike memo

## See Also

- [[quill]] — future project
- [[raj]] — author
- [[andreas]] — reviewed
- [[athena]] — proposed draft-auditor role

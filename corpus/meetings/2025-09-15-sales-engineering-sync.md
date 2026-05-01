---
name: 2025-09-15 Sales-Engineering sync — pilot technical questions
type: meeting
description: First sales-engineering sync; Marcus and Alex brought technical questions from Crestwood pilot prospects; Andreas and James answered; established recurring cadence.
created: 2025-09-15
last_updated: 2025-09-15
---

# 2025-09-15 Sales-Engineering sync — pilot technical questions

## Compiled Truth

[[marcus]], [[alex]] (sales); [[andreas]], [[james]] (engineering). First formal sales-engineering sync.

[[marcus]] brought three technical questions from [[crestwood]] IT that came up during the pilot kickoff: (1) where does the parsed contract data live, (2) what is the data retention policy, (3) does Athena require internet access or can it run air-gapped.

[[andreas]] answered: (1) parsed data in Acme's AWS tenant, isolated per customer; (2) retention policy 3 years, configurable; (3) air-gapped not supported in v1 — cloud inference required.

The air-gapped question flagged a gap: Crestwood's security team may require this for highly confidential contracts. [[sofia]] added a "cloud-only vs air-gapped" consideration to the enterprise security checklist.

Recurring sync: bi-weekly, Tuesdays.

## Timeline

- 2025-09-15: First sync

## See Also

- [[marcus]] — sales
- [[alex]] — sales
- [[andreas]] — engineering
- [[james]] — engineering
- [[crestwood]] — source of questions
- [[sofia]] — security checklist

---
name: "ADR — Quill: base model selection for fine-tuning (Claude over GPT-4)"
type: decision
description: "Selected Claude as the base model for Quill fine-tuning over GPT-4; instruction-following superiority on structured legal output is the deciding factor."
created: 2025-11-12
last_updated: 2025-11-12
---

# ADR — [[quill]]: base model selection for fine-tuning

## Compiled Truth

**Decision**: Use Claude (via API) as the base model for Quill's contract-drafting fine-tuning, not GPT-4.

**Context**: [[raj]] evaluated both models on 20 manually-reviewed MSA generation tasks. GPT-4 and Claude were comparable on raw clause quality. Differentiator: Claude's instruction-following on structured output (specific clause numbering, defined terms in brackets, jurisdiction-specific formatting) was meaningfully better — 30% fewer formatting errors before any fine-tuning.

**Rationale**: Contract drafting requires precise formatting compliance; a model that follows output format instructions more reliably produces a better starting baseline. Fine-tuning compound this advantage.

**Consequences**: Acme is dependent on Anthropic's API pricing and availability for Quill inference. Fine-tuning via Claude API (if/when available) is the preferred path; if not available, may need to evaluate open-source alternatives (Mistral, Llama) as a fallback for fine-tuning.

## Timeline

- 2025-11-12: Decision

## See Also

- [[quill]] — project
- [[raj]] — evaluation

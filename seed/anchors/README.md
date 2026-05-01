# Anchor entities

The ~30 hand-authored "load-bearing" entities the LLM-assisted generator expands around. Every derived file in `seed/brain/` is generated with at least one anchor in its prompt context (and an explicit cross-reference target list ⊆ existing files), so the corpus has a coherent center of mass instead of being a flat collection of plausible-sounding-but-disconnected files.

## Acme AI — the one-paragraph company

Acme AI is a 15-person seed-extension AI startup based in Amsterdam, building an LLM-powered contract review and clause-suggestion platform for in-house legal teams and midmarket law firms. Founded January 2025 by Daniel Hasson (CEO) and Andreas (CTO). Lead investor Forge Ventures led the $4.2M seed in March 2025 and is currently in diligence on a Series A. Two lighthouse customers (Crestwood Legal F500 in-house team; Halberd & Associates midmarket firm) are in production. Top competitor: LexCortex. Core technology: a multi-agent review pipeline ("Athena") that spans clause extraction, risk classification, and redaction.

## Distribution

| Type | Count | Anchors |
|---|---|---|
| people | 10 | 2 co-founders + 4 eng + 1 design + 1 sales + 1 ops + 1 CSM |
| companies | 5 | 2 lighthouse customers + 1 lead investor + 1 competitor + 1 vendor |
| projects | 5 | 4 active product bets + 1 sunset |
| decisions | 5 | pricing model, deploy cadence, eng hiring bar, recording policy, architectural pivot |
| concepts | 5 | RFI flow, Compiled Truth, provenance chain, smart suggest, trust score |

## Cross-reference principles

Each anchor explicitly cross-references at least 2 other anchors via `[[slug]]`. The graph is dense enough that the generator can pick *which* anchors to expand around for any given derived file (e.g. a 1:1 meeting note references both participants; an ADR references the project + the decision-maker + any concept it touches).

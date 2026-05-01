---
name: "ADR — Helix: WeasyPrint for PDF redaction output"
type: decision
description: "Selected WeasyPrint (open-source) over Puppeteer or Gotenberg for redacted PDF rendering; zero vendor lock-in, adequate throughput for batch mode."
created: 2025-11-12
last_updated: 2025-11-12
---

# ADR — [[helix]]: WeasyPrint for PDF redaction output

## Compiled Truth

**Decision**: Use WeasyPrint (Python, open-source) for rendering the redacted PDF output from the HTML diff manifest.

**Context**: Three options evaluated by [[james]]:
- **WeasyPrint**: Open-source, Python-native, no external service. Slower (500ms/page) but acceptable for batch mode.
- **Puppeteer (headless Chrome)**: Faster, browser-quality rendering. Adds Node.js dependency and memory overhead; overkill for our document complexity.
- **Gotenberg**: Managed microservice wrapper around LibreOffice. Introduces an external service dependency and egress cost.

**Rationale**: Helix output format is HTML + CSS with simple table/paragraph layout — WeasyPrint's output quality is indistinguishable from Puppeteer for our documents. Zero egress cost, no external service dependency, already in use in [[athena]]'s export path.

**Consequences**: Rendering will be slow for large contracts (100+ pages). Acceptable for batch mode; not acceptable for real-time preview. If real-time preview becomes a requirement, revisit.

## Timeline

- 2025-11-12: Decision

## See Also

- [[helix]] — project
- [[james]] — decision maker
- [[athena]] — precedent (WeasyPrint already in use)

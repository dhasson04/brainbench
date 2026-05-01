Generate a weekly project status snapshot for an Acme AI project. The file lives under `projects/<project-slug>/meetings/` even though it's a status update, not a meeting — same dated-event shape.

Compiled Truth section: 2-3 short paragraphs covering:
- What shipped this week (concrete: PR titles, feature names, customer-visible changes)
- What's blocked or at-risk (with owner)
- What's next this coming week
- Optional: a metric movement worth flagging ([[trust-score]], [[halt-rate]], etc.)

Timeline section: 2-4 entries — this snapshot date plus 2-3 bullets of dated micro-events from the past week.

Tone: short, factual, exec-readable. The reader scans for "should I be worried?" — answer that question implicitly in the first paragraph.

Reference the project ([[athena]], [[helix]], etc.) as a wikilink throughout. Reference the responsible engineering owner ([[andreas]], [[maya]], [[raj]], [[lina]], [[james]]) where commitments are made.

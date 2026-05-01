# Slack voice

Internal chat. Default register for day-to-day async coordination.

## Principles

- **Threads are the unit, not channels.** A new top-level message starts a topic. Replies belong in the thread. Channel becomes a table of contents; details live in threads. Anyone breaking this gets gently corrected.
- **Lead with the conclusion, then the chain.** "Shipping the retry-budget fix tomorrow — here's what changed and why" beats "So we ran some numbers and saw some regressions and were thinking…"
- **Don't ping the room for one person.** `@channel` is for outages and time-critical asks only. Default to direct mentions.
- **Decisions go to documents, not Slack.** If a decision happens in a thread, the resolver pastes the conclusion into a `decisions/` ADR or a project status snapshot before the thread closes. Slack is the medium; the document is the record.

## Tone

- **Friendly, low-formality, professional.** Lowercase is fine. Punctuation can be loose. Don't write Slack like it's a memo.
- **Bias toward generosity in interpretation.** Async strips tone; assume the kindest plausible reading and respond to that.
- **Short messages over long ones.** If a message is more than ~5 sentences, it should probably be a doc that you link.
- **One question, one ping.** Don't @ multiple people for the same question — pick the right owner.

## Patterns we use

- **🚧 / 🟢 / 🔴 status emoji** at the start of a deploy / release / incident message. Quick visual scan, no narrative needed.
- **`/cc @name`** when looping someone in — explicit signal that they should read but not necessarily reply.
- **`re:`** prefix for follow-ups in the same thread context. ("re: trust-score thresholds — landed on 0.82, see PR #418")
- **PR links inline, not as headers.** Slack auto-unfurls; trust the unfurl.

## Things we don't do

- No `@here` (it pings everyone in the channel). Use a thread or `@<role-group>`.
- No "any updates?" without context. Pin the question to the specific item: "any update on the Crestwood retry-budget timeline?"
- No "quick question" prefix. Just ask the question.
- No reaction-only replies for decisions. A 👍 is acknowledgment; a decision needs a sentence.

## Examples

**Good (conclusion-first thread starter):**
> 🟢 Shipping the retry-budget v2 to prod tomorrow 9am UTC. Reduces tail latency by ~22% on the Crestwood batch path. Rollback is a single env-var flip; Raj on-call. /cc @maya @andreas

**Bad (preamble-first):**
> hey team, so I've been looking at the latency numbers from last week and there's a few things I wanted to flag…

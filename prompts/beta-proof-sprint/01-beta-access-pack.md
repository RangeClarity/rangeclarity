# 01 — Beta Access Pack Writer
Runner: Claude

## Context
- RangeClarity is a premium, invite-only TradingView market-structure clarity layer. It answers exactly one question — "Does this chart deserve attention?" — and never "should I buy or sell?" RC Score = permission, not prediction. False confidence is the enemy.
- Scoring doctrine: lens-cap scoring — the weakest lens caps the score; there is no additive confluence. Missing Piece = the binding constraint, the answer to "why not higher". Phase = structural phase label (No structure / Forming / Expansion / Compression / Chop). Chase = extension/lateness check — how far price has already run; high Chase caps the score. SKIP / WATCH / CLEAR are attention states only: CLEAR is rare by design (some scans produce none), WATCH is not a trade setup, SKIP is not a prediction that price cannot move.
- This pack is the core paid onboarding document. Standard Beta ($29.90 one-time) includes: TradingView beta access after payment confirmation + manual review (24–48h), setup guide, this Beta Access Pack, the 10-Chart Attention Journal, SKIP/WATCH/CLEAR orientation, Private Beta Desk access after review. Extended Beta ($49.90 one-time) adds the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, earlier product iteration notes. Free Preview ($0) has NO TradingView access, NO Beta Desk, NO checkout, NO trial. Never restate the offer differently.
- The Private Beta Desk is a Discord-backed paid support and calibration space — NOT a trading community, NOT a signal room, no market calls, no trade ideas. Invites are manual, after payment review; no public invite link exists and none may appear in this pack.
- Voice: calm, premium, sharp. Not hype, not guru, not crypto energy. Allowed taglines: "Simple chart. Complex engine." / "No signals. No noise. Just structure." / "Most charts do not deserve attention." / "The no is part of the product." / "Every verdict comes with a reason."

## Task
1. Write `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md` under repo root `C:\Users\USER\Claude\Projects\RangeClarity`. Create the folder if missing.
2. Open with the title `RangeClarity — Beta Access Pack`, the version stamp line `v1.0 — beta`, and a one-line note that the whole pack is a ≤20-minute read.
3. Write EXACTLY these 12 sections as `##` headings, in this exact order and wording:
   1. Welcome
   2. What RangeClarity is
   3. What RangeClarity is not
   4. How to read SKIP / WATCH / CLEAR
   5. Why CLEAR is rare
   6. What Missing Piece means
   7. What Phase means
   8. What Chase means
   9. The 10-Chart Attention Journal (how to use it)
   10. How to use the Private Beta Desk
   11. How to give useful feedback
   12. Safety & doctrine reminder
4. Define every product term (RC Score, lens-cap scoring, Missing Piece, Phase, Chase, SKIP, WATCH, CLEAR) in plain language at first use. Assume a reader who has never seen RangeClarity and does not know trading jargon.
5. Section 4 must state plainly: SKIP / WATCH / CLEAR are attention states, not actions. WATCH is not "get ready". CLEAR is not "buy". SKIP does not mean price cannot move.
6. Section 5 must explain rarity as a design decision (lens-cap means one weak lens is enough to hold a score down) and that some scans produce zero CLEARs — that is the tool working, not failing.
7. Section 9 must contain a concrete first session: pick 10 charts the user already follows; run RangeClarity on each; record each verdict; expect mostly SKIP; review the spread at the end. Include this journal row template inline:
   `| # | Chart label | State | Score band | Missing Piece | Phase | Chase | One-line reaction |`
8. Section 10 must cover: what the Desk is for (setup help, calibration questions, feedback), what gets redirected (market calls, "should I buy X", trade ideas, PnL), and that invites are manual after payment review — personal, never shared.
9. Section 11 must define useful feedback: chart + state + what confused you beats opinions; screenshots welcome; disagreeing with a verdict is calibration data, not a complaint.
10. Section 12 must close with rejection language — "No signals. No targets. Not financial advice." — and restate that the RC Score grants attention, never action.
11. Before finishing, self-scan the full text against the Forbidden language section below and remove any hit.

## Constraints
- Planning/content only. Create exactly ONE new file. Do not edit any existing file; do not touch app code, Pine, payments, config, or run any git command.
- ≤20-minute read: hard cap ~3,500 words. Short paragraphs, plain sentences, no filler, no repeated doctrine recaps between sections.
- Prices, if mentioned at all, appear only as "$29.90 one-time" / "$49.90 one-time". No plan comparison table — this reader already paid.
- Only permitted link: https://x.com/GetRangeClarity. Never a Discord invite link (the invite arrives personally after manual review).

## Output format
- One file: `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md`
- Structure: title line → `v1.0 — beta` stamp → reading-time note → the 12 `##` sections in exact order. No appendix, no extra sections, no footnotes.

## Forbidden language
None of these may appear (the meaning, not just the exact string):
- Buy/sell/long/short recommendations; entries, exits, targets, stop-loss guidance; trade ideas; PnL.
- "Signal(s)" as an offering; predictions ("will go up", "about to move", "high-probability").
- Win-rate / profit / returns / performance / backtest claims; guarantees; financial advice.
- Testimonials; user or community counts; fake urgency, countdowns, "spots left" scarcity theater.
- "Instant access"; "7-Day Free Access"; "Pro Beta" (public copy — internal id pro_beta_49 must not surface here); "$19" / "$39" / any per-month pricing.
- Public Discord invite links.
Prompt-specific additions:
- Never frame WATCH as "prepare to act" or CLEAR as "go"; never call the Journal a trade log or performance tracker.
- No "edge", "alpha", or "win more" phrasing anywhere.
Allowed: rejection language — "No signals. No targets. Not financial advice."

## Acceptance criteria
- [ ] File exists at the exact path with exactly the 12 required `##` sections, exact titles, exact order, nothing extra.
- [ ] `v1.0 — beta` stamp appears near the top.
- [ ] Every product term is defined in plain language at first use.
- [ ] A first-time paid user could set up and complete their first 10-chart practice without asking a single question.
- [ ] The journal row template appears verbatim in section 9.
- [ ] Total length supports a ≤20-minute read (~3,500 words max).
- [ ] Zero forbidden-language hits; the prompt-12 compliance scan would mark this file clean.

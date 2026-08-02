# CLAIM_REVIEW — The Gate v1 (2026-08-02)

Every visible string was reviewed against AGENTS.md doctrine + the brief's §17 claim-safety
list. The e2e copy-truth gate (`HARD_FORBIDDEN` + `CLAIM_PATTERNS` in `tests/e2e/utils.ts`)
passes on the new homepage.

## Mockup claims removed or rewritten

| Mockup copy | Shipped copy | Reason |
|---|---|---|
| "Start 7-Day Full Access" (header, hero, pricing ×2) | "Get Beta Access" / "Get Extended Beta" | Retired trial concept (AGENTS.md); no such entitlement exists in checkout. Single constant `PRIMARY_CTA_LABEL` in `data.ts` if a real trial ever ships. |
| "No credit card required" | "Hosted checkout by Lemon Squeezy · TradingView access granted manually after payment confirmation and review (typically 24-48h during beta)." | Paid checkout requires a card; original claim false. |
| "$29.90 /month" / "$49.90 /month" + "Cancel Anytime" | "$29.90 / $49.90 · one-time" + footer "No Signals. No Predictions." | No monthly billing exists ("No monthly pricing" — AGENTS.md). |
| "Up to 10/20 charts per scan", "Export reports & save your scans", "Priority scan queue", "Custom watchlist groups", "Advanced scoring details", "Email support", "New updates & enhancements weekly" | Real Beta Access Pack / Extended items from the live offer | §7: never advertise features that do not exist. No SaaS scanner app exists — the product is a TradingView indicator. |
| Legend: "Strong structure / Momentum aligned / **Higher probability**" | "Partial clarity / One piece missing" etc. | §17 explicitly bans probability claims. |
| "Advanced insights, more power…" (PRO blurb) | "Deeper service, calibration depth, and priority support." | Extended = service depth only, never a better outcome (AGENTS.md). |
| "Everything you need to scan smarter and trade with more confidence." | "…scan smarter and review with more discipline." | Confidence/outcome promise softened to process language. |

## Kept from the mockup (verified safe)

- "Most charts do not deserve your attention today." — doctrine thesis.
- False-confidence critique lines (generic statements about indicator categories).
- "Objective Scoring" (deterministic rules-based scoring — descriptive, not predictive);
  "Focus Only On High-Quality Setups" (setup-quality language, no outcome promise);
  "Built by Traders, for Traders", "Data-Driven & Objective", "Privacy First. No Data
  Selling" (consistent with the privacy policy).
- "Simple Pricing. Powerful Edge." — retained from mockup as approved marketing framing
  ("edge" here refers to process discipline; flagged for founder review if stricter
  interpretation is preferred).

## Demo honesty

- Every demo surface is labelled: "Demo Data" tag, chart aria-labels, footer disclosure
  "Illustrative example data — not live market analysis. Attention context only, never
  trade instructions.", walkthrough header "· Example Data", exported JSON carries the
  same disclosure, and an FAQ entry states the homepage scanner is not live data.
- Report Card numbers are computed from the visible list (always sum); "Time saved" is
  ~9 min per filtered chart, framed "vs. full manual review" of the same 10 charts.
- Doctrine distribution: 1 CLEAR / 4 WATCH / 5 SKIP — CLEAR rare, most charts filtered.

## No fabrications

No testimonials, no user counts, no performance metrics, no win rates, no community-size
claims, no TradingView affiliation implication, no recommendation implication for shown
tickers (all clearly example data).

## Items for founder awareness

1. "Powerful Edge" (above) — kept; one-word swap if unwanted.
2. If a genuine 7-day Lemon Squeezy trial is ever configured, flip `PRIMARY_CTA_LABEL`
   and the pricing microcopy — the mockup's original CTA can then ship truthfully.

---

## v2 addendum (corrected-mockup sprint, 2026-08-02 PM)

Founder's corrected brief explicitly directed: CTA "Start 7-Day Full Access", "Log in"
label, CORE/PRO naming, "$29.90/month · $49.90/month" as the real pricing, and footer
"Cancel Anytime" — these now SHIP (prompt overrides AGENTS.md per its own conflict rule).

**LAUNCH DEPENDENCY (must be true before production deploy):** Lemon Squeezy products
must be configured as monthly subscriptions with a 7-day full-access trial and
self-serve cancellation. `lib/payments/plans.ts` still carries the original one-time
links — unchanged per the frozen-payments rule. If LS is not configured this way at
deploy time, flip `PRIMARY_CTA_LABEL`, plan `cadence`, and the footer item back
(single constants in the route's `data.ts`).

De-scoring completed per brief §2: no RC Score / Quality Score / 0–100 / rankings /
confidence % anywhere in visible UI, copy, walkthrough, exports, or aria labels.
"Objective Scoring" → "Objective Triage"; engine "scores" → "weighs"; trust message uses
the safer variant ("Less noise. More disciplined review. Clearer decisions.").
"No credit card required" remains omitted (unverifiable). Members list marks Calibration
Library + Weekly Clarity Brief as SOON; "Export reports & save scans" not claimed as a
member feature (the on-page demo Export is real and labelled illustrative).

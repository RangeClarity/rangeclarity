# COMMERCIAL_TRUTH_AUDIT (2026-08-02)

Evidence sources: `lib/payments/**`, `app/api/beta-checkout/route.ts`, `.env.example`,
AGENTS.md. No Lemon Squeezy API credentials exist in the repo → provider-side claims
CANNOT be verified from here. **Active commercial mode: MODE B ("beta").**

## Payment system truth
- Active provider: `manual` (PAYMENT_PROVIDER default). The `lemonsqueezy` provider is an
  UNIMPLEMENTED stub (`createCheckout` throws ProviderNotConfiguredError).
- Flow: /beta intake → signup stored → paid plans marked `payment_pending` → buyer receives
  the hosted Lemon Squeezy link (hard-coded defaults in `lib/payments/plans.ts`) → founder
  confirms payment → manual TradingView invite (24–48h). No webhooks. No auto-fulfilment.
- Plans (plans.ts, read-only truth): beta_29 "Standard Beta" $29.90 · pro_beta_49
  "Extended Beta" $49.90 · free_preview $0 lead capture. One-time framing; NO subscription,
  NO trial, NO card-on-file, NO customer portal evidence anywhere in the repo.
- Checkout URLs: rangeclarity.lemonsqueezy.com/checkout/buy/0f5fcd29… (29) and
  …/5a6c5b6a… (49). Success URL / portal: not configured in repo.

## Claim classification
| Visible item | Class | Note |
|---|---|---|
| "Get Beta Access" / "Get Extended Beta" CTAs | REAL_AND_WORKING | → /beta?plan=… intake (verified e2e) |
| "$29.90 / $49.90 · one-time beta" | REAL_BUT_MANUAL | matches plans.ts; fulfilment manual |
| "Start 7-Day Full Access" / "$…/month" / "Cancel Anytime" | UNSUPPORTED (Mode A only) | no provider evidence; gated behind COMMERCIAL_MODE |
| "Member Access" (header) | REAL_AND_WORKING | /beta/tradingview-access instructions page; no auth system exists ("Log in" removed per §6) |
| Share / Export / Re-scan / tabs / sort / filter / currency | DEMO_ONLY (functional) | real interactions on labelled example data |
| "TradingView indicator", triage, Attention Journal, setup guide, Beta Desk, email support | REAL_BUT_MANUAL | current beta offer per AGENTS.md |
| "Calibration Library", "Weekly Clarity Brief" | PLANNED | tagged SOON in UI |
| "Up to 10/20 charts per scan", "Advanced scoring details", "Priority scan queue", "Custom watchlist groups", "Saved scans", "Weekly updates" | NOT SHOWN | mockup items excluded as UNSUPPORTED/MISLEADING |
| "All markets & timeframes" | REAL (indicator property) | TradingView overlay runs on any chart |
| "~45 min time saved" | REMOVED | reframed: "First Pass — 5 of 10 filtered · Less time on charts that fail the first pass" |

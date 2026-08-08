# COMMERCIAL TRUTH — premium-landing-v7

Re-audited against the repository baseline (`main` @ `3a3efb3`) before writing
any public copy. Source of truth: `lib/payments/plans.ts` (+ `lib/payments/types`).

## Verified live tiers (one-time, no subscription)

| id | Public label | Price | Paid | Checkout |
|---|---|---|---|---|
| `free_preview` | Free Preview | $0 | no | none — lead capture only (`/beta/free-access`) |
| `beta_29` | Beta Access — Standard | $29.90 | yes | LemonSqueezy hosted link (env-overridable) |
| `pro_beta_49` | Extended Access | $49.90 | yes | LemonSqueezy hosted link (env-overridable) |

Default plan: `beta_29`. Checkout provider: **Lemon Squeezy** (hosted). Payment
links live in `plans.ts` (`MANUAL_PAYMENT_LINK_29 / _49` env overrides).

## Access model (verified)

- Register with exact TradingView username → hosted checkout → **manual** invite-only
  grant by a real person, typically 24–48h during beta. Not instant/automatic.
- The purchased product runs **inside TradingView** (a Pine indicator), not a web app.

## MUST NOT claim (no repo/provider evidence on this baseline)

`/month`, `7-day trial`, `cancel anytime`, `no credit card required`, real-time
scanner access, member dashboard, alerts, watchlist history, web scanner,
recurring content. The landing page shows an **illustrative** interactive demo
only, labeled: "Interactive product preview using illustrative chart data" and
"The purchased beta product runs inside TradingView."

## Production-provenance caveat (FOUNDER GATE)

The live site (`www.rangeclarity.com`) currently renders the **clarity-gate**
design (headline "Most charts do not deserve attention today."), which lives on
`landing-mobile-cta-polish` / the `canonical` worktree — **not** on `main`
(main's homepage re-exports `fox-brand-v1`). A prior sprint recorded
"prod ahead of repo". The exact deployed SHA cannot be confirmed from here
without Vercel access.

Implication: this sprint builds on `main` (newest accepted commercial-flow code)
as an **isolated new homepage**, preserving all commercial routes untouched.
**Before any production merge, the founder must confirm the true production
branch/SHA** so the new homepage lands on the real deployed lineage. This sprint
stops before production merge/deploy regardless.

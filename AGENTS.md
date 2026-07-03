# RangeClarity — Agent Instructions (all coding agents)

Single source of truth for Codex, Claude Code, and any automation working in
this repo. If a prompt conflicts with this file, ask; if the founder's prompt
explicitly overrides a rule, the prompt wins for that pass only.

## What RangeClarity is

A premium, invite-only TradingView market-structure clarity layer.
Product = chart triage / attention filter. It answers ONE question:
**"Does this chart deserve attention?"** It never answers "should I buy or sell?"

Doctrine (non-negotiable, applies to all copy and UI):
- RC Score is permission, not prediction.
- High scores must be rare. CLEAR is rare by design; some scans produce none.
- False confidence is the enemy. Clarity over noise. Simple chart, complex engine.
- Attention states only: SKIP / WATCH / CLEAR — they describe attention, never action.
- Never: signals, targets, predictions, profit promises, win-rate/performance claims,
  entries/exits, financial advice, testimonials, user counts, fake community links.
- Rejection language IS allowed ("No signals.", "No targets.", "not financial advice").

## Business truth (do not drift)

- Standard Beta: **$29.90**. Extended Beta: **$49.90**. No monthly pricing.
  Never "$19" / "$39" / per-month suffixes / the old "Pro" tier naming.
- Checkout is hosted by **Lemon Squeezy** (links hard-coded in `lib/payments/plans.ts`
  — treat as read-only truth; never edit checkout URLs without explicit approval).
- **TradingView access is granted manually after payment confirmation and review**
  (typically 24–48h during beta). Never imply immediate/automatic access.
- **Free Preview** = preview notes, sample Report Cards, product updates, lead capture
  ONLY. It is NOT live TradingView access and NOT invite-only indicator access.
  There is no checkout on the free path. The retired seven-day trial concept must
  never return in any copy, store value, or email.
- Offer direction: Extended Beta = depth of service only (deeper setup guidance,
  priority beta feedback review, earlier iteration notes). Do NOT invent new offer
  features (vaults, weekly briefs, etc.) unless the founder explicitly approves them.

## Repo lock (run before ANY work; STOP if it fails)

```powershell
pwd
git rev-parse --show-toplevel   # must be C:\Users\USER\Claude\Projects\RangeClarity
git branch --show-current       # must be landing-mobile-cta-polish (unless prompt says otherwise)
git status --short
git log -1 --oneline
```

## Hard rules

- Never commit. Never push. Never stage. Never `git add -A`. The founder commits.
- Never touch Pine (`pine/**`, `RangeClarity_Core.pine`) during website work.
- Never touch `package.json` / `package-lock.json` / install dependencies without
  explicit founder approval in the prompt.
- Never touch `.env*` files.
- Never touch unrelated dirty files — the working tree carries uncommitted work.
- Keep changed-file sets small and explainable; list every file touched.
- Payments/API behavior (`lib/payments`, `app/api/**`), email logic
  (`lib/notifyAdminEmail.ts`), and stores (`lib/freeAccessStore.ts`, `lib/betaStore.ts`)
  are frozen unless the prompt explicitly scopes them.

## Current design + architecture state

- Design world: **Clarity Gate / Nocturnal Market Intelligence.**
  Near-black base (#0B0D10 family), grayscale surfaces, ONE amber fox-eye accent
  `#E8A13D` (conversion CTAs, CLEAR state, scan light, seal eyes), muted bronze
  for WATCH, desaturated gray for SKIP. Teal is retired as identity. No green/red
  trading semantics, no glow radius above 8px, no neon/crypto energy.
- Fox identity = the geometric line-glyph seal (`app/_components/FoxSeal.tsx`).
  The illustrated fox badge png is retired from live nav chrome (it remains only
  in the unmounted legacy design route and as the email logo fallback).
- Live homepage: `app/page.tsx` re-exports **only the default component** from
  `app/designs/rangeclarity-clarity-gate-v1/page`. NEVER re-export that route's
  metadata — it is noindex; the homepage defines its own indexable metadata.
- `/designs/*` routes 404 in production unless `RC_INTERNAL_PAGES_ENABLED === "true"`.
- Beta funnel = "access desk": `/beta` (paths, 4-step manual pipeline, intake form),
  `/beta/free-access` (Free Preview), BetaShell doc routes, `/tradingview-setup`.
  All share the amber system via `app/beta/beta.module.css` (`.wrap` overrides
  `--accent`).

## Validation expectations (every pass)

1. `npm run lint` · `npm run typecheck` (both must be clean; Playwright types are
   installed, so typecheck runs standalone) · `npm run build` (must pass locally).
2. Playwright gate when relevant: `npm run test:e2e` (see `tests/e2e/`).
3. Banned-strings grep — dots keep this doc from matching its own ban list;
   the regex still catches real violations when run:

```powershell
rg -n "7.Day Free Access|7_day_free_access|Pro.Beta|\$19\b|\$39\b|\$29.mo|\$49.mo|instant.access|free.TradingView.access|pending_manual_tradingview_invite" app lib components tests
```

Classify any hits: public risk (must fix) / internal-admin only / legacy gated
route / acceptable token or comment / email fallback / rejection language (fine).

4. End every QA/report with a verdict: **PASS / WARN / BLOCKED** + remaining risks.

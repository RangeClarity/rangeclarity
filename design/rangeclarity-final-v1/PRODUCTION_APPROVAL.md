# PRODUCTION_APPROVAL — consolidated decision package

**Decision: NOT_READY_WITH_EXACT_BLOCKERS** (implementation complete & validated in
MODE B; two founder-side steps remain — no code blockers).

| Item | Value |
|---|---|
| Branch / final SHA | `redesign/homepage-mockup-1to1` @ (see git log — commit after this doc set) |
| Production baseline | `landing-mobile-cta-polish` @ 7ca7815 (Vercel dpl_75vDAuA7…, rollback candidate) |
| Base branch | handoff/agent-deck-20260727 @ 1349114 |
| Preview URL | pending founder push (see PREVIEW_VALIDATION.md — exact commands) |
| Commercial mode | **MODE B "beta"** — verified against lib/payments/plans.ts (manual provider; one-time $29.90/$49.90; no trial/subscription evidence) |
| Verified pricing/billing | $29.90 Core / $49.90 Pro one-time beta, hosted LS links, manual TradingView access 24–48h |
| Trial | none exists; Mode A strings gated behind `COMMERCIAL_MODE` |
| Real features | see ENTITLEMENT_MATRIX.md · Demo-only: entire hero panel (labelled) |
| CTA destinations | header/hero/pricing → /beta?plan=beta_29 · Pro → /beta?plan=pro_beta_49 · Free Preview → /beta/free-access · Member Access → /beta/tradingview-access |
| Analytics | none live; inert data-analytics hooks documented |
| Build & tests | install(frozen deps present) ✓ lint ✓ typecheck ✓ build ✓ desktop e2e 32/32 ✓ interactions 16/16 ✓ axe AA 0/0 ✓ responsive 1448/1280/768/390 ✓ banned-strings gate ✓ |

**Blockers to READY:**
1. Push branch → confirm Vercel preview URL renders (commands in PREVIEW_VALIDATION.md) and run the smoke checklist below on it.
2. Run WebKit mobile e2e locally (`npx playwright install webkit && npm run test:e2e`).
3. (Only if Mode A wanted) verify LS subscriptions+trial per PAYMENT_CONFIGURATION_AUDIT.md, flip `COMMERCIAL_MODE`, re-run gates.

**Deploy (after approval):** push branch → verify preview → merge/promote via Vercel
("Promote to Production" on the branch deployment). **Rollback:** Vercel Instant
Rollback to dpl_75vDAuA7NmxwKdUq67rudMSbEmFn, or revert `app/page.tsx` re-export
(see ROLLBACK_PLAN.md).

**Smoke checklist (preview/production):** hero renders + CTA → /beta (Core preselected) ·
3 scan rows update chart+lens · sort/filter/currency work · walkthrough opens/Esc ·
pricing CTAs land correctly · Free Preview link works · Member Access loads · FAQ
opens · phone: menu + all 10 rows + no sideways scroll · zero console errors.

# RELEASE_CANDIDATE — The Gate v1 homepage (2026-08-02)

## What this is

A production-ready implementation of the approved 2026-08 homepage mockup, built on the
repo's newest engineering state, wired to the real commercial funnel, with the full QA
artifact set in `docs/redesign-2026-08/`.

- **Branch:** `redesign/homepage-mockup-1to1`
- **Base:** `origin/handoff/agent-deck-20260727` (134911497…) — production
  (`landing-mobile-cta-polish` @ 7ca7815) is an ancestor; deploying this branch also
  ships the handoff deltas Dean checkpointed on 2026-07-27.
- **Final commit:** see `git log` (this document is committed together with the final SHA).

## Files changed

- **Added:** `app/designs/rangeclarity-the-gate-v1/**` (page, 6 component files, data,
  fonts module + 10 committed woff2, module CSS) · `docs/redesign-2026-08/**` (12 QA docs)
- **Modified:** `app/page.tsx` (re-export flip + refreshed indexable metadata, same
  convention as before) · `tests/e2e/home.e2e.ts` (H1 assertion updated to the approved
  thesis headline — this test was failing on the base branch)
- **Untouched (verified):** `lib/**` (payments/plans/stores/email), `app/api/**`,
  `app/beta/**`, `.env*`, Pine files, package.json/lock (zero new dependencies)

## Existing functionality preserved

Checkout links, plans and prices, beta signup desk, free-preview capture, manual-access
flow, admin routes, legal pages, sitemap/robots, design-route gating
(`RC_INTERNAL_PAGES_ENABLED`), OG metadata pattern.

## Build & test results

lint ✓ · typecheck ✓ · production build ✓ (29 routes) · desktop e2e **32/32** ✓ (base
branch: 29/30 — its one failure is fixed by this branch) · interaction sweep 14/14 ✓ ·
axe WCAG 2.1 AA: **0 violations** (desktop + mobile) · reduced-motion ✓ · links 10/10 ✓.
Mobile-project (WebKit) e2e requires a local `npx playwright install webkit` — not
installable in the build sandbox.

## Environment variables

None added, none changed. (`RC_INTERNAL_PAGES_ENABLED` only matters for viewing the
design route directly at `/designs/rangeclarity-the-gate-v1`; the homepage mounts the
component and needs nothing.)

## Preview instructions

```bash
git fetch && git checkout redesign/homepage-mockup-1to1
npm ci
npm run dev          # http://localhost:3000
# or the full gate:
npm run typecheck && npm run lint && npm run build && npm run test:e2e
```

Vercel will also build a preview deployment automatically when the branch is pushed to
GitHub (`rangeclarity-git-redesign-homepage-mockup-1to1-*.vercel.app`).

## Deployment (founder-gated — NOT performed)

1. Push branch → verify the Vercel preview URL on desktop + phone.
2. Optional: run the WebKit e2e project locally.
3. Merge/promote per your normal flow (production currently tracks
   `landing-mobile-cta-polish` promotions; either promote this branch's deployment or
   fast-forward your production branch to it).

## Final manual smoke checklist (5 min, on the preview URL)

1. Hero headline + amber CTA render; click CTA → `/beta?plan=beta_29` shows Standard Beta.
2. Click 3 scan rows → chart + weakest lens change; Re-scan → "Scanned just now".
3. Watch 45-Second Demo → steps advance; Esc closes.
4. Pricing: both CTAs land on the right plan; "See Free Preview" works.
5. Phone: menu opens, all 10 rows visible, no sideways scroll.
6. FAQ opens/closes; footer links resolve.

## Known open decisions for the founder

- CTA wording if a real 7-day trial is ever configured (`PRIMARY_CTA_LABEL` in `data.ts`).
- "Powerful Edge" eyebrow retention (CLAIM_REVIEW #1).
- Whether to also update `/beta` funnel visuals to the new type/tokens (out of scope here).

---

## v2 addendum — corrected-mockup refinement (same branch)

Second sprint applied the founder's corrected v2 mockup as the design contract:
de-scored product language (verdicts only), scan table with SYMBOL/TIMEFRAME/VERDICT
headers + sort (timeframe/verdict) + verdict filter, larger chart with honest TF-aware
date axis and colored structure dots, currency selector (USD/EUR/GBP illustrative
conversion), banded page composition (hero band · How band · 4-column lower band with
integrated CORE/PRO pricing · trust band), Log in + trial-first CTAs per contract, and
`design/rangeclarity-final-v1/DESIGN_SYSTEM.md`.

Verification (production build): lint ✓ typecheck ✓ build ✓ · desktop e2e **32/32** ✓
(flow + home specs updated to contract labels) · interaction sweep **16/16** ✓ (adds
currency-select, sort-filter) · axe WCAG 2.1 AA **0 violations** (desktop + mobile) ·
responsive validated 1448/1280/768/390. See CLAIM_REVIEW v2 addendum for the
Lemon Squeezy launch dependency before promoting to production.

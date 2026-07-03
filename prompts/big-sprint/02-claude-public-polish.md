# RangeClarity Big Sprint 02 - Claude Public Polish

Use `AGENTS.md` as the project constitution.
Use cosmetic-polish, stale-copy-compliance, and route-census context if available.

This is a scoped writer sprint for public polish only.

Do not redesign.
Do not change homepage structure.
Do not change beta funnel structure.
Do not change pricing.
Do not change offer.
Do not change checkout URLs.
Do not change payment logic.
Do not touch Pine.
Do not touch `package.json` or `package-lock.json`.
Do not install dependencies.
Do not stage.
Do not commit.
Do not push.
Do not use `git add -A`.

## REPO LOCK

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Expected repo:
`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:
`landing-mobile-cta-polish`

If repo or branch does not match, STOP and report.

## Allowed Files

Only edit files needed for the scoped fixes:

- `app/terms/page.tsx`
- `app/privacy/page.tsx`
- `app/opengraph-image.tsx`
- `app/icon.svg`
- `app/indicator-guide/layout.tsx`
- `app/indicator-guide/page.tsx`
- `app/indicator-guide/print/page.tsx`
- `app/indicator-guide/_components/**` only if updating public legacy copy is explicitly necessary
- `app/api/waitlist/route.ts` only if choosing the deprecate/keep endpoint decision

## Forbidden Files

- `app/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/**`
- `app/beta/**`
- `app/tradingview-setup/**`
- `app/api/beta-checkout/**`
- `app/api/beta-signup/**`
- `lib/payments/**`
- `lib/freeAccessStore.ts`
- `lib/notifyAdminEmail.ts`
- `pine/**`
- `RangeClarity_Core.pine`
- `package.json`
- `package-lock.json`
- `.env*`

## Goals

1. Update `/terms` to reflect current paid beta truth:
   - Standard Beta = $29.90.
   - Extended Beta = $49.90.
   - Lemon Squeezy hosted checkout.
   - Manual TradingView access after payment confirmation and review.
   - Free Preview is preview/product updates/lead capture only.
   - No signals, no targets, no predictions, no profit promises, no financial advice.

2. Update `/privacy` to reflect current paid beta data flow:
   - Free Preview capture.
   - Paid beta intake.
   - TradingView username for manual access.
   - Lemon Squeezy hosted checkout.
   - No claim that payment data is collected directly by RangeClarity.

3. Update `/opengraph-image` to the amber/geometric Clarity Gate brand:
   - near-black background
   - amber/fox-eye accent
   - no teal/cyan as identity
   - no performance or signal claims

4. Update `app/icon.svg` to amber/geometric brand:
   - near-black base
   - amber geometric mark
   - avoid cyan chart-icon identity

5. Decide and implement the `/indicator-guide` release-safe treatment:
   - Preferred: gate the legacy guide behind `RC_INTERNAL_PAGES_ENABLED` using the existing internal route pattern.
   - Alternative: update the guide copy only if explicitly safer than gating.
   - Do not rewrite the guide.

6. Decide and implement `/api/waitlist` treatment:
   - If kept, document why it is still acceptable as a legacy capture endpoint.
   - If deprecated, do the smallest safe behavior change.
   - Do not change beta signup, checkout, payments, or email systems.

## Validation

Run:

```powershell
npm run lint
npm run build
npm run typecheck
```

Run stale-copy search:

```powershell
rg -n '7-Day Free Access|Pro Beta|\$29/mo|\$49/mo|free TradingView access|instant access|win rate|profit|entry|exit|target|buy/sell|fox-badge.png|teal|cyan|RC_INTERNAL_PAGES_ENABLED|command-center' app lib components tests
```

## Final Response

Return:

1. Repo lock output.
2. Exact files changed.
3. Change summary by route.
4. Indicator-guide decision.
5. Waitlist API decision.
6. Search results and classification.
7. lint/build/typecheck results.
8. Confirmation no Pine/package/payment/checkout/homepage/beta structure touched.
9. Confirmation no staging/commit/push.
10. Final verdict: `PASS / WARN / BLOCKED`.

# RangeClarity Big Sprint 03 - Codex Post-Polish QA

Use `AGENTS.md` as the project constitution.
Use route-census / release-readiness context if available.
This is READ-ONLY QA after the public polish sprint.

Do not edit code.
Do not stage.
Do not commit.
Do not push.
Do not install dependencies.
Do not use `git add -A`.
Do not touch Pine.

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

## Scope To Verify

Review:

- `app/terms/page.tsx`
- `app/privacy/page.tsx`
- `app/opengraph-image.tsx`
- `app/icon.svg`
- `app/indicator-guide/**`
- `app/api/waitlist/route.ts`
- `/command-center` gate
- public funnel routes: `/`, `/beta`, `/beta/free-access`, `/tradingview-setup`

## Checks

Verify:

1. Legal pages no longer describe RangeClarity as only MVP/waitlist.
2. Legal pages preserve no-signal doctrine and current paid beta truth.
3. OG image and icon match amber/geometric Clarity Gate identity.
4. `/indicator-guide` is either gated or made clearly safe for public/noindex legacy status.
5. `/api/waitlist` is either intentionally kept or safely deprecated.
6. `/command-center` remains gated.
7. Public funnel continuity still holds.
8. No homepage/beta/pricing/payment/checkout/Pine/package/env regressions.

## Validation

Run:

```powershell
npm run lint
npm run build
npm run typecheck
```

Run:

```powershell
rg -n '7-Day Free Access|Pro Beta|\$29/mo|\$49/mo|free TradingView access|instant access|win rate|profit|entry|exit|target|buy/sell|fox-badge.png|teal|cyan|RC_INTERNAL_PAGES_ENABLED|command-center' app lib components tests
```

Classify every meaningful hit.

## Final Response

Return:

1. Repo lock output.
2. Files reviewed.
3. Route table with `PASS / WARN / BLOCKED`.
4. Regression findings, if any.
5. Search table.
6. lint/build/typecheck results.
7. Commit readiness note.
8. Final verdict: `PASS / WARN / BLOCKED`.

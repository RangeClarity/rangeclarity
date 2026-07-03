# RangeClarity Big Sprint 08 - Release Captain Final Gate

Use `AGENTS.md` as the project constitution.
Use route-census, stale-copy-compliance, Playwright, and commit-scope context if available.

This is READ-ONLY final release gating.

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

## Checks

Verify:

1. Public routes:
   - `/`
   - `/beta`
   - `/beta/free-access`
   - `/tradingview-setup`
   - `/terms`
   - `/privacy`
2. Internal route gates:
   - `/command-center`
   - `/ops`
   - `/ops/neural-map`
   - `/designs/*`
   - `/indicator-guide` if it was gated
3. API route status:
   - `/api/beta-signup`
   - `/api/beta-checkout`
   - `/api/free-access`
   - `/api/waitlist`
4. Copy truth:
   - Standard Beta $29.90.
   - Extended Beta $49.90.
   - Lemon Squeezy hosted checkout.
   - Manual TradingView access after payment confirmation and review.
   - Free Preview is not live TradingView access.
   - No 7-Day Free Access.
   - No Pro Beta public copy.
5. Visual consistency:
   - Clarity Gate / Nocturnal Market Intelligence.
   - amber/geometric brand.
   - no public teal/cyan identity drift.
6. Build gates:
   - lint
   - build
   - typecheck
   - Playwright if installed and approved
7. Commit-critical files:
   - production-critical untracked files
   - unrelated dirty files
   - package files
   - Pine files
   - generated artifacts

## Validation

Run:

```powershell
npm run lint
npm run build
npm run typecheck
```

If Playwright is installed and configured, run:

```powershell
npm run test:e2e
```

Do not install Playwright if missing.

Run:

```powershell
rg -n '7-Day Free Access|Pro Beta|\$29/mo|\$49/mo|free TradingView access|instant access|win rate|profit|entry|exit|target|buy/sell|fox-badge.png|teal|cyan|RC_INTERNAL_PAGES_ENABLED|command-center' app lib components tests
```

## Final Response

Return:

1. Repo lock output.
2. Route table with `PASS / WARN / BLOCKED`.
3. API route table.
4. Copy truth verdict.
5. Visual consistency verdict.
6. Internal route gate verdict.
7. Build/lint/typecheck/Playwright results.
8. Commit-critical files.
9. Files safe to stage manually.
10. Files to exclude.
11. Remaining blockers.
12. Final verdict: `PASS / WARN / BLOCKED`.

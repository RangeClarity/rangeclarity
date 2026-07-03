# RangeClarity Big Sprint 06 - Playwright Tooling

Use `AGENTS.md` as the project constitution.
Use the Playwright tooling skill if available.

This sprint requires explicit founder approval before touching `package.json` or
`package-lock.json`, installing dependencies, or changing test tooling.

Do not proceed unless the prompt explicitly says:
"I approve Playwright tooling changes, including package.json/package-lock.json if required."

Do not touch Pine.
Do not touch payment logic.
Do not touch checkout URLs.
Do not change product copy to make tests pass.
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

## Allowed Files If Approved

- `package.json`
- `package-lock.json`
- `tests/playwright.config.ts`
- `tests/e2e/**`
- `playwright-report/**` only as generated output, never staged unless explicitly asked
- `test-results/**` only as generated output, never staged unless explicitly asked

## Forbidden Files

- `pine/**`
- `RangeClarity_Core.pine`
- `app/page.tsx`
- `app/beta/**` except only if a test exposes a real bug and founder explicitly authorizes a separate fix
- `lib/payments/**`
- `app/api/beta-checkout/**`
- `.env*`

## Test Coverage To Add

Add or verify Playwright coverage for:

1. Homepage loads.
2. `/beta` loads.
3. `/beta/free-access` loads.
4. Hero CTA flow to beta access.
5. Free Preview CTA flow.
6. Stale-copy scan.
7. Mobile viewports.
8. Screenshot capture artifacts.
9. Trace retention on failure.
10. `/command-center` is 404 when `RC_INTERNAL_PAGES_ENABLED` is not enabled.

## Required Assertions

Tests must preserve truth:

- No `7-Day Free Access`.
- No `Pro Beta` public copy.
- No `$29/mo` or `$49/mo`.
- No `free TradingView access`.
- Free Preview does not imply live access.
- Manual TradingView access after payment confirmation and review.
- No signal/profit/performance claims outside rejection language.

Never weaken these assertions to make tests pass.

## Validation

Run:

```powershell
npm run lint
npm run build
npm run typecheck
npm run test:e2e
```

If browsers or dependencies are missing, report the exact blocker and do not install unless approval includes installation.

## Final Response

Return:

1. Repo lock output.
2. Whether explicit founder approval was present.
3. Files changed.
4. Package files touched: yes/no.
5. Tests added.
6. Commands run and results.
7. Generated artifacts.
8. What not to stage.
9. Final verdict: `PASS / WARN / BLOCKED`.

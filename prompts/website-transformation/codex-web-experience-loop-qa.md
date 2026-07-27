# RangeClarity Web Experience Loop - Codex Post-Fable QA

Use `AGENTS.md` as the project constitution.
Use `docs/web-experience-skills/` as the review rubric.
This is READ-ONLY QA after a Fable website polish loop.

Do not edit code.
Do not stage.
Do not commit.
Do not push.
Do not install dependencies.
Do not touch Pine.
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

If repo or branch does not match, STOP.

## Scope To Review

Inspect:

- `app/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/**`
- `app/beta/**`
- `app/opengraph-image.tsx`
- `app/icon.svg`
- `tests/e2e/**`

Also verify no unexpected changes in:

- `pine/**`
- `package.json`
- `package-lock.json`
- `.env*`
- payment/provider files
- checkout URLs or plan IDs

## QA Questions

1. Does the homepage still answer "Does this chart deserve attention?"
2. Does it avoid "Should I buy or sell?"
3. Is mobile first-viewport clarity improved?
4. Is the 10-chart scan compact and understandable on mobile?
5. Is important typography readable, not tiny/faint?
6. Does Noise vs Triage have stronger visual pull?
7. Is section rhythm less monotone without becoming shiny?
8. Are at least three sections social-screenshot ready?
9. Are CTAs visually distinct from WATCH/CLEAR/SKIP state chips?
10. Does `/beta` preserve Standard/Extended offer truth?
11. Does `/beta/free-access` remain preview-only?
12. Does `/beta/faq` avoid unapproved offer language?
13. Are real ticker labels framed as illustrative UI only?
14. Did Fable avoid fake testimonials, communities, user counts, or performance claims?
15. Did Fable avoid Pine/package/payment/env changes?

## Product Truth Checks

Verify:

- Standard Beta is `$29.90`
- Extended Beta is `$49.90`
- Lemon Squeezy hosted checkout remains true
- TradingView access is manual after payment confirmation and review
- access is not instant
- Free Preview is not live TradingView access
- Free Preview is not invite-only indicator access
- Free Preview is not checkout/trial/manual grant

## Search

Run:

```powershell
rg -n "7-Day Free Access|Pro Beta|\$19\b|\$39\b|\$29/mo|\$49/mo|free TradingView access|instant access|Weekly Clarity Brief|Report Card Vault|charts to watch|market commentary|trade ideas|best setups|buy/sell signals|win rate|profit claims|performance claims|discord|community|user count|target|entry|exit|buy|sell|profit|performance" app lib components tests
```

Classify meaningful hits as:

- blocker
- warn
- acceptable rejection/doctrine language
- illustrative product UI
- test guard
- internal/gated only
- legacy/noindex only
- unrelated source

## Validation

Run:

```powershell
npm run lint
npm run typecheck
npm run build
```

If available and reasonable:

```powershell
node .\node_modules\playwright\cli.js test -c tests\playwright.config.ts
```

## Final Response

Return:

1. Repo lock output.
2. Files reviewed.
3. Route verdict table for `/`, `/beta`, `/beta/free-access`, `/beta/faq`, `/tradingview-setup`.
4. Mobile UX verdict.
5. Visual hierarchy/rhythm verdict.
6. Product proof/social screenshot verdict.
7. Paid beta funnel truth verdict.
8. No-signal compliance verdict.
9. Search classification table.
10. lint/typecheck/build/e2e results.
11. Protected files verdict.
12. Commit-scope warnings.
13. Exact fixes needed, if any.
14. Final verdict: PASS / WARN / BLOCKED.


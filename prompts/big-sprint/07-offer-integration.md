# RangeClarity Big Sprint 07 - Offer Integration

Use `AGENTS.md` as the project constitution.
Use offer-integration and stale-copy-compliance context if available.

This sprint requires founder-approved offer language.

Do not proceed unless the prompt explicitly approves the exact offer wording.
Do not invent features.
Do not create signal-like promises.
Do not change checkout URLs unless explicitly approved.
Do not change payment logic.
Do not touch Pine.
Do not touch package files.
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

## Approved Offer Shape

Only integrate this if founder explicitly approves it in the task:

- Standard Beta = access.
- Extended Beta = access + calibration.
- Extended Beta includes 4 weekly RC Clarity Briefs during the beta launch window.
- Extended Beta includes Report Card Vault access as it grows.
- Extended Beta includes Founder Calibration Notes.

## Safe Interpretation

Calibration means product and attention-framework calibration, not market calls.

Allowed copy themes:

- attention decisions
- product calibration
- structure review examples
- how RangeClarity explains chart states
- founder notes on wording, workflow, and clarity
- sample Report Cards as educational examples

Forbidden copy themes:

- better trades
- better entries
- profit review
- win-rate improvement
- signal history
- prediction accuracy
- personal financial advice
- founder trade coaching
- guaranteed access speed

## Allowed Files

Only edit scoped public copy surfaces:

- `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
- `app/beta/page.tsx`
- `app/beta/faq/page.tsx`
- `app/beta/free-access/page.tsx` only if needed to preserve Free Preview truth
- `app/terms/page.tsx` and `app/privacy/page.tsx` only if the offer language affects legal/privacy truth
- `lib/notifyAdminEmail.ts` only if explicitly scoped
- `lib/payments/plans.ts` only for non-URL descriptive copy if explicitly scoped

## Forbidden Files

- `lib/payments/providers/**`
- checkout URL values
- payment API logic
- `app/api/beta-checkout/**`
- `pine/**`
- `RangeClarity_Core.pine`
- `package.json`
- `package-lock.json`
- `.env*`

## Validation

Run:

```powershell
npm run lint
npm run build
npm run typecheck
```

Run:

```powershell
rg -n '7-Day Free Access|Pro Beta|\$29/mo|\$49/mo|free TradingView access|instant access|win rate|profit|entry|exit|target|buy/sell|performance|guarantee|signals' app lib components tests
```

Classify hits carefully. Rejection language is acceptable.

## Final Response

Return:

1. Repo lock output.
2. Founder-approved offer text quoted back.
3. Files changed.
4. Before/after offer copy table.
5. Compliance risk assessment.
6. Search results and classifications.
7. lint/build/typecheck results.
8. Confirmation no checkout/payment logic/Pine/package changes.
9. Final verdict: `PASS / WARN / BLOCKED`.

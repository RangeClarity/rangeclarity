# 09 - Codex Launch QA Checklist

Runner: Codex

## Context

Run after the beta proof deliverables exist and before production promotion.

This is the final read-only launch gate.

## Task

Verify:

- Public website.
- Paid beta checkout.
- Free Preview safety.
- Manual access workflow.
- Beta deliverables.
- Private Beta Desk readiness.
- X content readiness.
- Route/sitemap/robots safety.
- No stale copy.
- No forbidden claims.

## Constraints

- Read-only QA.
- Do not edit.
- Do not stage.
- Do not commit.
- Do not push.
- Do not install dependencies.
- Do not touch Pine.
- Do not touch package files.
- Do not promote production.

## Commands

Run:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
npm run lint
npm run typecheck
npm run build
npm run test:e2e
```

Run stale-copy scan:

```powershell
rg -n "7-Day Free Access|Pro Beta|\$19\b|\$39\b|\$29/mo|\$49/mo|instant access|free TradingView access|win rate|profit|performance|target|entry|exit|buy/sell|signal room|trade ideas|market calls|public Discord|testimonial|users love|spots left" app lib components tests reports/beta-proof-sprint output/beta-proof-sprint
```

## Output Format

1. Repo lock.
2. Deliverables present table.
3. Route QA table.
4. Checkout/email/manual-access findings.
5. Beta Desk readiness.
6. X calendar readiness.
7. Stale-copy classification.
8. Validation results.
9. Blockers.
10. Warnings.
11. Final verdict: PASS / WARN / BLOCKED.

## Blockers

Mark BLOCKED if:

- Free Preview implies access.
- Old pricing appears in public flow.
- Public Discord invite appears.
- Checkout broken.
- Paid user cannot be manually onboarded.
- Positive action/performance language appears.
- Required deliverables are missing.

## Acceptance Criteria

- [ ] Founder can decide launch/no-launch from the report.
- [ ] No issue is hidden as "minor" if it affects user trust.
- [ ] Commit/promotion recommendation is explicit.


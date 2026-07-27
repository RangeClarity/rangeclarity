# 07 - Codex Production Surface Audit

Runner: Codex

## Context

This is read-only QA before public launch or production promotion.

RangeClarity business truth:

- Free Preview is preview-only.
- Standard Beta is $29.90.
- Extended Beta is $49.90.
- Checkout is Lemon Squeezy.
- TradingView access is manual after payment confirmation and review.
- Private Beta Desk is paid/manual invite only.

## Task

Audit all public and risky surfaces:

- `/`
- `/beta`
- `/beta/free-access`
- `/beta/faq`
- `/tradingview-setup`
- `/designs/**`
- `/range-command-premium`
- `/command-center`
- `/indicator-guide`
- `/ops/**`
- `/beta/admin`
- `/api/admin/**`
- sitemap
- robots

Classify each as:

- public production route
- public support route
- internal/gated route
- noindex legacy route
- risky/stale route
- API/admin

## Constraints

- Read-only.
- Do not edit.
- Do not stage.
- Do not commit.
- Do not push.
- Do not install dependencies.
- Do not touch Pine.
- Do not touch package files.

## Commands

Run repo lock:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Run stale-copy scan:

```powershell
rg -n "7-Day Free Access|Pro Beta|\$19\b|\$39\b|\$29/mo|\$49/mo|instant access|free TradingView access|win rate|profit|performance|target|entry|exit|buy/sell|signal room|trade ideas|market calls|public Discord" app lib components tests
```

## Output Format

1. Repo lock output.
2. Route table.
3. Public blocker list.
4. Public warning list.
5. Gated legacy findings.
6. Search classification table.
7. Recommended exact fixes.
8. Final verdict: PASS / WARN / BLOCKED.

## Forbidden

Do not "fix" anything in this pass.

## Acceptance Criteria

- [ ] Every route under `app/` is accounted for.
- [ ] Every stale/risky hit is classified.
- [ ] Gated legacy code is separated from public blockers.
- [ ] Final verdict is actionable.


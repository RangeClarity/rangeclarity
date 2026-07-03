# RangeClarity Big Sprint 01 - Codex Release Re-check

Use `AGENTS.md` as the project constitution.
Use route-census / release-readiness context if available.
This is READ-ONLY QA.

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

## Allowed Scope

Read-only inspection of:

- `AGENTS.md`
- `.claude/skills/**` and `.agents/skills/**` if present
- `app/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/**`
- `app/beta/**`
- `app/tradingview-setup/**`
- `app/command-center/**`
- `app/terms/page.tsx`
- `app/privacy/page.tsx`
- `app/opengraph-image.tsx`
- `app/icon.svg`
- `app/indicator-guide/**`
- `app/api/waitlist/route.ts`
- `lib/**`
- `components/**`
- `tests/**`

## Forbidden Scope

- No runtime edits.
- No Pine edits.
- No package or lockfile edits.
- No payment, checkout, pricing, or offer changes.
- No staging, commit, push, or dependency installation.

## Checks

Verify:

1. `/command-center` is gated behind `RC_INTERNAL_PAGES_ENABLED`.
2. `RC_INTERNAL_PAGES_ENABLED` unset/false should return `notFound()` / 404.
3. `RC_INTERNAL_PAGES_ENABLED=true` should allow rendering.
4. `/command-center` has `noindex`, `nofollow`, and `noarchive` if metadata is present.
5. `/`, `/beta`, `/beta/free-access`, and `/tradingview-setup` still form a coherent public funnel.
6. `/terms` and `/privacy` current status.
7. `/opengraph-image` and `/icon.svg` current brand status.
8. `/indicator-guide` status: public / legacy / noindex / risky.
9. `/api/waitlist` status: public legacy endpoint or acceptable.
10. No Pine/package/payment/checkout/env changes were introduced by the release work.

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

Classify meaningful hits as:

- public blocker
- public warn
- internal/admin only
- gated/noindex legacy
- acceptable rejection/doctrine language
- mock value, not pricing
- internal identifier only
- test guard pattern

## Final Response

Return:

1. Repo lock output.
2. Route table with `PASS / WARN / BLOCKED`.
3. Whether the `/command-center` blocker is resolved.
4. Remaining WARN items.
5. Exact next fixes for Claude Code.
6. lint/build/typecheck results.
7. Protected-files verdict.
8. Final verdict: `PASS / WARN / BLOCKED`.

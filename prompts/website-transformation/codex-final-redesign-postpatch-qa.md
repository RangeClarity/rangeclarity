# MISSION: Codex Final Redesign Postpatch QA

Mode: READ-ONLY REVIEW.

Do not edit.
Do not stage.
Do not commit.
Do not push.
Do not use `git add -A`.

## Repo Lock

Repo:

`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:

`landing-mobile-cta-polish`

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Continue only if root and branch match.

## Review Scope

Review the implementation produced from:

`prompts/website-transformation/claude-fable-final-redesign-execution.md`

## Required Checks

1. Diff scope:

```powershell
git diff --stat
git diff --name-status
git status --short
```

Verify:
- no Pine changes
- no package/env changes
- no unrelated files
- no staged files

2. Blockers:

Verify:
- `lib/notifyAdminEmail.ts` no longer tells Free Preview users they get 7-day/live TradingView access.
- `/beta` CTAs resolve to real elements or route links.
- `StickyCtaBar.tsx` is deleted if unused, or safely imported with matching CSS.
- Missing `@playwright/test` is not "fixed" by editing package files unless explicitly approved.

3. Homepage visual direction:

Verify:
- hero headline uses "Most charts do not deserve attention today" or an approved close variant.
- 10-chart attention scan appears in first viewport on desktop.
- report card appears as product proof.
- CMD+B / PREVIEW CTAs are present and not overused.
- surface style is sharp, terminal-like, and not generic rounded SaaS.
- teal is reserved for action/conversion.
- amber is reserved for WATCH/status.
- no cartoon fox/mascot.

4. Product truth:

Search:

```powershell
rg -n -i "\$19|\$39|7-Day Free Access|7-day|instant access|live trial|Pro Beta|win-rate|profit promise|performance result" app lib
```

Verify:
- Standard Beta is `$29.90`.
- Extended Beta is `$49.90`.
- Free Preview is `$0`, preview only, no live TradingView access.
- Lemon Squeezy checkout truth is visible.
- manual TradingView access after payment confirmation and review is visible.

5. No-signal doctrine:

Search:

```powershell
rg -n -i "buy|sell|entry|exit|target|signal|prediction" app/designs/rangeclarity-fox-brand-v1 app/beta app/tradingview-setup lib/notifyAdminEmail
```

Verify any hits are only in explicit no-signal doctrine/disclaimer contexts.

6. Route review:

Read/render if possible:
- `/`
- `/beta`
- `/beta/free-access`
- `/beta/onboarding`
- `/beta/tradingview-access`
- `/beta/faq`
- `/tradingview-setup`

7. Mobile/desktop QA:

Inspect screenshots at:
- 390x844
- 430x932
- 768x1024
- 1440x900
- 1920x1080

Check:
- no horizontal overflow
- CTA visible
- copy legible
- scan grid readable or gracefully stacked
- pricing not cramped
- no sticky CTA covering content

8. Verification commands:

Run and report:

```powershell
npm run lint
npm run typecheck
npm run build
```

If typecheck/build fail due missing `@playwright/test`, report it as a known package-level blocker. Do not edit package files.

## Output

Return:

1. PASS / PARTIAL / BLOCKED
2. blockers, if any
3. files safe to commit
4. files to exclude
5. Pine/package/env untouched verdict
6. pricing/access truth verdict
7. Free Preview truth verdict
8. CTA/color verdict
9. no-signal language verdict
10. mobile/desktop QA verdict
11. recommended commit split
12. recommended commit message(s)

Stop after review.


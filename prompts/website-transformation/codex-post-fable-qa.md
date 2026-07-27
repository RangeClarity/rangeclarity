# MISSION: Codex Post-Fable Website QA

Mode: READ-ONLY REVIEW.

Do not edit. Do not stage. Do not commit. Do not push. Do not use `git add -A`.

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

## Context

Fable should have implemented the website transformation from:

`prompts/website-transformation/fable-heavy-website-transformation.md`

Product truth:

- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- hosted Lemon Squeezy checkout
- TradingView access granted manually after payment confirmation
- Free Preview does not promise live TradingView access
- no fake community links
- no buy/sell, signals, arrows, targets, win rates, profit promises, prediction claims, or financial advice
- Pine untouched
- package files untouched

## Review Tasks

1. Diff scope:
   - Run `git diff --stat`.
   - Run `git diff --name-only`.
   - Verify no forbidden files changed.

2. Forbidden file checks:
   - `pine/**` untouched.
   - `package.json` and lockfiles untouched.
   - `.env*` untouched.
   - admin/payment API behavior untouched unless explicitly justified in Fable report.

3. Product truth:
   - Search current app copy for stale `$79`, `90 days`, `/mo`, "instant access", "7-Day Free Access", fake community/social links, and trade-action language.
   - Confirm `$29.90` and `$49.90` are the only paid app-facing prices.
   - Confirm Free Preview is preview/demo/lead capture only.

4. Paid path:
   - Inspect `/beta`, signup form success state, onboarding, access page, FAQ.
   - Confirm Lemon Squeezy checkout plus manual TradingView grant is clear.

5. Homepage:
   - Confirm it is chart triage, not signal-tool copy.
   - Confirm first viewport contains product proof, not only Fox art.
   - Confirm RC dashboard card uses State / Missing Piece / Phase / Chase.

6. Metadata/social:
   - Inspect `app/layout.tsx`, route metadata, `app/opengraph-image.tsx`, `robots.ts`, `sitemap.ts`.
   - Confirm social share promise is truthful.

7. Mobile/desktop risks:
   - Review screenshots or run local browser QA if available.
   - Check 390x844, 430x932, 768x1024, 1440x900, 1920x1080.

8. Verification:
   - Run and report:

```powershell
npm run lint
npm run typecheck
npm run build
```

If a command cannot run, report why.

## Output

Return:

1. PASS / BLOCKED / PARTIAL
2. blockers, if any
3. changed files safe to commit
4. files to leave uncommitted
5. score logic / Pine untouched? yes/no
6. package files untouched? yes/no
7. paid path truth verdict
8. Free Preview truth verdict
9. forbidden language verdict
10. mobile/desktop QA verdict
11. recommended commit message

Stop after review.


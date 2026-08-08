# HOSTED PREVIEW QA — premium-landing-v7

## Status: BLOCKED (external) — no hosted Vercel Preview could be created from this environment.

Evidence:
- Origin remote is HTTPS (`github.com/RangeClarity/rangeclarity.git`); no credential helper configured.
- `git push --dry-run origin feat/premium-landing-v7` → `fatal: could not read Username for
  'https://github.com': terminal prompts disabled`. Push (and therefore Vercel Preview) requires
  credentials this environment does not hold.

## What WAS verified instead (local production parity)
- `next build` (exit 0) + `next start` production server on :3112.
- Route served **200**, statically prerendered; 0 pageerror/console errors.
- Full functional flow exercised against the production server (UTM, plan preselect, nav, keyboard,
  reduced-motion, /beta 200) — see ROUTE_AND_CTA_MAP.md / ACCESSIBILITY_QA.md.

## To create the Preview (founder / CI)
1. Push `feat/premium-landing-v7` to origin (or open a PR).
2. Let Vercel build the branch Preview; confirm READY at the branch tip SHA.
3. Run Lighthouse on the *.vercel.app URL (§7 targets) and exercise the hosted flow.
Production is untouched; this is a branch Preview only.

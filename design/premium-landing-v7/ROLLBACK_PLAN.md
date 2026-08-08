# ROLLBACK PLAN — premium-landing-v7

The new landing page is ADDITIVE: a self-contained route `app/designs/premium-landing-v7/**` plus
one additive `lib/analytics.ts`. It does NOT modify the commercial flow, DB, payments, or email.

## To go live (founder decision, later)
Point the homepage at it: in `app/page.tsx`, re-export the premium-landing-v7 default + declare
indexable metadata (mirror the existing re-export pattern). That is the only switch.

## Rollback (instant, safe)
- Before going live: nothing to roll back — main is untouched; the route is noindex under /designs.
- After switching app/page.tsx: `git revert <switch-commit>` (or re-point app/page.tsx to the prior
  design). No data migration, no payment/email/DB state involved.
- Whole feature: the branch `feat/premium-landing-v7` is isolated; abandoning it changes nothing on main.

## Preconditions before merge
Confirm true production branch/SHA (provenance), create the Vercel Preview, run Lighthouse, and
smoke-test the hosted flow (see HOSTED_PREVIEW_QA.md, PRODUCTION_APPROVAL.md).

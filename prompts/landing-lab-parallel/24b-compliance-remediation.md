You are performing a narrow RangeClarity compliance remediation pass.

Repository:
C:\Users\USER\Claude\Projects\RangeClarity

First read:
- AGENTS.md
- reports/landing-lab-parallel/FINAL_COMPLIANCE_REVIEW.md
- reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md
- reports/landing-lab-parallel/DECISION_AND_RISK_LOG.md

Goal:
Implement the exact corrections for blockers B1 and B2 and warnings W1, W2, and W3 from FINAL_COMPLIANCE_REVIEW.md.

Allowed runtime files only:
- app/beta/page.tsx
- app/beta/BetaSignupForm.tsx
- app/beta/free-access/page.tsx
- app/beta/free-access/FreeAccessForm.tsx
- lib/payments/plans.ts — public labels only
- app/designs/rangeclarity-clarity-gate-v1/page.tsx — MANUAL_STEPS/order copy only

Allowed report:
- reports/landing-lab-parallel/COMPLIANCE_REMEDIATION_REPORT.md

Required corrections:
1. Restore the complete Standard Beta entitlement:
   TradingView beta access after payment confirmation and review;
   setup guide;
   Beta Access Pack;
   10-Chart Attention Journal;
   state orientation;
   Private Beta Desk after review.

2. Private Beta Desk must not say “may receive”.
   It is included for paid beta after payment confirmation and manual review.
   It remains private, manually invited, and has no public invite.

3. Free Preview scope must be exact:
   preview notes;
   limited sample Report Card previews;
   product updates;
   lead capture only.
   No live TradingView access, invite-only indicator, checkout, trial, or Private Beta Desk.
   Remove broader terms such as docs, sample Report Cards, and walkthroughs.

4. Make the public operational sequence consistent:
   username/intake → hosted checkout → payment confirmation and review →
   manual TradingView grant and paid materials.

5. Normalize only the public labels in lib/payments/plans.ts:
   “Beta Access — Standard” → “Standard Beta”
   “Extended Access” → “Extended Beta”

6. Preserve:
   $0 / $29.90 / $49.90;
   plan IDs;
   both Lemon Squeezy checkout URLs;
   checkout/API/payment behavior;
   no monthly suffix.

7. Replace incomplete or romanticized timing copy with literal copy:
   access is granted manually after payment confirmation and review,
   typically within 24–48 hours during beta.

Hard prohibitions:
- Do not edit checkout URLs.
- Do not edit plan IDs.
- Do not edit API routes, payment logic, stores, database, email infrastructure,
  Pine files, packages, lockfiles, env files, tests, sitemap, robots, or deployment.
- Do not redesign the homepage.
- Do not stage, commit, push, merge, or deploy.
- Do not use git add -A.

Validation:
- npm.cmd run lint
- npm.cmd run typecheck
- rerun the literal-safe banned-string scan
- verify both paid query parameters display the correct public plan name and price

If the homepage MANUAL_STEPS order changes:
- regenerate and inspect the 1440, 430, and 390 implementation captures.

Write COMPLIANCE_REMEDIATION_REPORT.md containing:
- files changed
- exact corrections
- validation results
- remaining blockers
- explicit statement that fulfillment readiness B3 was not solved by this pass
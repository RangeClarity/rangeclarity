# RangeClarity Website Transformation - Fable Execution Spec

Purpose: guide a heavy but safe Fable website transformation sprint for a paid RC-1 beta marketing site.

Final target: a serious, premium, mobile-first, social-ready RangeClarity website that explains the paid beta journey and keeps the no-signal doctrine intact.

## Execution Model

Use a LangGraph-style state machine. Every state must write findings into the final Fable report before moving forward.

State schema:

```json
{
  "repo_lock": "pending|pass|fail",
  "dirty_worktree": [],
  "product_truth_loaded": false,
  "route_inventory": [],
  "copy_risks": [],
  "visual_risks": [],
  "implementation_scope": [],
  "changed_files": [],
  "qa_results": {},
  "marketing_scorecard": {},
  "final_status": "PASS_READY_FOR_CONTROLLED_MARKETING|PARTIAL_BLOCKERS_REMAIN|FAIL_UNSAFE_TO_MARKET"
}
```

## State Machine

### S0 - Repo Lock

Run:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Continue only if:

- root is `C:\Users\USER\Claude\Projects\RangeClarity`
- branch is `landing-mobile-cta-polish`
- latest Pine milestone remains visible in history

Gate: stop if wrong repo or branch.

### S1 - Inventory

Read current files in the allowed scope. Do not edit yet.

Inventory must answer:

- what route is live at `/`
- what route owns `/beta`
- where paid checkout starts
- where manual access is described
- where Free Preview / free access copy appears
- where Fox assets are used
- which routes are noindex

Gate: no implementation before inventory notes exist.

### S2 - Product Truth Normalization

Normalize copy around:

- RangeClarity answers "Does this chart deserve attention?"
- RC Score is permission, not prediction.
- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- Checkout hosted by Lemon Squeezy.
- TradingView access is granted manually after payment confirmation.
- Free Preview is preview/demo/lead capture only; no live TradingView access promise.
- No fake community links.

Gate: no visual polish before product truth copy is aligned.

### S3 - Visual System Direction

Apply "premium Fox, less shiny":

- restrained dark product UI
- small Fox badge in nav
- one atmospheric Fox hero image if useful
- RC dashboard card as the main proof object
- less neon, fewer glow stacks, fewer decorative cards
- no collectible or mascot lore

Gate: first viewport must include product proof, not only brand atmosphere.

### S4 - Homepage Transformation

Implement the live homepage as a paid beta marketing page:

1. Hero:
   - headline around chart attention / structure clarity
   - RC dashboard card visual
   - primary CTA to `/beta?plan=beta_29`
   - secondary CTA to Free Preview only if copy says no live access
   - manual access microcopy

2. Product proof:
   - Clarity Report Card: State / Missing Piece / Phase / Chase
   - no-signal manifesto
   - before/after chart noise section

3. Offer:
   - Standard Beta `$29.90`
   - Extended Beta `$49.90`
   - no `/mo` unless explicitly approved
   - no `$79 / 90 days`

4. Social-ready moments:
   - one screenshot-worthy doctrine line
   - one screenshot-worthy dashboard card
   - one clear paid path block

Gate: homepage must pass mobile and desktop first-viewport checks.

### S5 - Beta Funnel Transformation

Polish:

- `/beta`
- `BetaSignupForm`
- `/beta/onboarding`
- `/beta/tradingview-access`
- `/beta/faq`
- `/beta/free-access`
- `/tradingview-setup`

Required behavior:

- paid plan signup captures lead first, then opens/returns Lemon Squeezy checkout link
- success state explains manual access
- onboarding tells user what to do after payment
- Free Preview does not promise live indicator access
- FAQ answers payment/access/no-signal objections

Gate: a paid user can understand every step without guessing.

### S6 - Route Visibility and Metadata

Check:

- `/` indexable
- `/designs/**` noindex/internal
- `/indicator-guide/**` noindex unless approved
- beta support pages noindex unless approved
- sitemap lists only public routes
- metadata and OG image match the paid beta offer

Gate: no stale experimental route should be presented as production.

### S7 - Verification Loop

Run, report, and do not hide failures:

```powershell
npm run lint
npm run typecheck
npm run build
```

If a dev server is used for screenshots:

```powershell
npm run dev
```

Manual/visual QA viewports:

- 390x844
- 430x932
- 768x1024
- 1440x900
- 1920x1080

Routes:

- `/`
- `/beta`
- `/beta?plan=beta_29`
- `/beta?plan=pro_beta_49`
- `/beta/onboarding`
- `/beta/tradingview-access`
- `/beta/faq`
- `/beta/free-access`
- `/tradingview-setup`

Gate: QA results must be included in the final report.

### S8 - Handoff

Final Fable report must include:

- changed files
- untouched forbidden files
- copy risk scan result
- payment/access truth result
- mobile/desktop screenshot notes
- lint/typecheck/build results
- marketing readiness scorecard
- final status
- exact follow-up prompts:
  - `prompts/website-transformation/codex-post-fable-qa.md`
  - `prompts/website-transformation/antigravity-fable-visual-review.md`

## Multi-Agent Lanes

Fable should simulate these 20 lanes:

1. Product positioning
2. Fox brand maturity
3. Homepage conversion
4. Paid customer journey
5. Mobile-first UX
6. Desktop premium UX
7. Social visitor first impression
8. Metadata/Open Graph
9. Founder-led feedback loop
10. Beta offer clarity
11. Payment trust
12. Onboarding/access
13. FAQ/objections
14. Compliance/no-signal language
15. Visual system/components
16. Route visibility/noindex
17. Reference principles
18. Content/social hooks
19. Marketing readiness gate
20. Execution risk / file hygiene

Each lane must output:

- finding
- opportunity
- risk
- action taken or explicit defer

## Allowed Files

Primary allowed implementation files:

- `app/page.tsx`
- `app/layout.tsx`
- `app/opengraph-image.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `app/globals.css`
- `app/_components/TradingViewCTA.tsx`
- `app/beta/page.tsx`
- `app/beta/BetaSignupForm.tsx`
- `app/beta/beta.module.css`
- `app/beta/_components/BetaShell.tsx`
- `app/beta/onboarding/page.tsx`
- `app/beta/tradingview-access/page.tsx`
- `app/beta/faq/page.tsx`
- `app/beta/free-access/page.tsx`
- `app/beta/free-access/FreeAccessForm.tsx`
- `app/tradingview-setup/page.tsx`
- `app/tradingview-setup/tradingview-setup.module.css`
- `app/designs/rangeclarity-fox-brand-v1/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css`
- `app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx`
- `app/designs/premium-hero-range-command-v2/RangeCommandV2LowerSections.tsx`
- `app/designs/range-command-v2/data.ts`
- `app/designs/range-command-v2/_components/PricingSectionV2.tsx`
- `app/designs/range-command-v2/_components/FAQSectionV2.tsx`
- `app/designs/range-command-v2/_components/MockTradingViewChartV2.tsx`
- `app/designs/range-command-v2/v2.module.css`
- new shared UI files under `app/_components/` only if they reduce duplication

Read-only source-of-truth files:

- `lib/payments/plans.ts`
- `lib/payments/providers/manual.ts`
- `app/api/beta-checkout/route.ts`
- `app/api/beta-signup/route.ts`
- `app/api/admin/beta/route.ts`
- `app/api/admin/beta/grant/route.ts`

Asset files may be read but not replaced unless explicitly approved:

- `public/brand/fox-hero.png`
- `public/brand/fox-badge.png`
- `public/assets/rangeclarity-hero.png`

## Forbidden Files

- `pine/**`
- `RangeClarity_Core.pine`
- `pine/rangeclarity_ultimate_core.pine`
- `package.json`
- `package-lock.json`
- `pnpm-lock.yaml`
- `yarn.lock`
- `.env`
- `.env.*`
- `.claude/**`
- `docs/pine-dev-loop/**`
- `output/pine-dev-loop/**`
- `prompts/pine-dev-loop/**`
- `reports/pine-dev-loop/**`
- `app/api/admin/**` edits
- `app/api/beta-checkout/route.ts` edits
- `app/api/beta-signup/route.ts` edits
- `app/api/free-access/route.ts` edits
- `lib/payments/**` edits unless explicitly justified and reported
- `app/cowork/**`
- `app/ops/**`
- `app/command-center/**`

## Acceptance Criteria

1. Homepage explains the product as chart triage.
2. Homepage first viewport has product proof.
3. Pricing is `$29.90` and `$49.90`, no `$79 / 90 days`, no unapproved `/mo`.
4. Payment says hosted Lemon Squeezy checkout.
5. Access says manually granted after payment confirmation.
6. Free Preview does not promise live TradingView access.
7. No fake community/social links.
8. No forbidden trade-action language in marketing copy except explicit "does not" disclaimers.
9. Mobile layout has no clipped CTA/form/card text.
10. Desktop hierarchy feels premium and not shiny/noisy.
11. Internal experiments remain noindex or unlinked.
12. Admin fail-closed behavior remains unchanged.
13. Lint/typecheck/build attempted and reported.

## Final Status Definitions

- `PASS_READY_FOR_CONTROLLED_MARKETING`: all gates pass, no critical copy/funnel/QA blockers.
- `PARTIAL_BLOCKERS_REMAIN`: meaningful progress, but one or more non-dangerous blockers remain.
- `FAIL_UNSAFE_TO_MARKET`: Pine/package/API touched, payment/free-access truth broken, fake claims/links added, or build fails in a way that affects production.


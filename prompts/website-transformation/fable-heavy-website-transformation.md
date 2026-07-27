# /model fable

# MISSION: RangeClarity Website Transformation Sprint

Mode: IMPLEMENTATION, BUT SAFE AND CONTROLLED.

You are Fable. Execute a serious website transformation sprint for RangeClarity. This should be a multi-hour, product-aligned, mobile/desktop, conversion-ready implementation pass.

Do not commit. Do not push. Do not stage. Do not use `git add -A`. Do not install packages. Do not edit Pine. Do not edit package files. Do not invent fake links or claims.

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

Continue only if:

- repo root is `C:\Users\USER\Claude\Projects\RangeClarity`
- branch is `landing-mobile-cta-polish`

Latest committed Pine milestone expected:

`e0c4204 pine: add RC-1 beta triage indicator with diagnostics`

If repo or branch is wrong, stop.

## Product Truth

RangeClarity is a premium market-structure clarity product.

It answers:

`Does this chart deserve attention?`

It does not answer:

`Should I buy or sell?`

Core doctrine:

- RC Score is permission, not prediction.
- High scores must be rare.
- False confidence is the enemy.
- No buy/sell.
- No signals.
- No arrows.
- No targets.
- No profit promises.
- No financial advice.
- Clarity over noise.
- Simple chart. Complex engine.
- The product helps traders filter attention, not take trades.

Current product state:

- RC-1 Pine beta indicator exists.
- Dashboard Card v2 is visually approved.
- Patch D1 Missing-to-Clear diagnostic depth is approved.
- Essential mode: State / Missing Piece / Phase / Chase.
- Pro mode includes Limiter.
- AntiGravity approved D1.
- Codex post-patch review passed.
- Mac Pine validator passed: 0 errors / 0 warnings / 2 hints.
- TradingView manual QA remains source of truth.

Website goal:

Make the website feel like a serious paid beta product that can be marketed externally.

## Business Truth

Use this source of truth unless code proves a more recent explicit product decision:

1. Pricing:
   - Standard Beta: `$29.90`
   - Extended Beta: `$49.90`
   - Do not introduce `$79 / 90 days`.
   - Do not use app-facing `/mo` copy unless explicitly approved.

2. Payment:
   - Payment is completed through hosted Lemon Squeezy checkout.
   - TradingView access is granted manually after payment confirmation.
   - Setup/access instructions are sent after review.
   - Do not claim instant access.

3. Free Preview:
   - Free Preview is preview/demo/lead capture only.
   - It does not promise live TradingView access.
   - Do not promise 7-day live access unless explicitly approved.

4. Admin:
   - Admin routes must fail closed if admin token env is missing.
   - No hardcoded default token.
   - Do not edit admin API routes unless explicitly requested.

5. Community:
   - Do not invent Discord/X/Telegram links.
   - If no real links exist, use founder-led beta feedback loop copy.
   - Safe placeholder: "Community links open after the first beta cohort" or "Founder-led feedback loop - invite-only during beta."

## Design Direction

Use "premium Fox, less shiny":

- Keep Fox as a restrained brand signal.
- Use `public/brand/fox-hero.png` as atmosphere only if it supports product clarity.
- Use `public/brand/fox-badge.png` small in nav/social, not as the main credibility object.
- Make the RC dashboard card the proof object.
- Reduce neon, glow, shiny card stacks, and collectible/meme styling.
- Avoid NFT-like, mascot-lore, toy-like, or hype-heavy presentation.
- Use quiet dark premium surfaces, tight hierarchy, restrained accents, and clear copy.

Hero must communicate:

- RangeClarity
- Does this chart deserve attention?
- No signals. No noise. Just structure.
- Paid beta access
- Manual TradingView access after payment confirmation
- Product proof card: State / Missing Piece / Phase / Chase

## Current Code Context To Inspect

Read before editing:

- `app/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css`
- `app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx`
- `app/designs/premium-hero-range-command-v2/RangeCommandV2LowerSections.tsx`
- `app/designs/range-command-v2/data.ts`
- `app/designs/range-command-v2/_components/PricingSectionV2.tsx`
- `app/designs/range-command-v2/_components/FAQSectionV2.tsx`
- `app/designs/range-command-v2/v2.module.css`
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
- `app/layout.tsx`
- `app/opengraph-image.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `lib/payments/plans.ts`
- `lib/payments/providers/manual.ts`
- `app/api/beta-checkout/route.ts`
- `app/api/beta-signup/route.ts`
- `app/api/admin/beta/route.ts`
- `app/api/admin/beta/grant/route.ts`

## LangGraph-Style Execution State

Maintain this state mentally and include it in your final report:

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

## Multi-Agent Lanes

Simulate 20 lanes. Each lane must produce finding, opportunity, risk, and action/defer in the final report.

1. Product Positioning
2. Fox Brand Direction
3. Homepage Conversion
4. Paid Customer Journey
5. Mobile-First Experience
6. Desktop Premium Experience
7. Social Media Readiness
8. Share / Metadata / Open Graph
9. Community / Feedback Loop
10. Beta Offer
11. Payment Trust
12. Onboarding / Access
13. FAQ / Objections
14. Compliance / No-Signal
15. Visual System
16. Route Visibility
17. Competitive / Reference Principles
18. Content / Social Hooks
19. Marketing Readiness Gate
20. Execution Risk

## Implementation Passes

### Pass 1 - Inventory and Scope Freeze

Do not edit until inventory is done.

Confirm:

- live homepage route
- beta route
- paid checkout route
- source of pricing truth
- all places that mention Free Preview / 7-Day Free Access
- all places that mention community
- all stale pricing or `/mo` copy
- all trade-action language in live-facing routes
- all route metadata/noindex states

Then freeze your exact edit list.

### Pass 2 - Homepage Transformation

Transform the live homepage into a real paid beta product page.

Required sections:

1. First viewport:
   - premium Fox/brand signal
   - product headline around chart attention
   - primary paid beta CTA
   - secondary safe Free Preview CTA, only if no live access promise
   - manual access microcopy
   - RC dashboard card proof: State / Missing Piece / Phase / Chase

2. Clarity Report Card:
   - State
   - Missing Piece
   - Phase
   - Chase
   - explain that the card filters attention, not trades

3. Before/After Chart Noise:
   - noisy chart tools vs RangeClarity calm triage
   - no performance claims

4. No Signals Manifesto:
   - no signals
   - no arrows
   - no targets
   - no win rates
   - no profit promises
   - RC Score is permission, not prediction

5. Paid Beta Offer:
   - Standard Beta `$29.90`
   - Extended Beta `$49.90`
   - Lemon Squeezy checkout
   - manual TradingView access after confirmation

6. Founder-led Feedback Loop:
   - invite-only beta
   - users can influence product direction
   - no fake community links

7. Final CTA:
   - one clear paid beta CTA
   - one safe preview CTA
   - access timing plainly stated

### Pass 3 - Beta Funnel Polish

Polish without changing backend behavior:

- `/beta`
- `BetaSignupForm`
- `/beta/onboarding`
- `/beta/tradingview-access`
- `/beta/faq`
- `/beta/free-access`
- `/tradingview-setup`

Required:

- payment path is coherent
- paid plans open or return Lemon Squeezy checkout
- TradingView access is manual after payment confirmation
- Free Preview does not promise live access
- success state does not imply access before payment confirmation
- onboarding tells users what happens after payment
- FAQ answers major objections

### Pass 4 - Metadata and Route Visibility

Update:

- `app/layout.tsx` metadata if needed
- homepage metadata if needed
- `app/opengraph-image.tsx`
- `app/robots.ts`
- `app/sitemap.ts`

Rules:

- `/` is public and indexable.
- `/designs/**` stays noindex/internal.
- support/beta docs remain noindex unless explicitly approved.
- sitemap should not include experimental/internal routes.
- OG title/description/image must match product truth.

### Pass 5 - Mobile and Desktop QA

Review these widths:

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

Check:

- no clipped text
- no CTA overlap
- sticky CTA does not cover important content
- first viewport has product proof
- paid path is clear
- Free Preview copy is safe
- FAQ readable
- desktop hierarchy feels premium

## Allowed Files

You may edit only:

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

Read-only truth files:

- `lib/payments/plans.ts`
- `lib/payments/providers/manual.ts`
- `app/api/beta-checkout/route.ts`
- `app/api/beta-signup/route.ts`
- `app/api/admin/beta/route.ts`
- `app/api/admin/beta/grant/route.ts`

## Forbidden Files

Do not edit:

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
- `app/api/admin/**`
- `app/api/beta-checkout/route.ts`
- `app/api/beta-signup/route.ts`
- `app/api/free-access/route.ts`
- `lib/payments/**` unless explicitly justified and reported
- `app/cowork/**`
- `app/ops/**`
- `app/command-center/**`

## Forbidden Claims and Copy

Do not add:

- buy/sell recommendations
- long/short instructions
- entry/exit instructions
- targets
- stop-loss instructions
- arrows/signals
- win rates
- profit promises
- prediction claims
- "instant access"
- unverified community links
- fake testimonials
- fake user counts
- fake performance proof
- `$79 / 90 days`
- 7-day live TradingView access unless explicitly approved

Allowed only as negative disclaimers:

- "does not provide buy/sell signals"
- "not financial advice"
- "does not predict prices"
- "does not guarantee results"

## Verification Commands

Run and report:

```powershell
npm run lint
npm run typecheck
npm run build
```

If a dev server is needed for visual QA:

```powershell
npm run dev
```

Do not install dependencies. If a command fails because dependencies are missing, report it.

## Marketing Readiness Scorecard

Score 0-3:

1. Product positioning
2. Paid path clarity
3. Payment trust
4. Manual access clarity
5. Free Preview safety
6. No-signal compliance
7. Fox premium feel
8. Mobile first viewport
9. Desktop hierarchy
10. Social share readiness
11. FAQ objection handling
12. Route visibility hygiene

Final status:

- `PASS_READY_FOR_CONTROLLED_MARKETING`
- `PARTIAL_BLOCKERS_REMAIN`
- `FAIL_UNSAFE_TO_MARKET`

## Handoff Prompts

After implementation, tell the user to run:

- Codex QA: `prompts/website-transformation/codex-post-fable-qa.md`
- AntiGravity visual review: `prompts/website-transformation/antigravity-fable-visual-review.md`

## Final Report Required

Return:

1. Final status
2. Repo lock result
3. Changed files
4. Forbidden files untouched?
5. Product truth changes
6. Homepage changes
7. Beta funnel changes
8. Metadata/social changes
9. Mobile QA notes
10. Desktop QA notes
11. Marketing readiness scorecard
12. Lint/typecheck/build results
13. Remaining blockers
14. Recommended commit scope
15. Confirmation: no commit/push/staging


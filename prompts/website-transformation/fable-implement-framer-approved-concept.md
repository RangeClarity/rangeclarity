# /model fable

# MISSION: Implement RangeClarity Framer-Approved Website Concept

Mode: IMPLEMENTATION WITH STRICT GUARDRAILS.

Do not commit. Do not push. Do not stage. Do not use `git add -A`. Do not install packages. Do not touch Pine. Do not touch package files.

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

## Source Inputs

Framer URL:

`https://specific-leadership-834272.framer.app/`

Screenshots folder, if available:

`C:\Users\USER\OneDrive\Desktop\RC_צםבלופד\`

Use screenshots and the implementation spec if the live Framer URL cannot be rendered.

Planning specs:

- `reports/website-transformation/framer-mockup-codex-review.md`
- `reports/website-transformation/framer-to-fable-implementation-spec.md`
- `output/website-transformation/framer-review.json`

## Product Doctrine

RangeClarity is a premium TradingView market-structure clarity product.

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
- No targets.
- No predictions.
- No profit promises.
- No financial advice.
- Clarity over noise.
- Simple chart. Complex engine.

## Business Truth

Must not break:

- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- Checkout is hosted by Lemon Squeezy.
- TradingView access is granted manually after payment confirmation and review.
- Free Preview is preview / product updates / lead capture only.
- Free Preview does not include live TradingView access.
- Do not promise 7-day live access.
- Do not promise instant access.
- Do not invent testimonials, community links, user counts, or performance results.

## AntiGravity Corrections To Apply

Preserve:

- 10-Chart Attention Test
- desaturated grid with most charts SKIP and only a few WATCH/CLEAR
- Noise vs Triage comparison
- monospace HUD typography
- dark panels and desaturated copy
- product dashboard card as strongest proof

Modify:

- Replace `$19/month` and `$39/month`.
- Use `Standard Beta - $29.90`.
- Use `Extended Beta - $49.90`.
- Do not use Pro Beta naming.
- Primary CTA label: `Get Beta Access`.
- Secondary CTA label: `See Free Preview`.
- Use clarity teal (`--accent #2fffd6`) for primary CTA.
- Reserve amber/orange/copper for WATCH/product-state accents only.
- Use `/brand/fox-badge.png` in nav if asset exists.
- Make manual access timeline visible before or near pricing.
- Remove Pro Limiter/read-cap friction from hero.
- Compress mobile spacing and grid density.

Reject:

- 7-Day Free Access copy.
- live trial access.
- instant access language.
- fake links/claims.
- orange/amber primary CTA.
- foreground mascot/crypto/NFT style.

## Allowed Files

You may edit:

- `app/page.tsx`
- `app/layout.tsx`
- `app/opengraph-image.tsx`
- `app/robots.ts`
- `app/sitemap.ts`
- `app/globals.css`
- `app/_components/TradingViewCTA.tsx`
- `app/designs/rangeclarity-fox-brand-v1/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css`
- `app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx`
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
- new shared components under `app/_components/` only if they reduce duplication

Read-only truth references:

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
- lockfiles
- `.env*`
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

## Implementation Passes

### Pass 1 - Inventory

Inspect before editing:

- live homepage route
- beta funnel pages
- pricing source in `lib/payments/plans.ts`
- current Free Preview / 7-Day Free Access copy
- current CTA labels
- style tokens in `app/globals.css`
- fox assets in `public/brand/`

Freeze exact files to edit.

### Pass 2 - Homepage Rebuild

Rebuild homepage around Framer-approved section order:

1. Hero
2. How It Works
3. One Read / Report Card Anatomy
4. 10-Chart Attention Test
5. Noise vs Triage
6. No-Signals Manifesto
7. Access Pipeline
8. Beta Pricing
9. Founder-Led Beta Feedback Loop
10. FAQ
11. Final CTA

Hero:

- headline: `Does this chart deserve attention?`
- product dashboard card with State / Missing Piece / Phase / Chase
- no Pro Limiter in hero
- primary CTA `Get Beta Access`
- secondary CTA `See Free Preview`
- manual access microcopy

### Pass 3 - Beta Funnel Alignment

Align:

- `/beta`
- signup form labels and success state
- onboarding
- tradingview-access
- FAQ
- free-access / Free Preview page
- tradingview setup

Correct all stale 7-day live-access or instant-access implications.

### Pass 4 - Visual System

Apply:

- flat obsidian/dark navy base
- desaturated borders
- clarity teal primary CTA
- amber only for WATCH/state accents
- fox badge in nav
- no neon/glow/crypto/NFT energy
- no mascot foreground hero

### Pass 5 - Metadata / Route Visibility

Update:

- metadata/OG image if needed
- robots/sitemap only if needed

Keep internal/experimental routes noindex.

### Pass 6 - Verification

Run and report:

```powershell
npm run lint
npm run typecheck
npm run build
```

If using dev server for QA:

```powershell
npm run dev
```

Responsive QA:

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

## Acceptance Gates

Success requires:

1. Pine untouched.
2. Package files untouched.
3. No admin/payment API behavior drift.
4. Pricing corrected.
5. Free Preview does not promise live access.
6. Manual access pipeline visible.
7. Primary CTA is teal and says Get Beta Access.
8. Fox badge used in nav.
9. 10-Chart Attention Test preserved.
10. Noise vs Triage preserved.
11. No-Signals Manifesto preserved.
12. Mobile first viewport passes.
13. Lint/typecheck/build attempted and reported.

## Final Report

Return:

1. Final status
2. Repo lock result
3. Changed files
4. Forbidden files untouched?
5. Framer sections implemented
6. Business-truth corrections
7. CTA/color corrections
8. Access pipeline implementation
9. Mobile QA notes
10. Desktop QA notes
11. Verification results
12. Remaining blockers
13. Recommended commit scope
14. Confirmation: no commit/push/staging


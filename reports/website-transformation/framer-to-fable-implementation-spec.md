# Framer To Fable Implementation Spec

Goal: rebuild the approved Framer design direction inside the real Next.js RangeClarity website, with business-truth and compliance corrections.

Mode for Fable: implementation, but scoped and guarded. No Pine. No package files. No commits/pushes/staging.

## Design Source Of Truth

Use the Framer mockup as the visual base:

- dark terminal layout
- monospace HUD labels
- product card as proof
- 10-chart attention grid
- Noise vs Triage comparison
- No-Signals Manifesto
- three-card pricing layout
- restrained premium surfaces

Do not copy:

- wrong pricing
- "Pro" naming
- amber/orange primary CTA
- generic RC square nav mark
- 7-day live access copy
- "instant" or too-fast access promises
- Pro Limiter in the hero

## Main Routes To Implement

Primary:

- `app/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css`
- `app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx`

Beta funnel:

- `app/beta/page.tsx`
- `app/beta/BetaSignupForm.tsx`
- `app/beta/beta.module.css`
- `app/beta/onboarding/page.tsx`
- `app/beta/tradingview-access/page.tsx`
- `app/beta/faq/page.tsx`
- `app/beta/free-access/page.tsx`
- `app/beta/free-access/FreeAccessForm.tsx`
- `app/tradingview-setup/page.tsx`

Metadata and visibility:

- `app/layout.tsx`
- `app/opengraph-image.tsx`
- `app/robots.ts`
- `app/sitemap.ts`

Read-only truth references:

- `lib/payments/plans.ts`
- `lib/payments/providers/manual.ts`
- `app/api/beta-checkout/route.ts`
- `app/api/beta-signup/route.ts`
- `app/api/admin/beta/route.ts`
- `app/api/admin/beta/grant/route.ts`

## Suggested Shared Components

Create or reuse components where it reduces duplication:

- `PageShell`
- `HeroProductCard`
- `AttentionTestGrid`
- `NoiseVsTriage`
- `ReportCardAnatomy`
- `NoSignalsManifesto`
- `AccessPipeline`
- `BetaPricingCards`
- `FounderFeedbackLoop`
- `FAQBlock`
- `FinalCTA`
- `DisclaimerBlock`

Keep component props simple. This is a marketing site, not an overbuilt app framework.

## Canonical Section Order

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

## Section Specs

### 1. Hero

Headline:

`Does this chart deserve attention?`

Supporting copy:

`RangeClarity reads a chart and tells you whether it earns your focus. It gives attention context - never entries, exits, targets, or trade instructions.`

Hero card:

- title: `RC - Report Card`
- example ticker/timeframe
- rows:
  - State: Watch
  - Missing Piece: Volume confirmation
  - Phase: Late expansion
  - Chase: Elevated

Do not include Pro Limiter in hero.

Primary CTA:

- `Get Beta Access`
- href: `/beta?plan=beta_29`
- filled clarity teal

Secondary CTA:

- `See Free Preview`
- href: `/beta?plan=free_preview` or `/beta/free-access` only if page is rewritten as Free Preview
- ghost/outline

Microcopy:

`Free Preview is not live chart access. TradingView access is granted manually after payment confirmation.`

### 2. How It Works

Use the Framer three-step idea:

1. Open a chart
2. Get the read
3. Decide with context

Correct copy:

- "Open a TradingView chart" rather than "Drop in a chart"
- "RangeClarity returns one Report Card: State, Missing Piece, Phase, and Chase."
- "You keep the decision. RangeClarity only tells you whether the chart has earned attention."

### 3. One Read / Report Card Anatomy

Preserve "One read. Four lines." and "Inside a Report Card."

Cards:

- State: The attention state: SKIP, WATCH, or CLEAR, always with a reason attached.
- Missing Piece: The condition the chart still needs before it earns attention.
- Phase: Where price sits inside its current structure.
- Chase: How stretched the current move already is.

Avoid "worth acting on"; use "earns attention" or "earns focus".

### 4. 10-Chart Attention Test

Preserve strongly.

Headline:

`The 10-chart attention test.`

Copy:

`Ten charts. One scan. Most do not earn a second look - and RangeClarity says why. A few earn WATCH. CLEAR stays rare.`

Grid:

- 10 compact cards
- majority SKIP
- 1-2 WATCH
- optional 0-1 CLEAR
- muted inactive cards, restrained accent on WATCH/CLEAR

No advice language. Do not imply the sample tickers are recommendations.

### 5. Noise vs Triage

Preserve.

Left:

- "Forty alerts before lunch."
- "Every candle treated as a signal."
- "Confidence you never asked for."
- "No reason attached to anything."

Right:

- "One verdict per chart."
- "A reason attached, every time."
- "Silence when nothing matters."
- "Context, never commands."

### 6. No-Signals Manifesto

Preserve and place before pricing.

Headline:

`Most tools want your attention. RangeClarity treats attention as scarce.`

Copy:

`RangeClarity will never tell you what to buy, what to sell, where to enter, where to exit, or what target to use. It answers one quieter question: is this chart worth looking at right now?`

Manifesto bullets:

- No entries.
- No exits.
- No targets.
- No predictions.
- No win-rate claims.
- No profit promises.
- RC Score is permission, not prediction.

### 7. Access Pipeline

Must be visible before or directly next to pricing.

Headline:

`How beta access actually works.`

Timeline:

1. Choose beta tier.
2. Complete hosted Lemon Squeezy checkout.
3. Submit exact TradingView username.
4. Manual access review and grant.
5. Setup instructions sent.

Required microcopy:

`TradingView access is not instant. Manual access is granted after payment confirmation and review.`

Optional soft line:

`During beta, manual access is typically reviewed within 24-48 hours.`

### 8. Beta Pricing

Cards:

Free Preview - `$0`

- preview/product updates/lead capture only
- no live TradingView access
- CTA: `See Free Preview`

Standard Beta - `$29.90`

- core beta access to RangeClarity
- hosted Lemon Squeezy checkout
- manual TradingView access after payment confirmation
- CTA: `Get Standard Beta`

Extended Beta - `$49.90`

- everything in Standard
- deeper setup guidance
- priority beta feedback
- earlier product iteration notes
- CTA: `Get Extended Beta`

No `/month` unless Dean explicitly approves. No `$19`. No `$39`. No Pro naming.

### 9. Founder-Led Beta Feedback Loop

Copy:

`During beta, access is intentionally manual so the founder can review setup quality, wording, and dashboard clarity with early users.`

Safe placeholder:

`Community links open after the first beta cohort.`

No fake Discord/X/Telegram links.

### 10. FAQ

Must answer:

- Is this a signal service?
- Does it tell me when to buy or sell?
- What is RC Score?
- What do SKIP, WATCH, and CLEAR mean?
- What happens after payment?
- Is TradingView access instant?
- How do I submit my TradingView username?
- What does beta include?
- What does Free Preview include?
- Is this financial advice?
- How do I give feedback?

### 11. Final CTA

Headline:

`Ready to filter charts with more discipline?`

Buttons:

- `Get Beta Access`
- `See Free Preview`

Microcopy:

`Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after payment confirmation and review.`

## Copy Corrections

Replace:

- `$19/month` -> `Standard Beta - $29.90`
- `$39/month` -> `Extended Beta - $49.90`
- `Pro` -> `Extended Beta`
- `See beta access` -> `Get Beta Access`
- `Start free` -> `See Free Preview`
- `Join Pro` -> `Get Extended Beta`
- `usually within a few hours` -> `manual access is granted after payment confirmation and review`
- `Drop in a chart` -> `Open a TradingView chart`
- `before it's worth acting on` -> `before it earns attention`

## Visual Rules

- Primary CTA: `--accent #2fffd6` clarity teal.
- Amber/orange/copper reserved for WATCH/state accents only.
- Use `public/brand/fox-badge.png` in nav.
- Fox hero/watermark optional, but subtle.
- No large foreground mascot.
- No neon glow, radial halos, or shiny gradients.
- Use flat obsidian/dark navy surfaces, solid borders, subtle dividers.
- Preserve monospace HUD text.
- Product card should look like a premium TradingView-adjacent dashboard.

## Mobile Rules

- First viewport at 390px shows headline, product card, primary CTA, manual access microcopy.
- 10-chart grid becomes compact 2-column cards or a clear stacked grid with no horizontal overflow.
- Pricing stacks Free Preview / Standard / Extended cleanly.
- Access Pipeline appears before pricing or near pricing on mobile.
- No sticky CTA covering content.
- No tiny mono labels below 10-11px.
- Tap targets at least 48px.
- Section padding compressed on mobile to avoid fatigue.

## Forbidden Changes

- Do not touch `pine/**`.
- Do not touch package files.
- Do not edit admin/payment API behavior unless explicitly approved.
- Do not invent community links.
- Do not invent testimonials.
- Do not invent user counts.
- Do not add performance results, profit charts, win rates, prediction claims, targets, entries, exits, or trading instructions.
- Do not promise instant access.
- Do not promise 7-day live access.

## Acceptance Criteria

Fable implementation passes only if:

1. Homepage matches the approved Framer design direction with corrections.
2. Pricing is Standard Beta `$29.90` and Extended Beta `$49.90`.
3. Free Preview is preview/lead capture only.
4. Manual access pipeline is visible before or near pricing.
5. Primary CTA is "Get Beta Access" and clarity teal.
6. Fox badge is used in nav if available.
7. Product card is central and no-signal compliant.
8. 10-Chart Attention Test is preserved.
9. Noise vs Triage is preserved.
10. No-Signals Manifesto is preserved.
11. No Pine/package/admin/payment API drift.
12. Lint, typecheck, build attempted and reported.


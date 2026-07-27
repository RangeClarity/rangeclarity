# Final Redesign Execution Spec

## Objective

Implement the latest RangeClarity Framer v2 / AntiGravity website direction in the Next.js repo, while fixing known website truth blockers and preserving all product/business constraints.

This is not a Pine task. Do not touch Pine.

## Final Direction

Use Direction E as the master structure:

> Most charts do not deserve attention today.

The first viewport should show the attention-scan idea, not a generic SaaS hero. The visitor should understand the product before reading a long paragraph: RangeClarity is valuable because it says no often.

Blend in Direction A as the design system:
- premium market terminal
- sharp and clinical
- quiet high-density data moments
- dry borders
- command-style CTAs
- no hacker theme
- no shiny fintech glow

## Design Target From Latest Screenshots

Preserve these screenshot moments:
- Hero: nav, headline, CMD+B CTA, PREVIEW CTA, right-side attention scan, lower report card.
- Product Proof: "One read. Four lines." with Report Card and four definitions.
- 10-Chart Attention Test: ten terminal tiles, mostly SKIP, two WATCH, zero CLEAR.
- Noise vs Clarity: split panel with usual scanner vs RangeClarity.
- No-Signals Doctrine: centered manifesto with "RC Score is permission, not prediction."
- Manual Access: six-step pipeline, explicit not-instant language.
- Pricing: Free Preview / Standard Beta / Extended Beta with exact prices.
- Founder-Led Beta: human note without fake community links.

## Visual System

Use:
- near-black obsidian base
- solid panel backgrounds
- 1px solid borders, e.g. `#1E2330`
- sharp corners: 0px, 2px, or 4px
- strong negative space
- asymmetric hero composition
- monospace labels and data
- heavy grotesque or strict editorial headline
- teal only for conversion/action triggers
- amber only for WATCH/status semantics

Avoid:
- large rounded SaaS cards
- glossy gradients
- glow borders
- teal decorative bleed
- cartoon fox
- crypto/NFT energy
- generic testimonial sections
- full-page terminal gimmick
- "developer dashboard" feel

## Product And Business Truth

Required:
- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- Free Preview: `$0`, preview/product updates/lead capture only
- Checkout is hosted by Lemon Squeezy
- TradingView access is granted manually after payment confirmation and review
- Free Preview is not live TradingView access
- Free Preview does not include invite-only indicator access

Forbidden:
- `$19`
- `$39` as pricing
- `$29/mo`
- `$49/mo`
- `Pro Beta` in public-facing copy
- `7-Day Free Access`
- instant access claims
- live trial access claims
- fake community links
- fake testimonials
- fake user counts
- performance results
- win-rate claims
- profit promises

## Implementation Phases

### Phase 1: Blocker Cleanup First

Fix stale Free Preview email copy in:
- `lib/notifyAdminEmail.ts`

Required changes:
- Replace "7-Day Free Access" with "Free Preview".
- Remove "Your 7-day access begins..." from Free Preview user emails.
- Remove admin instruction to manually add Free Preview users to TradingView.
- Free Preview admin email should say lead/product-update capture only, no indicator access.
- Free Preview user confirmation should say docs/sample Report Cards/product updates, no live TradingView access.

Check:
- `rg -n -i "7-Day Free Access|7-day access|live trial|instant access" app lib`

### Phase 2: StickyCtaBar Decision

Current risk:
- `app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx` is unimported and references CSS classes that do not exist.

Recommended path:
- Delete `StickyCtaBar.tsx` if no import exists.
- Do not add a sticky CTA unless mobile screenshots show it is needed.
- If a sticky CTA is reintroduced, create matching CSS, ensure it does not cover content, and keep it mobile-only.

### Phase 3: Homepage Redesign

Primary files:
- `app/designs/rangeclarity-fox-brand-v1/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css`
- `app/page.tsx` only if the re-export needs verification

Hero acceptance:
- Headline: `Most charts do not deserve attention today.`
- Eyebrow: `RC Score - permission, not prediction` or equivalent.
- Right side: attention scan with 10 charts, 8 SKIP, 2 WATCH, 0 CLEAR.
- Report card below or near scan with State / Missing Piece / Phase / Chase.
- Primary CTA: `[CMD+B] Get Beta Access`
- Secondary CTA: `[PREVIEW] See Free Preview`
- Microcopy: `Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after payment confirmation and review.`

### Phase 4: Product Proof

Section:
- "One read. Four lines."
- Report Card with State / Missing Piece / Phase / Chase.
- Definitions of each field.

Avoid:
- "worth acting on"
- "call"
- "signal"

Use:
- "earns attention"
- "attention state"
- "reason attached"

### Phase 5: 10-Chart Attention Test

Show:
- ten charts
- mostly SKIP
- two WATCH
- zero CLEAR or CLEAR rare
- disclaimer: illustrative chart-state examples only, not trading recommendations

### Phase 6: Noise vs Clarity

Left:
- "40 alerts before lunch."
- "Every candle treated as urgent."
- "Confidence you never asked for."
- "No reason attached to anything."

Right:
- "One verdict per chart."
- "A reason attached, every time."
- "Silence when nothing matters."
- "Context, never commands."
- "Structure before attention."

Do not put live-facing buy/sell text here except in explicit anti-signal context. If showing "BUY / SELL" as critique, make it muted and clearly part of "the usual scanner" rejection.

### Phase 7: No-Signals Doctrine

Copy:
- No entries
- No exits
- No targets
- No predictions
- No win-rate claims
- No profit promises
- RC Score is permission, not prediction.

This should be one of the most screenshot-ready sections.

### Phase 8: Access Pipeline And Pricing

Access:
1. Choose beta tier.
2. Submit exact TradingView username.
3. Complete hosted Lemon Squeezy checkout.
4. Payment is confirmed.
5. TradingView access is reviewed and granted manually.
6. Setup instructions are sent.

Pricing:
- Free Preview, `$0`, preview only, no live TradingView access, no invite-only indicator access
- Standard Beta, `$29.90`, core RC-1 beta access, hosted Lemon Squeezy checkout, manual TradingView access after review
- Extended Beta, `$49.90`, everything in Standard, priority beta feedback, deeper setup guidance, earlier iteration notes

### Phase 9: Beta Funnel Pages

Review and align:
- `app/beta/page.tsx`
- `app/beta/BetaSignupForm.tsx`
- `app/beta/_components/BetaShell.tsx`
- `app/beta/beta.module.css`
- `app/beta/free-access/page.tsx`
- `app/beta/free-access/FreeAccessForm.tsx`
- `app/beta/onboarding/page.tsx`
- `app/beta/tradingview-access/page.tsx`
- `app/beta/faq/page.tsx`
- `app/tradingview-setup/page.tsx`

Acceptance:
- Free Preview success states never imply TradingView access.
- Paid success states point to Lemon Squeezy checkout and manual access after payment review.
- `/beta` anchors resolve to actual elements.
- Copy does not regress to 7-day language.

### Phase 10: Metadata And Social

Review:
- `app/layout.tsx`
- `app/opengraph-image.tsx`

Goal:
- Social card supports the new thesis: "Most charts do not deserve attention today" or "Does this chart deserve attention?"
- No profit, signal, performance, or false urgency claims.

## Mobile Acceptance

At 390px width:
- first viewport shows strong headline
- at least part of attention scan or report card is visible
- primary CTA is visible
- manual access microcopy is visible or immediately below fold
- no horizontal overflow
- no tiny unreadable monospace labels
- pricing stacks clearly
- no sticky CTA covers content

## Allowed Files

Allowed app files:
- `app/designs/rangeclarity-fox-brand-v1/page.tsx`
- `app/designs/rangeclarity-fox-brand-v1/foxBrandHero.module.css`
- `app/designs/rangeclarity-fox-brand-v1/StickyCtaBar.tsx` only to delete or fix dead code
- `app/page.tsx`
- `app/beta/page.tsx`
- `app/beta/BetaSignupForm.tsx`
- `app/beta/_components/BetaShell.tsx`
- `app/beta/beta.module.css`
- `app/beta/free-access/page.tsx`
- `app/beta/free-access/FreeAccessForm.tsx`
- `app/beta/onboarding/page.tsx`
- `app/beta/tradingview-access/page.tsx`
- `app/beta/faq/page.tsx`
- `app/tradingview-setup/page.tsx`
- `app/layout.tsx`
- `app/opengraph-image.tsx`
- `lib/notifyAdminEmail.ts`
- `lib/payments/providers/manual.ts` only if copy needs alignment, not behavior changes

Allowed read-only truth files:
- `lib/payments/plans.ts`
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
- `.env*`
- unrelated docs
- unrelated design routes unless explicitly needed to remove public stale copy

## Validation

Run and report:
- `git status --short`
- `git diff --name-status`
- `rg -n -i "\$19|\$39|7-Day Free Access|7-day|instant access|live trial|Pro Beta|win-rate|profit promise|performance result" app lib`
- `rg -n -i "buy|sell|entry|exit|target|signal|prediction" app/designs/rangeclarity-fox-brand-v1 app/beta app/tradingview-setup lib/notifyAdminEmail`
- `npm run lint`
- `npm run typecheck`
- `npm run build`

If typecheck/build fail because `@playwright/test` is missing, do not install packages and do not edit package files. Report it as a known package-level blocker requiring approval.

## Final Report Requirements

Report:
- files changed
- blockers fixed
- blockers remaining
- Pine touched? must be no
- package/env touched? must be no
- pricing/access truth status
- Free Preview truth status
- no-signal language status
- mobile/desktop QA status
- validation command results
- recommended commit split


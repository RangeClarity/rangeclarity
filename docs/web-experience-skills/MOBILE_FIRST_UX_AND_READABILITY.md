# Mobile-First UX And Readability

## Purpose

Make RangeClarity readable, compact, and premium on mobile before polishing desktop. Mobile must feel like a serious trader's pocket terminal, not a shrunken desktop dashboard.

## When To Use

Use this skill for any change involving the homepage hero, Clarity Gate, 10-chart scan, Noise vs Triage section, beta funnel cards, intake form, FAQ, or mobile spacing/type.

## What To Inspect

- `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/clarityGate.module.css`
- `app/designs/rangeclarity-clarity-gate-v1/components/GateStage.tsx`
- `app/beta/page.tsx`
- `app/beta/beta.module.css`
- `/`, `/beta`, `/beta/free-access`, `/beta/faq` at 375px, 390px, 430px, 768px, and desktop

## Implementation Principles

- Start at 390px wide, then scale up.
- Keep the 10-chart scan as one compact idea on mobile. It should not become a long vertical inventory.
- Prefer summary patterns: count bars, compact grouped rows, mini tiles, compressed terminal strips, or a single "7 skip / 2 watch / 1 clear" proof object.
- Raise important body copy above tiny UI-label scale.
- Preserve terminal-detail flavor, but do not make every sentence monospace, small, and faint.
- Put only one primary idea above the fold on mobile: attention filter, not every product proof.
- Keep CTAs visible, high contrast, and thumb-friendly.
- Avoid stacked card fatigue. If three desktop cards become three mobile cards, each card must earn its height.

## Pass Criteria

- A mobile user can understand the hero in under 10 seconds.
- The 10-chart scan fits as a compact UX moment without excessive scroll.
- Important explanatory text is readable without zooming.
- Tap targets are at least 44px high.
- No text overflows or cramped three-column selectors remain at 375px.
- Mobile sections feel intentionally composed, not merely stacked.

## Fail Criteria

- Repeated 0.6rem labels carry core meaning.
- Radar/scan content forces the user through many tiny rows.
- CTA buttons wrap awkwardly or compete with status chips.
- Mobile sections feel like screenshots of desktop panels.
- The page requires visual patience before the product idea lands.

## RangeClarity Examples

- Good: "7 SKIP / 2 WATCH / 1 CLEAR" as a compact verdict distribution.
- Good: one Report Card with State / Missing Piece / Phase / Chase in readable rows.
- Risky: ten individual ticker rows plus ten verdict rows on small screens.
- Risky: a dense fake chart with many labels that looks impressive on desktop but broken on mobile.

## Forbidden Moves

- Do not hide compliance truth to save space.
- Do not add swipe-only or hover-only information.
- Do not add sticky overlays that obscure form fields or CTAs.
- Do not introduce green/red trading semantics.
- Do not shrink text below readable size just to preserve desktop composition.

## Mobile Checks

- 375 x 812
- 390 x 844
- 430 x 932
- 768 x 1024

Check: first viewport, hero CTA, 10-chart scan, Noise vs Triage, pricing, beta form, and FAQ.

## Final Gate Questions

- What can a mobile visitor screenshot and understand immediately?
- What did we remove, compress, or combine for mobile?
- Does every mobile section have a clear job?
- Is any important text too faint or too small?
- Did we preserve product truth while reducing height?


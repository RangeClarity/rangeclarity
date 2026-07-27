# RangeClarity Framer Mockup - Codex Review

Status: PARTIAL review. Repo and branch verified. Live Framer URL responded once with HTTP 200, but rendered browser inspection was not available in this environment; visual review is based primarily on Dean's screenshots plus AntiGravity critique.

Framer URL: `https://specific-leadership-834272.framer.app/`

## Repo Lock Result

- `pwd`: `C:\Users\USER\Claude\Projects\RangeClarity`
- `git rev-parse --show-toplevel`: `C:/Users/USER/Claude/Projects/RangeClarity`
- `git branch --show-current`: `landing-mobile-cta-polish`
- `git log -1 --oneline`: `e0c4204 pine: add RC-1 beta triage indicator with diagnostics`
- `git status --short`: existing dirty app/payment files and untracked planning artifacts present; no files were staged or cleaned.

## Verdict

Framer concept verdict: Revise before implementation.

The Framer direction is strong enough to be the design source of truth after corrections. The mockup captures the correct emotional lane: premium terminal, quiet density, no-signal seriousness, monospace HUD labels, and a product dashboard card that feels credible. It should not be copied literally. It needs business-truth corrections, access-pipeline reinforcement, CTA/color correction, and a few compliance copy edits before Fable rebuilds it in Next.js.

## Screenshot Review Summary

### Hero

What works:

- "Does this chart deserve attention?" is the clearest positioning line so far.
- Product card is central, credible, and visually closer to the approved Pine dashboard than the current fox-heavy homepage.
- Dark terminal surface and mono labels feel trader-serious without guru energy.

What needs correction:

- CTA says "See beta access"; use "Get Beta Access".
- Secondary CTA says "See a sample read"; acceptable as a tertiary concept, but the approved secondary CTA should be "See Free Preview".
- Hero card includes "Pro Limiter - 3 of 5 reads used today". That creates premature pricing/limit friction. Remove from hero; put limiter/plan caps only in pricing or details.
- Microcopy correctly says Free Preview is not live chart access and manual access follows payment confirmation. Preserve and strengthen this.

### How It Works

What works:

- "Three steps. No noise." is excellent.
- The three columns are direct and calm.
- "You keep the decision" supports no-signal doctrine.

What needs correction:

- "Drop in a chart" may imply an app upload workflow. For TradingView, say "Open a TradingView chart" or "Add RangeClarity to a chart".
- Add explicit manual access pipeline near pricing, because this section explains product use, not paid fulfillment.

### Inside A Report Card / Clarity Report Card

What works:

- The card and anatomy section are high value.
- State / Missing Piece / Phase / Chase is exactly the approved Essential read.
- "One read. Four lines." is a strong social-ready line.

What needs correction:

- The copy "before it's worth acting on" is too close to trade-action language. Use "before it earns attention" or "before the read is cleaner."
- "Watch or Skip" is fine when framed as attention state, not trade instruction.
- Keep Pro Limiter out of the hero; if used, define it as a plan/read cap or Pro diagnostic, not as product proof.

### 10-Chart Attention Test

What works:

- This is the strongest acquisition concept.
- The desaturated grid makes "high clarity is rare" visible.
- Most cards are SKIP; only a few are WATCH. That demonstrates discipline.
- It is social-ready and easy to screenshot.

What needs correction:

- Make sure cards do not become stock picks or recommendations.
- Use "attention" language, not trade quality language.
- Use "Most charts do not deserve attention today" carefully as attention filtering, not advice.

### Noise vs Triage

What works:

- Clear contrast between scanner overload and RangeClarity's calm read.
- "Context, never commands" is product-right.
- Static side-by-side is better than a complex interaction.

What needs correction:

- Preserve this as a simple section; do not add animated sliders unless trivial and accessible.

### No-Signals Manifesto

What works:

- Strong trust section.
- The line "attention is the scarce thing" is excellent.
- It turns no-signal doctrine into a marketing asset.

What needs correction:

- It currently says "buy, sell, or where to place a stop." This is acceptable in a negative disclaimer context, but the Fable implementation should keep it clearly inside the manifesto and avoid repeating trade-action words elsewhere.

### Pricing

What works:

- Three-card structure is clear.
- Free Preview is correctly described as "not live chart access."
- Invite-based note works.

What fails:

- Prices are wrong: `$19 / month` and `$39 / month`.
- Names are wrong: "Beta" and "Pro".
- Approved truth is Standard Beta `$29.90` and Extended Beta `$49.90`.
- CTA "Join Pro" must not rename Extended Beta to Pro Beta.
- Footnote says "usually within a few hours"; this risks overpromising.
- CTA button is amber/orange, which collides with WATCH-state semantics.

Required correction:

- Free Preview - `$0`, preview/product updates/lead capture only, no live TradingView access.
- Standard Beta - `$29.90`, core beta access.
- Extended Beta - `$49.90`, deeper setup guidance / priority beta feedback / earlier product iteration notes.
- Microcopy: "Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after payment confirmation and review."
- Optional soft timing only: "During beta, manual access is typically reviewed within 24-48 hours."

## AntiGravity Critique Synthesis

AntiGravity was right to call for revision before implementation. The concept has the right visual and product bones, but conversion safety depends on fixing:

- pricing values
- plan names
- passive CTA copy
- amber CTA color
- missing manual access pipeline prominence
- missing fox badge in nav
- Pro Limiter friction in hero
- mobile density and vertical fatigue

AntiGravity's recommendation for "7-Day Free Access" is explicitly overridden by the current business truth. Use "See Free Preview".

## Product Fit

Fit is high after correction.

The mockup communicates chart triage more clearly than the current Next.js homepage. It is less shiny, less mascot-forward, and more product-led. The strongest product story is:

- Most charts are SKIP.
- Some earn WATCH.
- CLEAR is rare.
- Every state has a reason.
- The user keeps the decision.

This is exactly RangeClarity's no-signal posture.

## Business Truth Mismatches

Must correct:

- `$19/month` -> Standard Beta `$29.90`
- `$39/month` -> Extended Beta `$49.90`
- "Pro" -> "Extended Beta"
- "Start free" -> "See Free Preview" or "Join Free Preview"
- "usually within a few hours" -> "manual access is granted after payment confirmation and review"
- any "live access" Free Preview implication -> no live TradingView access
- generic RC square nav -> existing `/brand/fox-badge.png`

## Style Guide / Token Findings

Found:

- `docs/web/rangeclarity-web-style-guide.md`
- `public/brand/fox-badge.png`
- `public/brand/fox-hero.png`
- `app/globals.css` defines `--accent: #2fffd6`, `--bull`, `--bear`, `--warn`, `--mono`, dark background tokens.

Important: the existing style guide is partly stale. It still mentions 7-Day Free Access and `$29/mo` / `$49/mo`, which conflicts with this mission. Fable should use the current mission's business truth for pricing/access, while reusing the style guide's token and fox-badge guidance.

CTA color decision:

- Use `--accent #2fffd6` / clarity teal for primary CTAs.
- Reserve amber/orange/copper for WATCH state, report-card state highlights, or very restrained brand accents.
- Avoid amber as the primary conversion color.

## Visual Changes Required

- Replace RC square mark with `public/brand/fox-badge.png`.
- Keep fox subtle: nav mark/seal/watermark only.
- Preserve dark terminal surfaces and monospace labels.
- Use flat obsidian/navy panels with desaturated borders.
- Remove neon glow, radial halos, and shiny shadows.
- Primary CTA: clarity teal.
- Watch/state accent: restrained amber only.
- Remove Pro Limiter from hero product card.

## Conversion Changes Required

- Add a highly visible Access Pipeline before or directly adjacent to pricing.
- Explain the paid path in 5 steps:
  1. Choose beta tier.
  2. Complete hosted Lemon Squeezy checkout.
  3. Submit exact TradingView username.
  4. Manual access review and grant.
  5. Setup instructions sent.
- Make "Get Beta Access" the primary CTA everywhere.
- Make "See Free Preview" the secondary CTA.
- Put manual access microcopy under hero, pricing, signup success, and access page.

## Mobile Risks

- Pricing cards must stack and use approved pricing/names.
- 10-chart grid needs compression: 2 columns or horizontal-scroll-free compact cards.
- First viewport at 390px must include headline, product card, primary CTA, and manual access microcopy.
- Avoid sticky CTA covering pricing or access timeline.
- Keep Report Card rows readable; no tiny mono text.
- Reduce section padding on mobile to avoid vertical fatigue.

## Social-Ready Moments

Best screenshot sections:

1. Hero card + "Does this chart deserve attention?"
2. 10-Chart Attention Test.
3. Noise vs Triage.
4. "One read. Four lines."
5. No-Signals Manifesto.
6. "RC Score is permission, not prediction."

## Final Verdict

Review status: PARTIAL.

Framer design direction: Revise before implementation.

Use the Framer mockup as the base visual/source concept, not as final copy. Fable should rebuild this direction in Next.js with corrected prices, plan names, access pipeline, CTA system, fox badge, no Free Preview live-access promises, and strict no-signal compliance.


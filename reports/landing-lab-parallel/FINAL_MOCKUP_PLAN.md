# RangeClarity Final Mockup Plan

## Purpose

Build three comparable, responsive, non-runtime landing mockups before any homepage implementation. The comparison tests hierarchy, comprehension, desire, and premium feel—not three different products.

## Safe build location

Use only:

- `output/landing-lab-parallel/mockups/**`
- `output/landing-lab-parallel/mockup-screenshots/**`
- `reports/landing-lab-parallel/MOCKUP_BUILDER_REPORT.md`

The variants should be standalone static HTML/CSS/assets or equivalent non-runtime artifacts. Do not create or edit `app/**`, root routes, payment/API/Pine/package/env files, or production configuration.

## Shared truth across all variants

Every variant must use:

- the same $0 / $29.90 / $49.90 offer matrix;
- `Get Beta Access` and `See Free Preview`;
- manual TradingView access after payment confirmation and review, typically within 24–48 hours during beta;
- Free Preview with no live TradingView access, invite-only indicator access, checkout, trial, or Desk;
- Standard as the complete core beta;
- Extended as service/calibration depth only;
- a paid-only, manually invited Private Beta Desk with no public invite;
- current Milestone 1 before future concepts;
- an illustrative label on all scan distributions;
- `Instruction: None` or `Attention state. Not an instruction.` adjacent to high-risk state visuals.

Shared visual system:

- near-black nocturnal base;
- warm-ivory type and champagne-tinted surfaces for approachability;
- `#E8A13D` amber for conversion CTA, filter focus, CLEAR, and fox-eye detail;
- muted bronze for WATCH and desaturated gray for SKIP;
- optional muted indigo only on the Beta Desk surface;
- no teal/cyan identity, green/red state semantics, neon, market-direction cues, or glow above 8px.

## Required deliverables per variant

- Responsive mockup source.
- Desktop capture at 1440px wide.
- Mobile capture at 430px wide.
- Mobile capture at 390px wide.
- First-viewport crop for three-second testing.
- Full-page crop for sequence review.
- Short rationale: what changed, what stayed fixed, known risks.

## Variant 1 — Pain Gate

### Target user emotion

Immediate recognition and relief: “Yes—too many charts consume my focus, and this gives me permission to move on.”

### Hero copy

**Headline:** Stop wasting focus on noisy charts.

**Subheadline:** RangeClarity is a TradingView clarity layer that filters chart structure into one attention state — SKIP, WATCH, or CLEAR — with the reason attached.

**CTAs:** Get Beta Access / See Free Preview.

### Hero layout

Desktop uses a 42/58 copy-to-visual split. Copy stays compact on the left. The right side contains the largest proof object on the page.

Mobile uses copy → CTA pair → proof object. The verdict state and reason must remain legible without pinch zoom.

### Primary visual

Three connected modules:

1. grayscale noisy chart context;
2. geometric amber filter core;
3. WATCH verdict with `Participation unresolved`, neutral phase, chase context, and `Instruction: None`.

This is a conceptual review flow, not a claim that the product removes overlays.

### Section order

1. Pain hero + filter proof.
2. 10-chart scan.
3. Verdict anatomy.
4. State model.
5. Beta Access Pack.
6. Manual access + Desk.
7. Pricing.
8. Future roadmap.
9. Trust boundary.
10. FAQ.
11. Final CTA.

### Why it sells

- Names the pain before introducing product language.
- Makes the mechanism visible in the same screen.
- Lets the rest of the page prove the strictness and package.
- Creates the shortest path to a paid-beta CTA.

### Why it might fail

- The headline can feel generic if the chart/filter/verdict visual is small or decorative.
- “Noisy chart” can become literal visual clutter.
- A WATCH example may feel less exciting than CLEAR unless the reason card is designed as the intelligence payoff.

### Mobile requirements

- Hero copy no longer than one headline and one sentence.
- Both paths visible without an obstructive sticky bar.
- Input/filter/verdict modules stack into three short steps.
- No tiny chart labels or horizontal canvas overflow.

### AntiGravity must judge

- Does the first screen explain a TradingView attention filter in three seconds?
- Does WATCH feel valuable because of the reason—not disappointing?
- Is the primary CTA commercially obvious without making amber a “go” signal?
- Does the visual outweigh the text?

## Variant 2 — Scan Discipline

### Target user emotion

Selectivity and curiosity: “This is designed to say no to most charts.”

### Hero copy

**Headline:** Ten charts in. One earns attention.

**Subheadline:** RangeClarity filters a chart review into SKIP, WATCH, or CLEAR—with the reason attached. Some sessions produce no CLEAR at all.

**CTAs:** Get Beta Access / See Free Preview.

### Hero layout

Desktop places headline and CTAs above a wide 10-tile scan strip. State counts sit below the tiles, with the disclosure integrated into the strip.

Mobile uses a 2×5 tile grid with result chips below it. A second compact panel shows `ZERO CLEAR — VALID SESSION`.

### Primary visual

`ILLUSTRATIVE SESSION` label → ten neutral chart thumbnails → `SKIP × 7 / WATCH × 2 / CLEAR × 1` → companion zero-CLEAR state.

No tile is ranked, no subsequent bars are shown, and CLEAR receives no trophy, pulse, upward arrow, or celebratory animation.

### Section order

1. Scan hero.
2. Pain bridge: most charts have not earned equal focus.
3. Verdict anatomy.
4. State model.
5. Beta Access Pack.
6. Pricing.
7. Manual access + Desk.
8. Future roadmap.
9. Trust boundary.
10. FAQ.
11. Final CTA.

### Why it sells

- Demonstrates behavior instantly.
- Makes rarity concrete.
- Is naturally responsive and visually repeatable.
- Creates a strong campaign image for doctrine-safe product proof.

### Why it might fail

- `7 / 2 / 1` may be interpreted as a tested or expected rate.
- The product can look like a screener or ranking tool.
- “One earns attention” can overemphasize CLEAR if the zero-CLEAR state is secondary.

### Mobile requirements

- `ILLUSTRATIVE` appears in the component at every width.
- State counts remain text-first; color is secondary.
- Zero-CLEAR state is visible without a hidden interaction.
- CTA remains above long explanatory copy.

### AntiGravity must judge

- Does this look like attention triage rather than opportunity selection?
- Is the illustrative nature unmissable?
- Does the zero-CLEAR state feel credible and intentional?
- Does the hero explain the reason-attached mechanism, or only the distribution?

## Variant 3 — Reasoned Product

### Target user emotion

Product trust and premium intelligence: “This output is specific enough to understand, but it does not make a decision for me.”

### Hero copy

**Headline:** Not just a score. A verdict with a reason.

**Subheadline:** RangeClarity turns current chart structure into SKIP, WATCH, or CLEAR, then names what earned—or capped—attention.

**CTAs:** Get Beta Access / See Free Preview.

### Hero layout

Desktop uses a large Report Card as the central object, with a narrow copy column and a visible preview of the Beta Access Pack immediately below the fold.

Mobile places the state and Missing Piece first, followed by phase/chase context and `Instruction: None`. The pack preview follows immediately.

### Primary visual

One premium verdict card with:

- State: WATCH;
- Missing Piece: Participation unresolved;
- Phase: neutral approved label;
- Chase: neutral extension context;
- Instruction: None;
- illustrative attention-context label.

Below it, a four-card Beta Access Pack preview demonstrates what paid users receive now.

### Section order

1. Reasoned-verdict hero.
2. Beta Access Pack.
3. 10-chart scan.
4. State model.
5. Manual access + Desk.
6. Pricing.
7. Difference from additive indicator clutter.
8. Future roadmap.
9. Trust boundary.
10. FAQ.
11. Final CTA.

### Why it sells

- Makes the product feel real and inspectable.
- Gives premium visual weight to the reason, not only the state.
- Answers “what do I receive?” earlier than any other variant.
- Helps Extended materials feel like calibration depth rather than arbitrary extras.

### Why it might fail

- Product fields may require too much explanation in the first screen.
- Neutral phase/chase vocabulary can still feel internal.
- The pain may not be emotionally obvious enough.
- A highly polished card could look like a future web product rather than the current TradingView output.

### Mobile requirements

- State and reason above all secondary fields.
- Five rows maximum before the CTA or pack preview.
- Current product capture and stylized card must be labeled accurately.
- No accordion required to understand the output.

### AntiGravity must judge

- Can a skeptical trader understand every displayed field without a glossary?
- Does it feel like a current product rather than a future dashboard?
- Does the pack preview strengthen the purchase case?
- Is pain recognition strong enough to compete with Variant 1?

## Common scoring rule

Use the 15-item checklist in `output/landing-lab-parallel/DECISION_CHECKLIST.md`. Product comprehension and desire to click are tie-breakers. A doctrine blocker disqualifies the variant. Premium feel cannot rescue a variant that obscures current-vs-future truth or offer terms.

## Recommended expected winner

Variant 1 is the strategic recommendation. Variant 2 is the strongest proof-module source. Variant 3 is the strongest offer/product-detail source. The final implementation may borrow those lower-page modules only after the founder selects Variant 1's hero hierarchy.


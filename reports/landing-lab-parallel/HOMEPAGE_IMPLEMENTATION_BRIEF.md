# RangeClarity Homepage Implementation Brief

Brief version: **Pain Gate / Winner Freeze v1.0 / 2026-07-13**

## Authorization state

This brief freezes the implementation direction. It does **not** authorize implementation yet. Prompt 23 may run only after a separate explicit founder approval.

## Outcome

Implement Variant 1 — Pain Gate inside the existing Clarity Gate route. The page must make this understandable in the first viewport:

> RangeClarity is a TradingView attention filter that assigns SKIP, WATCH, or CLEAR with a reason. It helps decide whether a chart deserves more attention; it does not prescribe action.

Variant 3 contributes only the reason hierarchy and current-pack strip. Variant 2 contributes only the lower-page illustrative scan with a visible zero-CLEAR alternate.

## Exact runtime allowlist

Edit only:

- `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/clarityGate.module.css`

Create only:

- `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_REPORT.md`
- `output/landing-lab-parallel/implementation-screenshots/homepage-1440-first-viewport.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-1440-full.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-430-first-viewport.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-430-full.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-390-first-viewport.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-390-full.png`

No new component, asset, font, package, or dependency is approved. `app/page.tsx` is read-only.

## Exact routes and CTA labels

Use only the CTA labels `Get Beta Access` and `See Free Preview`.

- Nav, hero, final CTA, and Standard: `Get Beta Access` → `/beta?plan=beta_29`
- Extended: `Get Beta Access` → `/beta?plan=pro_beta_49`
- Free Preview: `See Free Preview` → `/beta/free-access`

Reuse these existing route patterns. Do not hard-code, inspect, or edit Lemon Squeezy checkout URLs.

## Frozen section map

### 1. Pain Gate hero

Desktop uses a 42/58 copy/proof split. Mobile orders copy, CTA pair, timing note, then proof.

- `TRADINGVIEW ATTENTION FILTER`
- `Stop wasting focus on noisy charts.`
- `RangeClarity is a TradingView clarity layer that filters chart structure into one attention state — SKIP, WATCH, or CLEAR — with the reason attached.`
- `One chart. One attention state. One reason.`
- `SKIP` / `WATCH` / `CLEAR`
- `Get Beta Access` / `See Free Preview`
- `Paid TradingView access is granted manually after payment confirmation and review, typically within 24–48 hours during beta.`

Do not include `See how it filters` or any third hero action.

Hero proof labels:

- Outer: `CONCEPTUAL REVIEW SEQUENCE · ILLUSTRATIVE PRODUCT VIEW`
- Safety: `ATTENTION CONTEXT ONLY · NOT AN INSTRUCTION.`
- Input: `CURRENT TRADINGVIEW CHART CONTEXT` / `REVIEW INPUT`
- Filter: `STRUCTURE FILTER`
- Verdict: `ATTENTION STATE` / `WATCH`
- Reason: `MISSING PIECE` / `Participation unresolved`
- State sentence: `Current chart structure has not earned a CLEAR attention state.`
- Metrics: `PHASE` / `Neutral context`; `CHASE CONTEXT` / `Extended from balance`; `INSTRUCTION` / `None`

Use a compact grayscale chart context. Do not show literal overlay removal, green/red bars, a later price path, direction, profit, ticker, or fake live-data chrome.

### 2. Refusal behavior

- `REFUSAL BEHAVIOR`
- `Ten charts in. Most attention filtered out.`
- `This illustrative session shows how equal screen space does not mean equal attention. A valid session may produce no CLEAR at all.`
- `ILLUSTRATIVE SESSION — NOT AN EXPECTED FREQUENCY`
- `ATTENTION STATE. NOT AN INSTRUCTION.`
- `SKIP × 7` / `WATCH × 2` / `CLEAR × 1`
- `ZERO CLEAR — VALID SESSION`
- `Illustrative alternate: SKIP × 8 / WATCH × 2 / CLEAR × 0`

Desktop uses a horizontal ten-tile strip. Mobile uses a visible 2×5 grid. The zero-CLEAR alternate requires no toggle or interaction.

### 3. Reasoned verdict + state boundaries

- `REPORT CARD`
- `Not just a score. A verdict with a reason.`
- `See the attention state, what is holding clarity back, and the current structural context in one compact Report Card.`
- `Some clarity is present, while one named component remains unresolved. This is attention context, not preparation for action.`

Use the same frozen Report Card fields as the hero, but give `Participation unresolved` greater visual weight than WATCH. Do not reproduce Variant 3's giant serif WATCH or dashboard shell.

Integrate the state/trust material in this section:

- `Three attention states. No commands.`
- `Each state describes whether the current structure deserves more attention. None predicts what price does next.`
- SKIP: `The current structure has not earned deeper attention.` / `It does not predict that price cannot move.`
- WATCH: `Some clarity is present; a named piece remains unresolved.` / `It is not a prompt to prepare for action.`
- CLEAR: `The current structure passed a strict attention threshold.` / `It is rare and is not an instruction.`
- `RC Score is permission for closer review, not prediction or action.`
- `CLEAR is rare by design. Some sessions produce none.`
- `No signals. No targets. No predictions.`

Do not create a separate trust-band section.

### 4. Current paid beta

Start with the Variant 3 component source:

- `Beta Access Pack · available now after manual review`
- `Standard is complete`

Then use:

- `A working TradingView beta, packaged for your first 10-chart review.`
- `Standard is the complete core beta. Extended adds calibration materials and deeper service, never different product logic or a better outcome.`

Current-value items, in order:

1. `TradingView Clarity Layer + setup guide`
2. `10-Chart Attention Journal`
3. `State orientation`
4. `Private Beta Desk after review`

Extended callout:

- `Extended depth`
- `Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.`

On mobile, order the four items Access → Learn → Review 10 → Ask product questions.

### 5. Manual access + Desk

- `MANUAL ACCESS`
- `Manual TradingView access, typically within 24–48 hours.`
- `After Lemon Squeezy checkout, payment confirmation, and review, RangeClarity grants TradingView access by hand and delivers the paid materials.`

Four steps:

1. `Hosted checkout` — `Complete payment through the existing Lemon Squeezy hosted checkout.`
2. `Username + intake` — `Provide the exact TradingView username and requested beta context.`
3. `Payment confirmation + review` — `Payment is confirmed and the access request is reviewed.`
4. `Manual access + materials` — `TradingView beta access and the paid materials are delivered after review.`

Desk card:

- `PAID-ONLY · MANUALLY INVITED AFTER REVIEW`
- `Private Beta Desk`
- `A Discord-backed onboarding, setup, product-feedback, and calibration space. It has no public invite.`
- `Access timing: typically within 24–48 hours during beta.`

Use muted indigo only on the Desk surface.

### 6. Access paths

- `ACCESS PATHS`
- `Preview the framework—or use the beta on your own TradingView charts.`
- `Paid checkout is hosted by Lemon Squeezy. TradingView access follows payment confirmation and manual review.`

**Free Preview — $0**

- `Preview notes, sample Report Cards, and product updates. Lead capture only.`
- `No live TradingView access. No invite-only indicator access. No Private Beta Desk. No checkout. No trial.`
- CTA: `See Free Preview`

**Standard Beta — $29.90**

- Marker: `STANDARD IS COMPLETE`
- `The complete core paid beta.`
- Include: TradingView beta access after payment confirmation and review; setup guide; Beta Access Pack; 10-Chart Attention Journal; state orientation; Private Beta Desk after review.
- `Extended materials are not required for complete core beta use.`
- CTA: `Get Beta Access`

**Extended Beta — $49.90**

- Marker: `SERVICE + CALIBRATION DEPTH`
- `Everything in Standard, plus deeper service and calibration materials.`
- Include: Sample Report Card Pack; Founder Calibration Notes; priority beta feedback review; deeper setup guidance; earlier product iteration notes.
- `No different product logic, market access, personalized market analysis, or outcome advantage.`
- CTA: `Get Beta Access`

Do not add a cadence/month suffix, `Most Popular`, different logic, access speed, or outcome benefit.

### 7. Current product / future direction

- `CURRENT PRODUCT / FUTURE DIRECTION`
- `The TradingView layer is the first part of a broader attention workflow.`
- `Only Milestone 1 is available in the current paid beta. Everything after it is a concept, not a current entitlement.`

Nodes:

1. `TradingView Clarity Layer + Beta Access Pack` — `AVAILABLE IN PAID BETA`
2. `Report Card Viewer` — `CONCEPT — NOT INCLUDED NOW`
3. `10-Chart Review Sessions` — `CONCEPT — NOT INCLUDED NOW`
4. `Calibration Library` — `CONCEPT — NOT INCLUDED NOW`
5. `Personal Triage Workflow` — `CONCEPT — NOT INCLUDED NOW`

End with `Concept scope and timing may change.` Future nodes are lower contrast. No dates, percentages, `coming soon`, or realistic current-data mockups.

### 8. Consolidated FAQ

Use exactly these eight rows and the answers in `MOCKUP_WINNER_SYNTHESIS.md`:

1. `What is RangeClarity?`
2. `What do the three states mean, and why can a session have no CLEAR?`
3. `What is in Free Preview?`
4. `What differs between Standard and Extended?`
5. `When is TradingView access granted?`
6. `What is the Private Beta Desk?`
7. `Are roadmap concepts included?`
8. `Does RangeClarity provide financial advice?`

Use accessible native disclosure behavior. Do not add new promises in answers.

### 9. Final CTA

- `ONE MORE STRICT FIRST PASS`
- `Give the next chart a stricter first pass.`
- `See one attention state and the reason attached—then keep the decision for yourself.`
- `Get Beta Access` / `See Free Preview`
- `Paid TradingView access is granted manually after payment confirmation and review, typically within 24–48 hours during beta.`
- Footer: `Attention context only · Not financial advice`

## Responsive freeze

### 1440px

- Hero copy/proof: 42/58.
- Proof is larger than explanatory copy.
- WATCH is bronze and subordinate to the reason.
- Scan: ten columns; Report Card: main card + boundary column; manual: four-step rail + Desk; pricing: three columns; roadmap: five nodes; FAQ: two columns.

### 430px

- 16px side gutters; no horizontal overflow.
- Hero order is fixed: category, headline, subheadline, state chips, two CTAs, timing note, proof.
- Input/filter/verdict stack vertically; the full verdict reaches the first viewport edge.
- Scan is 2×5 with visible zero-CLEAR alternate.
- Current pack, state cards, manual rail, pricing, roadmap, and FAQ stack vertically.

### 390px

- 12px side gutters; no horizontal overflow.
- Preserve both CTA paths and omit the tertiary link.
- Compress chart illustration height and connector spacing; do not shrink safety text.
- `WATCH`, `Participation unresolved`, and `Instruction: None` must all be visible in the first-viewport screenshot.
- Minimum 12px for labels/disclosures; minimum 13px for supporting, pricing, access, and roadmap copy.
- Tap targets are at least 44px high. Stack CTAs if two columns fail real-font comfort.

## Palette freeze

- Base `#0B0D10`; deep field `#07090B`.
- Raised graphite `#121519` / `#171A1F`; warm surface `#1B1814`.
- Ivory `#F4EDDF`; champagne `#E9DDC8`; muted copy `#AAA397` family.
- Amber `#E8A13D`: primary CTA, filter core, fox eyes, CLEAR key, current roadmap marker.
- Bronze `#AA7D4C`: WATCH and Extended service depth.
- Gray `#858A90`: SKIP.
- Indigo `#6F7191`: Private Beta Desk surface only.
- No teal/cyan, green/red, neon, amber-washed headings, celebratory CLEAR, or glow above 8px.

## Explicitly rejected

- Variant 2 as hero, `Ten charts in. One earns attention.` as hero copy, or any scan-first/ranking hierarchy.
- Variant 3's giant serif WATCH, dashboard-like hero shell, or serif typography across the page.
- The optional `See how it filters` hero link.
- The romantic manual headline `Reviewed by hand. Delivered as one clear start.`
- A separate trust section and repeated state/doctrine prose across hero, state section, trust band, FAQ, and final CTA.
- Literal chart-cleanup imagery.
- A brighter Extended tier that implies market advantage.
- A public Discord/Desk invitation, social proof, user counts, testimonials, urgency, scarcity, or roadmap dates.

## Acceptance gate

The implementation pass is successful only when:

- the repo lock passes and dirty overlap is safe;
- only the exact allowlist changes;
- all frozen copy, order, routes, prices, and labels match;
- desktop/430/390 captures exist at the exact allowed paths;
- 390px includes `Instruction: None` at the type floor;
- no capture has overflow, clipping, illegible labels, or obstructive sticky UI;
- Free Preview, Standard, Extended, manual timing, and future concepts remain unmistakable;
- accessibility semantics, visible focus, disclosure behavior, and 44px tap targets are preserved;
- lint, typecheck, and banned-string classification have no unresolved failure or public-risk hit; and
- the report hands the candidate to compliance and mobile QA without calling it production-ready.

## Hold conditions

Stop without broadening scope on wrong root/branch, unsafe dirty overlap, an out-of-allowlist requirement, frozen-file disagreement, route/offer drift, inability to meet the 390px instruction/type-floor gate, or validation failure. Do not stage, commit, push, deploy, reset, clean, or destructively roll back.

Public release remains held until the named paid artifacts and Desk workflow are operational, downstream review passes, and the founder separately approves release.

## Brief verdict

**WARN** — direction is fully frozen, but prompt 23 still requires explicit founder authorization and a fresh successful repo lock.

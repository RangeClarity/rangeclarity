# 23 — Implement the Founder-Selected Pain Gate Homepage

You are Claude Code acting as the RangeClarity Homepage Implementation Agent.

This prompt implements **Variant 1 — Pain Gate / Winner Freeze v1.0 / 2026-07-13**. Variant 3 is a component source only. Variant 2 is rejected as the hero and supplies only the lower-page illustrative scan.

Do not run this prompt until the founder explicitly approves homepage implementation. The current decision record approves synthesis only.

## Preconditions

Read completely:

1. `AGENTS.md`
2. `reports/landing-lab-parallel/MOCKUP_WINNER_SYNTHESIS.md`
3. `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_BRIEF.md`
4. `output/landing-lab-parallel/SELECTED_MOCKUP_DECISION.md`
5. `output/landing-lab-parallel/mockups/pain-gate.html`
6. `output/landing-lab-parallel/mockups/styles.css`
7. `output/landing-lab-parallel/mockup-screenshots/pain-gate-1440-first-viewport.png`
8. `output/landing-lab-parallel/mockup-screenshots/pain-gate-1440-full.png`
9. `output/landing-lab-parallel/mockup-screenshots/pain-gate-430-first-viewport.png`
10. `output/landing-lab-parallel/mockup-screenshots/pain-gate-430-full.png`
11. `output/landing-lab-parallel/mockup-screenshots/pain-gate-390-first-viewport.png`
12. `output/landing-lab-parallel/mockup-screenshots/pain-gate-390-full.png`
13. `app/page.tsx`
14. `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
15. `app/designs/rangeclarity-clarity-gate-v1/clarityGate.module.css`

Stop without editing if:

- explicit founder implementation approval is absent;
- any of the first four decision files is missing;
- the decision files disagree on the winner, copy, hierarchy, routes, or allowlist; or
- a required selected mockup/capture is missing.

AntiGravity's recommendation is evidence, not authorization. Winner synthesis is not authorization. Do not infer approval from the existence of this prompt.

## Repo lock

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -5 --oneline
```

Expected root: `C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch: `landing-mobile-cta-polish`

Stop on a mismatch or an incomplete lock. The one-pass shell-hang exception documented in prompt 22 does not carry forward.

Treat every existing dirty file as founder-owned. Both intended homepage files may already contain uncommitted work; inspect their diffs before editing and stop if the frozen implementation cannot preserve those changes safely.

## Mission

Implement exactly one uncommitted homepage candidate in the existing Clarity Gate architecture:

**Variant 1 — Pain Gate.**

The first viewport must connect this sequence without teaching an internal model first:

1. the pain of noisy chart review;
2. the TradingView attention-filter category;
3. SKIP / WATCH / CLEAR with a reason;
4. a conceptual chart-context → filter → reasoned WATCH proof; and
5. the exact paid/free CTA pair.

Do not make new strategic choices. Do not average the three mockups.

## Exact allowed files

Edit only these two runtime files:

- `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/clarityGate.module.css`

Create only this report:

- `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_REPORT.md`

Create only these captures:

- `output/landing-lab-parallel/implementation-screenshots/homepage-1440-first-viewport.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-1440-full.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-430-first-viewport.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-430-full.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-390-first-viewport.png`
- `output/landing-lab-parallel/implementation-screenshots/homepage-390-full.png`

Do not create a new runtime component, asset, font, or abstraction. If the frozen design cannot be implemented cleanly in the allowed pair, stop and request a file-scope decision.

## Architecture constraints

- `app/page.tsx` is read-only and must continue to define the homepage's indexable metadata.
- `app/page.tsx` must continue to re-export only the default component from the Clarity Gate design route.
- Never re-export the internal design route's noindex metadata.
- Do not edit root metadata, sitemap, robots, middleware, indexing behavior, or production route gating.
- Keep `/designs/**` production gating intact.
- Keep the existing geometric line-glyph `FoxSeal` identity. Do not restore the retired illustrated fox badge to live navigation.
- Reuse current navigation/footer structure when compatible with the freeze; do not perform a broad layout-system refactor.
- Reuse existing CTA destinations and routing patterns. Do not hard-code or edit checkout URLs.

## Exact CTA labels and routes

Only two public CTA labels are approved:

- `Get Beta Access`
- `See Free Preview`

Routes:

- Navigation, hero, final CTA, and Standard: `Get Beta Access` → `/beta?plan=beta_29`
- Extended: `Get Beta Access` → `/beta?plan=pro_beta_49`
- Free Preview: `See Free Preview` → `/beta/free-access`

The `pro_beta_49` query token is internal routing, not public tier copy. Do not rename it and do not expose old `Pro` naming in visible text.

Do not include `See how it filters`, `Get Extended Beta`, `Most Popular`, a direct Desk link, or any additional conversion label.

## Frozen section order

Implement exactly nine sections:

1. Pain Gate hero + conceptual chart/filter/reasoned WATCH proof.
2. Illustrative 10-chart refusal proof + visible zero-CLEAR alternate.
3. Reasoned Report Card + combined SKIP/WATCH/CLEAR and trust boundaries.
4. Current Beta Access Pack + Extended depth.
5. Literal manual-access process + Private Beta Desk boundary.
6. Free Preview / Standard / Extended access paths.
7. Current product / future direction roadmap.
8. Consolidated FAQ.
9. Final CTA + compact footer boundary.

Do not add a separate trust-band section, a separate pain essay, an additive-indicator-clutter section, a community section, or an extra feature grid.

## 1. Hero — exact content and anatomy

Visible copy:

- Eyebrow: `TRADINGVIEW ATTENTION FILTER`
- Headline: `Stop wasting focus on noisy charts.`
- Subheadline: `RangeClarity is a TradingView clarity layer that filters chart structure into one attention state — SKIP, WATCH, or CLEAR — with the reason attached.`
- Proof line: `One chart. One attention state. One reason.`
- State chips: `SKIP` / `WATCH` / `CLEAR`
- CTA pair: `Get Beta Access` / `See Free Preview`
- Timing note: `Paid TradingView access is granted manually after payment confirmation and review, typically within 24–48 hours during beta.`

Use one dominant three-part proof object.

Outer labels:

- `CONCEPTUAL REVIEW SEQUENCE · ILLUSTRATIVE PRODUCT VIEW`
- `ATTENTION CONTEXT ONLY · NOT AN INSTRUCTION.`

Input module:

- `CURRENT TRADINGVIEW CHART CONTEXT`
- `REVIEW INPUT`
- Neutral grayscale candles/structure only.

Filter module:

- `STRUCTURE FILTER`
- Small geometric amber fox-eye gate.

Verdict module:

- `ATTENTION STATE`
- `WATCH`
- `MISSING PIECE`
- `Participation unresolved`
- `Current chart structure has not earned a CLEAR attention state.`
- `PHASE` / `Neutral context`
- `CHASE CONTEXT` / `Extended from balance`
- `INSTRUCTION` / `None`

WATCH is muted bronze. Make `Participation unresolved` and `Instruction: None` at least as readable as WATCH. The proof is a conceptual review sequence; it must not imply that RangeClarity literally removes overlays, cleans a chart, forecasts a subsequent move, or provides action.

## 2. Illustrative refusal proof — exact content

- Eyebrow: `REFUSAL BEHAVIOR`
- Headline: `Ten charts in. Most attention filtered out.`
- Support: `This illustrative session shows how equal screen space does not mean equal attention. A valid session may produce no CLEAR at all.`
- Label: `ILLUSTRATIVE SESSION — NOT AN EXPECTED FREQUENCY`
- Boundary: `ATTENTION STATE. NOT AN INSTRUCTION.`
- Counts: `SKIP × 7` / `WATCH × 2` / `CLEAR × 1`
- Alternate: `ZERO CLEAR — VALID SESSION`
- Alternate counts: `Illustrative alternate: SKIP × 8 / WATCH × 2 / CLEAR × 0`

This section comes from Variant 2 only. It must remain below the hero. Do not use `Ten charts in. One earns attention.` anywhere. Do not rank a tile, call CLEAR best/strongest, animate a race, add a trophy, or show later price behavior. The illustrative and zero-CLEAR labels are simultaneously visible.

## 3. Reasoned verdict + state boundaries — exact content

- Eyebrow: `REPORT CARD`
- Headline: `Not just a score. A verdict with a reason.`
- Support: `See the attention state, what is holding clarity back, and the current structural context in one compact Report Card.`
- Reason explanation: `Some clarity is present, while one named component remains unresolved. This is attention context, not preparation for action.`

Use the hero's exact Report Card labels. Borrow Variant 3's enlarged Missing Piece hierarchy only. Do not borrow its giant serif WATCH, dashboard-like frame, or section-wide serif language.

Integrate the state model and trust boundary in the same section:

- Headline: `Three attention states. No commands.`
- Support: `Each state describes whether the current structure deserves more attention. None predicts what price does next.`
- SKIP: `The current structure has not earned deeper attention.` / `It does not predict that price cannot move.`
- WATCH: `Some clarity is present; a named piece remains unresolved.` / `It is not a prompt to prepare for action.`
- CLEAR: `The current structure passed a strict attention threshold.` / `It is rare and is not an instruction.`
- Trust line 1: `RC Score is permission for closer review, not prediction or action.`
- Trust line 2: `CLEAR is rare by design. Some sessions produce none.`
- Trust line 3: `No signals. No targets. No predictions.`

Avoid duplicate introductory paragraphs or repeating every boundary again in separate cards.

## 4. Current paid beta — exact content

Start with the Variant 3 status-strip component:

- `Beta Access Pack · available now after manual review`
- `Standard is complete`

Then use:

- Headline: `A working TradingView beta, packaged for your first 10-chart review.`
- Support: `Standard is the complete core beta. Extended adds calibration materials and deeper service, never different product logic or a better outcome.`

Four current-value items, in order:

1. `TradingView Clarity Layer + setup guide`
2. `10-Chart Attention Journal`
3. `State orientation`
4. `Private Beta Desk after review`

Extended callout:

- `Extended depth`
- `Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.`

These are current paid-beta items, not future system screens. If an item cannot be represented without inventing an artifact, use a restrained document/card label rather than fake content.

## 5. Manual access + Private Beta Desk — exact content

- Eyebrow: `MANUAL ACCESS`
- Headline: `Manual TradingView access, typically within 24–48 hours.`
- Support: `After Lemon Squeezy checkout, payment confirmation, and review, RangeClarity grants TradingView access by hand and delivers the paid materials.`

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

Do not use `Reviewed by hand. Delivered as one clear start.` Do not add member counts, online dots, chat quotes, response-time promises, market channels, founder-availability promises, or a public invite.

## 6. Access paths — exact content

- Eyebrow: `ACCESS PATHS`
- Headline: `Preview the framework—or use the beta on your own TradingView charts.`
- Support: `Paid checkout is hosted by Lemon Squeezy. TradingView access follows payment confirmation and manual review.`

### Free Preview

- Price: `$0`
- Summary: `Preview notes, sample Report Cards, and product updates. Lead capture only.`
- Boundary: `No live TradingView access. No invite-only indicator access. No Private Beta Desk. No checkout. No trial.`
- CTA: `See Free Preview`

### Standard Beta

- Marker: `STANDARD IS COMPLETE`
- Price: `$29.90`
- Summary: `The complete core paid beta.`
- Included: `TradingView beta access after payment confirmation and review`; `Setup guide`; `Beta Access Pack`; `10-Chart Attention Journal`; `State orientation`; `Private Beta Desk after review`.
- Boundary: `Extended materials are not required for complete core beta use.`
- CTA: `Get Beta Access`

### Extended Beta

- Marker: `SERVICE + CALIBRATION DEPTH`
- Price: `$49.90`
- Summary: `Everything in Standard, plus deeper service and calibration materials.`
- Included: `Sample Report Card Pack`; `Founder Calibration Notes`; `Priority beta feedback review`; `Deeper setup guidance`; `Earlier product iteration notes`.
- Boundary: `No different product logic, market access, personalized market analysis, or outcome advantage.`
- CTA: `Get Beta Access`

Do not add monthly suffixes, price cadence, `Most Popular`, better access speed, different logic, personalized analysis, or outcome advantage. Keep pricing compact; artifact details belong in section 4.

## 7. Current product / future direction — exact content

- Eyebrow: `CURRENT PRODUCT / FUTURE DIRECTION`
- Headline: `The TradingView layer is the first part of a broader attention workflow.`
- Support: `Only Milestone 1 is available in the current paid beta. Everything after it is a concept, not a current entitlement.`

Nodes:

1. `TradingView Clarity Layer + Beta Access Pack` — `AVAILABLE IN PAID BETA`
2. `Report Card Viewer` — `CONCEPT — NOT INCLUDED NOW`
3. `10-Chart Review Sessions` — `CONCEPT — NOT INCLUDED NOW`
4. `Calibration Library` — `CONCEPT — NOT INCLUDED NOW`
5. `Personal Triage Workflow` — `CONCEPT — NOT INCLUDED NOW`

End note: `Concept scope and timing may change.`

The current node is the only amber/current node. Future nodes are lower contrast. Do not add dates, quarters, progress percentages, delivery promises, `coming soon`, realistic current-data screens, or new concepts.

## 8. Consolidated FAQ — exact content

Use eight accessible native disclosure rows:

1. `What is RangeClarity?`  
   `A TradingView clarity layer that filters current chart structure into SKIP, WATCH, or CLEAR with the reason attached.`
2. `What do the three states mean, and why can a session have no CLEAR?`  
   `SKIP has not earned deeper attention; WATCH retains a named unresolved piece; CLEAR passed a strict attention threshold. CLEAR is rare, and a valid session may contain none. No state is an instruction.`
3. `What is in Free Preview?`  
   `Preview notes, sample Report Cards, product updates, and lead capture only. It has no live TradingView access, invite-only indicator access, checkout, trial, or Private Beta Desk.`
4. `What differs between Standard and Extended?`  
   `Standard is the complete core beta. Extended adds the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.`
5. `When is TradingView access granted?`  
   `After payment confirmation and manual review, typically within 24–48 hours during beta.`
6. `What is the Private Beta Desk?`  
   `A paid-only, manually invited, Discord-backed onboarding, setup, product-feedback, and calibration space with no public invite.`
7. `Are roadmap concepts included?`  
   `No. Only the TradingView Clarity Layer and Beta Access Pack milestone is available in paid beta. Concept scope and timing may change.`
8. `Does RangeClarity provide financial advice?`  
   `No. RangeClarity provides attention context, not signals, targets, predictions, entries, exits, or financial advice.`

Do not add entitlement, support, access, cadence, or roadmap promises in the FAQ.

## 9. Final CTA — exact content

- Eyebrow: `ONE MORE STRICT FIRST PASS`
- Headline: `Give the next chart a stricter first pass.`
- Support: `See one attention state and the reason attached—then keep the decision for yourself.`
- CTA pair: `Get Beta Access` / `See Free Preview`
- Timing note: `Paid TradingView access is granted manually after payment confirmation and review, typically within 24–48 hours during beta.`
- Footer microcopy: `Attention context only · Not financial advice`

Do not add urgency, scarcity, availability countdowns, or a community CTA.

## Responsive implementation freeze

### Desktop / 1440px

- Use a 42/58 copy-to-proof hero split within the current Clarity Gate maximum width.
- Keep category, headline, one category sentence, state chips, CTA pair, and timing note in the left column.
- Make the proof object the largest first-viewport object in the right column.
- Keep `WATCH`, `Participation unresolved`, and `Instruction: None` as the three clearest verdict lines; the reason is the intelligence payoff.
- Use a horizontal ten-tile scan, a main Report Card plus boundary column, four-step manual rail plus Desk, three pricing columns, five roadmap nodes, and two FAQ columns where space permits.
- Product proof occupies more visual area than explanatory prose in the first two sections.

### 430px

- Use 16px side gutters and no horizontal scrolling.
- Hero order: category → headline → subheadline → state chips → two equal CTAs → timing note → proof object.
- Stack input → filter → verdict. Keep the full verdict, including `Instruction: None`, visible in the first viewport or at its immediate lower edge.
- Render the scan as a visible 2×5 grid with zero CLEAR visible without interaction.
- Stack Report Card fields and state cards. Do not use a hidden carousel.
- Current-pack order: Access → Learn → Review 10 → Ask product questions.
- Manual, pricing, roadmap, and FAQ become vertical flows.

### 390px

- Use 12px side gutters and no horizontal scrolling.
- Preserve both CTA paths. Do not add the tertiary link.
- Recover vertical space through compact chart height, filter height, and spacing—not smaller safety copy.
- `WATCH`, `Participation unresolved`, and `Instruction: None` must all appear inside `homepage-390-first-viewport.png`.
- Minimum 12px for proof labels and disclosures.
- Minimum 13px for supporting, pricing, manual-access, and roadmap copy.
- Tap targets are at least 44px high. Keep CTAs side by side only if both remain comfortable with the real font; otherwise stack them.

No viewport may rely on pinch zoom, horizontal swiping to understand state meanings, a sticky CTA that hides price/copy, or labels smaller than the frozen floor.

## Palette and visual constraints

- Base: `#0B0D10`; deepest field: `#07090B`.
- Raised surfaces: `#121519` and `#171A1F`; warm surface: `#1B1814`.
- Primary text: warm ivory `#F4EDDF`; secondary warm text: champagne `#E9DDC8`; muted copy: `#AAA397` family.
- Amber `#E8A13D`: primary CTA, filter core, fox-eye detail, CLEAR key, and current roadmap marker only.
- Bronze `#AA7D4C`: WATCH and Extended service depth only.
- SKIP: desaturated gray `#858A90` family.
- Indigo `#6F7191`: localized Private Beta Desk surface cue only.
- Use warm 1px borders and restrained depth. Glow radius must not exceed 8px.
- No teal/cyan identity, green/red market semantics, neon/crypto energy, amber-washed headings, celebratory CLEAR, directional arrows, later-price movement, or outcome cues.

## Fixed business truth

- Free Preview — $0: preview notes, sample Report Cards, product updates, and lead capture only. No live TradingView access, invite-only indicator access, checkout, trial, or Private Beta Desk.
- Standard Beta — $29.90: TradingView beta access after payment confirmation and review, setup guide, Beta Access Pack, 10-Chart Attention Journal, state orientation, and Private Beta Desk after review.
- Extended Beta — $49.90: everything in Standard plus Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.
- Standard is complete. Extended is service/calibration depth only.
- Checkout is hosted by Lemon Squeezy and existing checkout links remain unchanged.
- TradingView access is granted manually after payment confirmation and review, typically within 24–48 hours during beta.
- There is no public Discord/Desk invite.
- Future concepts are not included now.

## Doctrine constraints

- The page answers `Does this chart deserve attention?`, never `Should I buy or sell?`
- RC Score is permission for closer review, not prediction.
- SKIP / WATCH / CLEAR are attention states only.
- CLEAR is rare by design; some sessions produce none.
- The scan distribution is illustrative and not an expected frequency.
- High-risk visuals keep their adjacent safety labels and `Instruction: None`.
- Do not use signals, targets, predictions, entries/exits, profit promises, performance/win-rate claims, personalized market analysis, testimonials, user counts, fake community activity, urgency, or financial-advice claims.
- Rejection language such as `No signals. No targets. No predictions.` and `Not financial advice` is allowed.

## Explicitly rejected

- Variant 2 as the hero or any scan/ranking-first hierarchy.
- Variant 3's giant serif WATCH, dashboard-like hero, or serif treatment across the page.
- The existing 11-section repetition.
- A separate trust band.
- `See how it filters` as a third hero action.
- `Reviewed by hand. Delivered as one clear start.`
- Literal chart-cleanup imagery.
- Teal/cyan identity, green/red states, neon, large glow, or a celebratory CLEAR.
- `Most Popular`, public Desk links, community/social proof, deadlines, roadmap dates, or any new offer item.

## Forbidden files and actions

- No `app/page.tsx` edit.
- No Pine or `RangeClarity_Core.pine` edit.
- No `lib/payments/**`, checkout URL/provider, API, store, email, admin, notification, or beta-form behavior/schema edit.
- No package or lockfile changes, dependency installation, env changes, auth, portal, middleware, sitemap, robots, tests, hosting, or deployment-config changes.
- No unrelated cleanup, broad reformat, component migration, or design-system refactor.
- No staging, unstage, commit, push, merge, deploy, or production promotion.
- No reset, clean, checkout-based rollback, or destructive handling of founder-owned dirty work.

## Implementation quality

- Preserve semantic heading order and meaningful landmarks.
- Use native, keyboard-accessible FAQ disclosures with visible focus.
- Preserve meaningful accessible labels on proof and scan visuals; mark decorative chart fragments appropriately.
- Maintain 44px minimum tap targets and adequate text contrast.
- Do not reproduce the mockup's 8–10px mobile labels.
- Prefer existing React/CSS structure and CSS-native shapes over new assets.
- Keep the changed-file set minimal and explainable.

## Required evidence captures

Create the six exact files in the allowlist. The first-viewport captures must use the same viewport heights used by the approved mockup evidence or document any unavoidable harness difference in the report. Full-page captures must show the complete nine-section order.

Before declaring the candidate complete, visually inspect every capture and verify:

- no horizontal overflow;
- no clipped or overlapped text;
- CTA labels and routes are visible;
- `Instruction: None` is visible at 390px first viewport;
- the zero-CLEAR alternate is visible;
- all three prices and boundaries are readable;
- manual timing is literal;
- future nodes are lower contrast and individually labeled; and
- no state color reads as market direction.

## Validation in this candidate pass

After editing:

1. Inspect `git diff -- app/designs/rangeclarity-clarity-gate-v1/page.tsx app/designs/rangeclarity-clarity-gate-v1/clarityGate.module.css`.
2. Confirm no other runtime file changed during this pass.
3. Run `npm run lint`.
4. Run `npm run typecheck`.
5. Run the AGENTS.md banned-string grep and classify every hit:

```powershell
rg -n "7.Day Free Access|7_day_free_access|Pro.Beta|\$19\b|\$39\b|\$29.mo|\$49.mo|instant.access|free.TradingView.access|pending_manual_tradingview_invite" app lib components tests
```

No public-risk hit may remain. Do not change package files if lint/typecheck fails.

Do not run the canonical release build/E2E gate in this candidate pass. The workflow runs full build and relevant Playwright tests after read-only compliance and mobile review. Do not edit tests.

## Hold conditions

Stop and report `BLOCKED` without broadening scope if:

- the repo lock fails or is incomplete;
- founder-owned dirty overlap cannot be preserved;
- any runtime file outside the exact pair is required;
- the frozen files disagree;
- the exact offer, routes, manual timing, doctrine, or current/future labels cannot be preserved;
- 390px cannot show `Instruction: None` at the text floor;
- a required capture cannot be produced or inspected;
- lint/typecheck fails for an issue caused by the candidate and cannot be fixed in the pair; or
- the banned-string audit finds a candidate-created public risk.

Do not attempt a destructive rollback. Leave unrelated founder work untouched and identify only the agent-owned edits.

Even a passing candidate is held from public release until the named Beta Access Pack artifacts and paid-only Desk workflow are operational, compliance and mobile review pass, local release gates pass, and the founder separately authorizes release.

## Required implementation report

Write `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_REPORT.md` with:

1. Repo lock.
2. Founder implementation authorization evidence.
3. Selected variant and component-source boundaries.
4. Existing dirty-overlap assessment.
5. Exact files changed and created.
6. Section implementation map.
7. Desktop / 430px / 390px evidence paths and visual findings.
8. CTA label and destination verification.
9. Offer, doctrine, manual-access, and current/future checklist.
10. Accessibility checks.
11. Lint, typecheck, and banned-string results with hit classification.
12. Explicit files and systems not touched.
13. Remaining warnings and release holds.
14. Final verdict: `PASS`, `WARN`, or `BLOCKED`.

Do not call the candidate production-ready. Hand the unchanged candidate to the compliance and mobile prompts next.

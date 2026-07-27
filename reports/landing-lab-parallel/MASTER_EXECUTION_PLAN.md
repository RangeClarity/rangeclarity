# RangeClarity Master Execution Plan

## Operating frame

This is a **5–7 working day plan**. Days 6–7 are a combined content, outreach, and beta-proof window—not “Day 67.” Work moves through gates; a later day does not begin merely because the calendar changes.

Only the Release Captain may stage, commit, or push, and only after explicit founder approval. No agent may use `git add -A`, disturb unrelated dirty files, or alter frozen Pine/payment/API/store/email/package/env areas.

## Day 0 — current release and repo hygiene

**Goal:** establish a trustworthy baseline before new visual work.

Actions:

1. Run the repo lock and save branch/status/head evidence.
2. Identify the owner and intended release status of every current dirty runtime file.
3. Confirm the live/preview homepage baseline and capture desktop, 430px, and 390px screenshots.
4. Confirm that the homepage still re-exports only the default Clarity Gate component and preserves indexable root metadata.
5. Decide whether current release work must be committed by a separately authorized Release Captain before mockup implementation begins.
6. Do not clean, reset, stage, amend, or fold current work into the next sprint.

Outputs:

- Baseline screenshot set.
- Dirty-tree ownership note.
- Current-release verdict: `CLEAR TO MOCK UP`, `HOLD IMPLEMENTATION`, or `BLOCKED`.

Gate:

Mockup work may proceed because it is non-runtime. Runtime implementation is held until overlapping homepage changes have known ownership.

## Day 1 — build three mockup variants

**Goal:** create comparable sales-story options without changing the app.

Run: `prompts/landing-lab-parallel/20-build-mockup-variants.md`

Actions:

1. Build three standalone responsive mockups under `output/landing-lab-parallel/mockups/`.
2. Use identical offer truth, state meanings, CTA labels, and future disclosure across all variants.
3. Vary only the hero hierarchy and proof sequence.
4. Produce desktop, 430px, and 390px captures for each.
5. Include a zero-CLEAR scan condition.
6. Write a short builder handoff listing files, assumptions, and unresolved visual questions.

Outputs:

- Variant 1: Pain Gate.
- Variant 2: Scan Discipline.
- Variant 3: Reasoned Product.
- Nine viewport captures minimum.
- Mockup-builder report.

Gate:

No homepage replacement. No app, Pine, payment, API, package, env, or production-route change.

## Day 2 — AntiGravity review and founder selection

**Goal:** select the strongest hierarchy using evidence, not aesthetic preference alone.

Run first: `prompts/landing-lab-parallel/21-antigravity-mockup-review.md`

Then founder reviews the same variants with `output/landing-lab-parallel/DECISION_CHECKLIST.md`.

Actions:

1. Score all variants on the same 15-point checklist.
2. Give product comprehension and desire to click the highest decision weight.
3. Treat any doctrine blocker as disqualifying.
4. Record what the founder would preserve, change, and reject.
5. Select one winner or declare `NO WINNER` with exact remediation.

Outputs:

- AntiGravity scorecard and recommendation.
- Founder checklist.
- Winner/no-winner decision.

Gate:

No implementation begins without an explicit founder-selected variant.

## Day 3 — copy and visual refinement

**Goal:** freeze one implementable direction.

Run: `prompts/landing-lab-parallel/22-synthesize-mockup-winner.md`

Actions:

1. Reconcile AntiGravity scoring and founder feedback.
2. Freeze hero, subheadline, CTA pair, section order, and mobile hierarchy.
3. Freeze current-offer copy and future-concept disclosures.
4. Resolve every open visual risk: amber use, chart directionality, scan label, reason vocabulary, roadmap differentiation.
5. Define the smallest allowed runtime file set for implementation.
6. Produce exact change instructions; do not implement.

Outputs:

- Winner synthesis report.
- Final copy deck.
- Approved desktop/mobile annotated mockup.
- Exact implementation file allowlist.

Gate:

Founder signs off the frozen direction before Day 4.

## Day 4 — homepage implementation candidate

**Goal:** implement only the selected mockup in the current architecture.

Run: `prompts/landing-lab-parallel/23-claude-homepage-implementation.md`

Actions:

1. Re-run repo lock and check for overlap with founder-owned dirty files.
2. Implement the winner in the approved Clarity Gate page/CSS allowlist.
3. Preserve root metadata and internal design-route production gating.
4. Reuse the geometric `FoxSeal`; do not restore the retired illustrated badge to live nav chrome.
5. Preserve existing beta/Free Preview destinations and payment truth.
6. Produce a changed-file report and implementation assumptions.

Outputs:

- Uncommitted homepage candidate.
- Implementation report.
- Updated desktop/mobile captures if the environment permits.

Gate:

No staging, commit, push, or production promotion. Any required edit outside the allowlist stops the agent for founder direction.

## Day 5 — QA, Preview, and production readiness

**Goal:** determine whether the candidate is safe and release-ready.

Run in this order:

1. `prompts/landing-lab-parallel/24-compliance-final-review.md`
2. `prompts/landing-lab-parallel/25-mobile-qa-final.md`
3. Local validation: lint, typecheck, build, relevant end-to-end tests, and banned-string classification.
4. Create Vercel Preview through the founder's normal authorized workflow.
5. Founder visual review on desktop, 430px, and 390px.
6. Production Surface Audit Agent reviews public/gated/admin routes, sitemap, and robots.

Required results:

- Compliance: `PASS` with no blocker.
- Mobile: `PASS` or founder-approved `WARN`; no CTA or comprehension blocker.
- Validation: all required commands clean.
- Preview: correct destinations, offer truth, and current/future distinction.
- Production audit: no public stale-route or stale-copy blocker.

Gate:

If any blocker remains, return to the smallest responsible owner. Do not ask the Release Captain to “fix forward” during release.

## Days 6–7 — content launch, outreach, and beta-proof materials

**Goal:** align public attention with a deliverable beta experience.

Actions:

1. Beta Proof Materials Agent completes or verifies the real Beta Access Pack, Journal, Sample Report Card Pack, Founder Calibration Notes, Desk pins/invite flow, and manual operations SOP.
2. Dry-run a Standard and Extended fulfillment path.
3. Compliance-review the chosen X post and image as one unit.
4. Publish a doctrine/product-proof post only after the linked page and fulfillment path are ready.
5. Publish “beta open” copy only after checkout, intake, manual grant, materials, and Desk invitation have passed end-to-end review.
6. Begin founder-approved outreach without performance proof, fake urgency, or public community claims.
7. If the founder authorizes release, run `prompts/landing-lab-parallel/26-release-captain.md`.

Outputs:

- Paid-beta readiness evidence.
- Approved X post and visual.
- Release Captain report, commit, and push only if authorized.
- Production promotion/merge recommendation; no automatic promotion.

## Dependency map

| Work | Depends on | Can run in parallel with |
|---|---|---|
| Mockup build | Day 0 inventory | Beta proof artifact completion |
| AntiGravity review | All three mockups | None of the winner selection work |
| Founder decision | AntiGravity report + mockups | None |
| Winner synthesis | Founder decision | Beta proof completion |
| Homepage implementation | Frozen winner + clean file ownership | Beta proof completion |
| Compliance and mobile QA | Implemented candidate | Each other, if both remain read-only |
| Local validation | Candidate after review fixes | Production audit preparation |
| Preview/founder review | Clean local validation | Final beta-proof dry run |
| Release | All release gates + founder authorization | Nothing that changes approved files |

## Stop conditions

Stop the affected stage when:

- root or branch is wrong;
- implementation overlaps unowned dirty homepage changes;
- a mockup cannot explain the product in three seconds;
- doctrine safety falls below the hard gate;
- Free Preview, tier entitlements, price, or access timing drifts;
- a future concept appears current;
- a named paid artifact or Desk workflow is not real;
- validation fails;
- Vercel Preview differs materially from approved mockup;
- founder has not explicitly approved staging/commit/push.

## Sprint exit states

- **PASS:** winner selected, candidate approved, all release gates pass, beta proof is ready, and authorized release completes.
- **WARN:** candidate is safe and validated but production or content launch is intentionally held for a documented founder decision.
- **BLOCKED:** doctrine, offer truth, fulfillment, validation, route exposure, or dirty-tree ownership prevents safe release.


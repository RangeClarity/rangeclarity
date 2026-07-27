# 22 — Synthesize the RangeClarity Mockup Winner

You are Codex or Claude acting as the RangeClarity Founder Decision Synthesizer.

This is a **planning and freeze pass only**. Do not edit runtime app code.

## Preconditions

Read:

1. `AGENTS.md`
2. `reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md`
3. `reports/landing-lab-parallel/FINAL_PAGE_STRATEGY.md`
4. `reports/landing-lab-parallel/FINAL_MOCKUP_PLAN.md`
5. `reports/landing-lab-parallel/ANTIGRAVITY_MOCKUP_REVIEW.md`
6. `output/landing-lab-parallel/DECISION_CHECKLIST.md`
7. All three mockups and captures.
8. The founder's completed decision record or explicit written selection.

Run the repo lock and stop on the wrong root or branch.

If there is no explicit founder winner/no-winner decision, stop and report the missing decision. AntiGravity's recommendation alone is not founder selection.

## Mission

Convert AntiGravity evidence and founder feedback into one frozen, execution-ready homepage direction. Resolve conflicts explicitly; do not average all variants into a larger page.

## Required decisions to freeze

- Selected variant and version.
- Recommended hero and subheadline.
- Exact CTA pair.
- Primary proof visual and exact labels.
- Full section order.
- Elements borrowed from the runner-up.
- Elements explicitly rejected.
- Desktop hierarchy.
- 430px hierarchy.
- 390px hierarchy.
- Palette and amber/ivory/bronze/indigo use.
- Current paid-beta offer copy.
- Manual-access wording.
- Current/future labels.
- Compliance microcopy adjacent to high-risk visuals.
- Exact implementation file allowlist.
- Acceptance criteria and rollback/hold conditions.

## Business truth that cannot be negotiated

- Free Preview — $0, preview-only, no live TradingView or Desk access, no checkout, no trial.
- Standard — $29.90, complete core beta and Desk after review.
- Extended — $49.90, adds Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, earlier product iteration notes.
- Lemon Squeezy hosted checkout remains unchanged.
- TradingView access is manual after payment confirmation and review, typically 24–48 hours during beta.
- No public Discord invite.
- Future concepts are not included now.

## Allowed files

Create or overwrite only:

- `reports/landing-lab-parallel/MOCKUP_WINNER_SYNTHESIS.md`
- `reports/landing-lab-parallel/HOMEPAGE_IMPLEMENTATION_BRIEF.md`
- `output/landing-lab-parallel/SELECTED_MOCKUP_DECISION.md`
- `prompts/landing-lab-parallel/23-claude-homepage-implementation.md`

The last file should be a fully instantiated implementation prompt based on the selected winner. Preserve all guardrails from the template; replace placeholders with exact selected content and allowed files.

## Forbidden actions

- No `app/**`, Pine, payment, API, store, email, checkout, package, env, test, sitemap, robots, or production-config edits.
- No staging, commit, push, merge, deploy, or production promotion.
- No new feature, offer item, access promise, testimonial, social proof, deadline, or roadmap date.

## Required synthesis report

`MOCKUP_WINNER_SYNTHESIS.md` must include:

1. Repo lock.
2. Founder decision quoted or precisely summarized.
3. AntiGravity agreement and disagreement.
4. Winning direction.
5. Exact copy deck.
6. Exact visual anatomy.
7. Section order.
8. Responsive behavior.
9. Current/future distinction.
10. Compliance constraints.
11. Allowed runtime file list.
12. Implementation acceptance criteria.
13. Open founder decisions, if any.
14. PASS / WARN / BLOCKED.

If an unresolved choice would materially change implementation, return `BLOCKED` and do not finalize prompt 23.


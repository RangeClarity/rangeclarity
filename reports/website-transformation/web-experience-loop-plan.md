# RangeClarity Web Experience Loop Plan

## Goal

Improve the current Release Candidate website without changing product scope, pricing, payment behavior, Pine, or package tooling.

The goal is not a new website. The goal is to make the current Clarity Gate stronger on mobile, more memorable, and more conversion-ready while preserving the no-signal doctrine.

## Inputs

- `AGENTS.md`
- `docs/web-experience-skills/README.md`
- `docs/web-experience-skills/MOBILE_FIRST_UX_AND_READABILITY.md`
- `docs/web-experience-skills/PREMIUM_VISUAL_HIERARCHY_AND_RHYTHM.md`
- `docs/web-experience-skills/PRODUCT_PROOF_AND_SOCIAL_MOMENTS.md`
- `docs/web-experience-skills/PAID_BETA_FUNNEL_AND_ACCESS_TRUTH.md`
- `docs/web-experience-skills/NO_SIGNAL_TRADER_TRUST_COMPLIANCE.md`

## Phase 1 - Repo Lock And Audit

Verify repo and branch.
Inspect current homepage, beta funnel, free preview, FAQ, and key CSS.
State the loaded context and the concrete edit plan before modifying files.

## Phase 2 - Mobile Scan Compression

Target:

- hero at 390px
- 10-chart scan
- Clarity Gate radar/proof object
- Report Card rows

Expected outcome:

- mobile visitor understands the product in under 10 seconds
- the scan becomes a compact proof moment
- important labels are readable
- CTA remains visible and thumb-friendly

## Phase 3 - Typography And Rhythm

Target:

- repeated small mono labels
- equal-weight cards
- flat section rhythm
- lack of visual contrast between sections

Expected outcome:

- stronger hierarchy
- fewer generic panels
- at least one dramatic editorial/product proof band
- amber/gold remains rare and action-oriented

## Phase 4 - Noise Vs Triage

Target:

- weak mobile stacking
- low contrast between noisy scanner and RangeClarity side
- missing sense of compression/filtering

Expected outcome:

- the section visually proves that RangeClarity removes noise
- the comparison is readable on mobile
- no buy/sell/trade benefit language is introduced

## Phase 5 - Social Screenshot Moments

Target:

- hero
- Report Card anatomy
- 10-chart distribution
- No-Signals Doctrine
- paid beta truth

Expected outcome:

- at least three self-contained screenshots
- product proof is concrete
- no fake results, user counts, testimonials, or market calls

## Phase 6 - Funnel Truth And Compliance

Verify:

- Standard Beta `$29.90`
- Extended Beta `$49.90`
- Lemon Squeezy hosted checkout
- manual TradingView access after payment confirmation and review
- Free Preview limitations
- Option B offer inclusions
- no Weekly Clarity Brief, full Vault, charts to watch, market commentary, signals, or trade ideas

## Phase 7 - Validation

Run:

- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Playwright e2e if available and reasonable
- stale/risky copy search

## Phase 8 - Review

1. Codex technical QA with `prompts/website-transformation/codex-web-experience-loop-qa.md`
2. AntiGravity screenshot review with `prompts/website-transformation/antigravity-web-experience-review.md`

## Stop Conditions

Stop and report BLOCKED if:

- Pine changes appear
- package files change without explicit approval
- payment URLs/IDs/checkout behavior change
- old pricing or Free Preview access claims return
- signal/trade/performance language appears as positive product copy
- build/lint/typecheck fail due app changes
- mobile layout worsens or core CTAs become unclear


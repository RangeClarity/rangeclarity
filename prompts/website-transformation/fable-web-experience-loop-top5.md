# RangeClarity Web Experience Loop - Top 5 Skill Stack

/model fable

Use `AGENTS.md` as the project constitution.
Use only the project-local skill stack under `docs/web-experience-skills/`.
Do not use external marketplace skills.

This is a scoped website polish loop, not a redesign from scratch.

## REPO LOCK

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Expected repo:
`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:
`landing-mobile-cta-polish`

If repo or branch does not match, STOP.

## Mode

Writer sprint with strict guardrails.

Do not commit.
Do not push.
Do not stage.
Do not use `git add -A`.
Do not install dependencies.
Do not touch Pine.
Do not touch `package.json` or `package-lock.json`.
Do not change env files.
Do not change checkout URLs, plan IDs, payment behavior, or Lemon Squeezy integration.
Do not change API behavior unless explicitly requested.

## Product Truth

RangeClarity answers:
`Does this chart deserve attention?`

RangeClarity does not answer:
`Should I buy or sell?`

Doctrine:

- RC Score is permission, not prediction.
- High scores must be rare.
- False confidence is the enemy.
- No buy/sell language as a product benefit.
- No signals.
- No targets.
- No entries/exits.
- No predictions.
- No win rates.
- No performance claims.
- No profit promises.
- No financial advice.
- No testimonials, user counts, fake community, or Discord claims.
- Clarity over noise.
- Simple chart. Complex engine.

Business truth:

- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- Checkout is hosted by Lemon Squeezy.
- TradingView beta access is granted manually after payment confirmation and review.
- Access is not instant or automatic.
- Free Preview is preview notes, product updates, limited/sample Report Card previews, and beta availability updates.
- Free Preview is not live TradingView access.
- Free Preview is not invite-only indicator access.
- Free Preview is not checkout, trial, or manual TradingView grant.

## Load These Skill Files

Read these files before editing:

- `docs/web-experience-skills/README.md`
- `docs/web-experience-skills/MOBILE_FIRST_UX_AND_READABILITY.md`
- `docs/web-experience-skills/PREMIUM_VISUAL_HIERARCHY_AND_RHYTHM.md`
- `docs/web-experience-skills/PRODUCT_PROOF_AND_SOCIAL_MOMENTS.md`
- `docs/web-experience-skills/PAID_BETA_FUNNEL_AND_ACCESS_TRUTH.md`
- `docs/web-experience-skills/NO_SIGNAL_TRADER_TRUST_COMPLIANCE.md`

State the loaded context before making changes.

## Allowed Files

Primary allowed files:

- `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
- `app/designs/rangeclarity-clarity-gate-v1/clarityGate.module.css`
- `app/designs/rangeclarity-clarity-gate-v1/components/**`
- `app/beta/page.tsx`
- `app/beta/beta.module.css`
- `app/beta/free-access/page.tsx`
- `app/beta/faq/page.tsx`

Optional only if directly needed:

- `app/opengraph-image.tsx`
- `app/icon.svg`
- `tests/e2e/**`

## Forbidden Files

- `pine/**`
- `RangeClarity_Core.pine`
- `package.json`
- `package-lock.json`
- `.env*`
- payment URLs, plan IDs, checkout behavior, or provider logic
- `app/page.tsx` unless only verifying that it still mounts Clarity Gate
- admin/internal routes unless required for stale-copy verification

## Current UX Problems To Fix

1. Mobile radar / 10-chart scan is too tall and fragmented.
2. Important typography is too small or too faint in several proof moments.
3. Noise vs Triage lacks visual pull, especially on mobile.
4. Section rhythm is still too monotone: too many similar panels and card grids.
5. The site needs more memorable premium personality without becoming shiny, scammy, or signal-like.

## Required Work Sequence

### 1. Audit Before Editing

Inspect the live homepage and beta funnel code.
Identify where each current problem appears.
Write a brief implementation plan before editing.

### 2. Mobile-First Pass

Start with 390px mobile layout.

Improve:

- hero first viewport clarity
- 10-chart scan compactness
- Report Card readability
- Noise vs Triage mobile composition
- pricing and beta intake readability

The 10-chart idea may become a compact distribution object on mobile, but must preserve scarcity:
`7 SKIP / 2 WATCH / 1 CLEAR` or equivalent.

### 3. Visual Hierarchy And Rhythm Pass

Create stronger section silhouettes without a full redesign.

Improve:

- headline scale contrast
- spacing rhythm
- proof object hierarchy
- difference between action CTAs and state chips
- memorable editorial bands

Keep the Clarity Gate / Nocturnal Market Intelligence identity:
near-black, amber/gold action, bronze/grey state, geometric seal.
Do not add teal/cyan identity.

### 4. Product Proof And Social Moments Pass

Make at least three screenshot-ready moments:

- `Most charts do not deserve attention today.`
- `Every verdict comes with a reason.`
- `Ten in. Seven rejected. Two watched. One clear.`
- `RC Score is permission, not prediction.`
- pricing/manual access truth

Each crop must be self-contained and non-advisory.

### 5. Paid Beta Funnel Truth Pass

Verify `/beta`, `/beta/free-access`, and `/beta/faq`.

Preserve:

- Standard Beta `$29.90`
- Extended Beta `$49.90`
- Lemon Squeezy hosted checkout
- manual TradingView access after payment confirmation and review
- Free Preview limitations
- Option B inclusions

Do not add Weekly Clarity Brief, full Report Card Vault, market commentary, charts to watch, trade ideas, or any unapproved offer.

### 6. No-Signal Compliance Pass

Search and classify risky copy.
Allowed only as rejection/doctrine language.

Forbidden as positive product language:

- buy
- sell
- signal
- target
- entry
- exit
- prediction
- profit
- win rate
- performance
- watchlist
- charts to watch
- trade ideas
- best setups
- market calls

Real ticker-like UI labels are allowed only if framed as illustrative product UI, not recommendations.

## Validation

Run:

```powershell
npm run lint
npm run typecheck
npm run build
```

If available and reasonable, run:

```powershell
node .\node_modules\playwright\cli.js test -c tests\playwright.config.ts
```

Run:

```powershell
rg -n "7-Day Free Access|Pro Beta|\$19\b|\$39\b|\$29/mo|\$49/mo|free TradingView access|instant access|Weekly Clarity Brief|Report Card Vault|charts to watch|market commentary|trade ideas|best setups|buy/sell signals|win rate|profit claims|performance claims|discord|community|user count" app lib components tests
```

Classify every meaningful hit.

## Final Report

Return:

1. Loaded context.
2. Repo lock output.
3. Files changed.
4. What changed in mobile UX.
5. What changed in visual hierarchy/rhythm.
6. What changed in product proof/social moments.
7. What changed in paid beta funnel truth.
8. Compliance scan classification.
9. lint/typecheck/build/e2e results.
10. Confirmation no Pine/package/payment/env files touched.
11. Remaining risks.
12. Final verdict: PASS / WARN / BLOCKED.


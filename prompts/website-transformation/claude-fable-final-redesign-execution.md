# MISSION: RangeClarity Final Website Redesign Execution

/model fable

Mode: implementation, tightly scoped.

Do not commit.
Do not push.
Do not stage.
Do not use `git add -A`.
Do not touch Pine.
Do not edit package files.
Do not edit env files.
Do not clean unrelated dirty files.

## Repo Lock

Repo:

`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:

`landing-mobile-cta-polish`

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Continue only if:
- repo root is `C:\Users\USER\Claude\Projects\RangeClarity`
- branch is `landing-mobile-cta-polish`

## Product Doctrine

RangeClarity is a premium TradingView market-structure clarity product.

It answers:

`Does this chart deserve attention?`

It does NOT answer:

`Should I buy or sell?`

Core doctrine:
- RC Score is permission, not prediction.
- High scores must be rare.
- False confidence is the enemy.
- No buy/sell.
- No signals.
- No targets.
- No predictions.
- No profit promises.
- No financial advice.
- Clarity over noise.
- Simple chart. Complex engine.

## Business Truth

Use exactly:
- Standard Beta: `$29.90`
- Extended Beta: `$49.90`
- Checkout is hosted by Lemon Squeezy.
- TradingView access is granted manually after payment confirmation and review.
- Free Preview is preview/product updates/lead capture only.
- Free Preview is not live TradingView access.
- Free Preview does not include invite-only indicator access.

Do not use:
- `$19`
- `$39`
- `$29/mo`
- `$49/mo`
- `Pro Beta` in public-facing copy
- `7-Day Free Access`
- instant access
- automatic TradingView access
- live trial access
- fake community links
- fake testimonials
- fake user counts
- fake performance results
- win-rate claims
- profit promises

## Founder Design Feedback

The previous safe/dark SaaS direction was too boring.

The latest Framer v2 / AntiGravity screenshots are the target direction:
- "Most charts do not deserve attention today."
- 10-chart attention scan in the hero.
- stacked scan cards plus product Report Card.
- CMD+B / PREVIEW terminal CTAs.
- Product Proof / Report Card section.
- 10-Chart Attention Test.
- Noise vs Clarity.
- No-Signals Doctrine.
- Manual Access Pipeline.
- Pricing cards.
- Founder-led beta.
- custom terminal-like layout dividers.

Make it desirable, sharp, and memorable without becoming shiny, gimmicky, or non-compliant.

## AntiGravity Plan Summary

The named `implementation_plan.md` was not found in the repo during Codex review. Treat the supplied latest screenshots and this prompt as the execution source of truth.

Codex verdict:

`REVISE_PLAN_BEFORE_EXECUTION`

Reason:
- The screenshot direction is strong.
- The current repo still contains the earlier safer homepage implementation.
- Known blockers must be fixed before visual polish.
- The final implementation needs stricter visual constraints and copy gates.

## Codex Corrections To Apply

1. Use Direction E as the master structure:
   - Hero leads with the 10-chart attention scan and "Most charts do not deserve attention today."

2. Use Direction A as the discipline layer:
   - premium market terminal
   - clinical, quiet, highly disciplined
   - no hacker theme
   - no generic dark SaaS

3. Use CMD+B / PREVIEW CTAs tastefully:
   - use in hero and pricing
   - do not plaster command styling everywhere

4. Tighten surfaces:
   - radius 0-4px for main cards
   - dry solid 1px borders, e.g. `#1E2330`
   - no glow borders
   - no large rounded bubbles
   - no teal background decoration

5. Color semantics:
   - teal only for action/conversion triggers
   - amber only for WATCH/state semantics

6. Fox brand:
   - use fox badge as mature nav mark/seal/geometric motif
   - no mascot, no cute fox, no foreground character

## Allowed Files

You may edit only:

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
- `lib/payments/providers/manual.ts` only if copy alignment is needed

Read-only truth references:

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
- `.env`
- `.env.local`
- any env file
- unrelated app routes
- unrelated docs

## Implementation Phase 1: Blocker Cleanup First

Fix Free Preview backend email truth in `lib/notifyAdminEmail.ts`.

Required:
- Replace "7-Day Free Access" with "Free Preview".
- Remove "Your 7-day access begins..." from Free Preview user confirmation.
- Do not tell admin to manually add Free Preview users to the invite-only TradingView indicator.
- Admin email should say Free Preview is lead/product-update capture only.
- User email should say docs, sample Report Cards, and product updates only.
- User email must clearly say no live TradingView access and no invite-only indicator access.

Check:

```powershell
rg -n -i "7-Day Free Access|7-day access|live trial|instant access" app lib
```

Expected: no live-flow violations. Old archived design routes may be reported separately if untouched.

## Implementation Phase 2: StickyCtaBar

Search imports:

```powershell
rg -n "StickyCtaBar|mCta" app/designs/rangeclarity-fox-brand-v1
```

If `StickyCtaBar.tsx` is unimported and references missing CSS classes:
- delete the file, OR
- rewrite it fully with matching CSS and intentionally import it.

Preferred: delete if unused. Do not add a sticky CTA unless mobile QA proves it is needed.

## Implementation Phase 3: Homepage Hero Upgrade

Implement the latest screenshot direction.

Hero target:
- nav with fox badge
- headline: `Most charts do not deserve attention today.`
- eyebrow/status: `RC Score - permission, not prediction`
- right-side attention scan: `10 charts`, `8 SKIP`, `2 WATCH`, `0 CLEAR`
- product Report Card below/near scan:
  - State: WATCH
  - Missing Piece: Volatility shock unresolved
  - Phase: Breakout Watch
  - Chase: Medium
- primary CTA: `[CMD+B] Get Beta Access`
- secondary CTA: `[PREVIEW] See Free Preview`
- microcopy:
  `Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after payment confirmation and review.`

Acceptance:
- no Pro Limiter in hero
- no fake chart performance
- no buy/sell instruction
- no generic centered SaaS hero
- first 390px mobile viewport shows headline, product proof, primary CTA, and access microcopy or puts microcopy immediately below fold

## Implementation Phase 4: Product Proof

Build or revise:

`One read. Four lines.`

Report Card fields:
- State
- Missing Piece
- Phase
- Chase

Definitions:
- State: SKIP/WATCH/CLEAR, verdict for attention only
- Missing Piece: structural blocker preventing higher clarity
- Phase: current structural phase
- Chase: whether the chart is too extended or still clear enough to study

Avoid:
- "worth acting on"
- "call"
- "trade"
- "entry"

Use:
- "earns attention"
- "attention state"
- "reason attached"

## Implementation Phase 5: 10-Chart Attention Test

Build a screenshot-ready section:

Headline:

`Ten charts. One scan. Most do not earn a second look.`

Tiles:
- ETHUSD 1H SKIP thin volume
- SOLUSD 4H WATCH range reclaim
- AAPL 1D SKIP mid-range
- EURUSD 15M SKIP no structure
- BTCUSD 4H WATCH volume returning
- NVDA 1D SKIP extended
- XAUUSD 1H SKIP chop
- GBPJPY 4H SKIP late chase
- TSLA 1D SKIP no level
- DOGEUSD 1H SKIP noise

Microcopy:

`Illustrative chart-state examples only. Not trading recommendations.`

## Implementation Phase 6: Noise vs Clarity

Build split panel:

The usual scanner:
- 40 alerts before lunch.
- Every candle treated as urgent.
- Confidence you never asked for.
- No reason attached to anything.
- More indicators, less judgment.

RangeClarity:
- One verdict per chart.
- A reason attached, every time.
- Silence when nothing matters.
- Context, never commands.
- Structure before attention.

Avoid live-facing buy/sell strings here. If using them as a critique, keep them visibly inside "the usual scanner" rejection and muted.

## Implementation Phase 7: No-Signals Doctrine

Build a centered, social-ready manifesto:

- No entries
- No exits
- No targets
- No predictions
- No win-rate claims
- No profit promises

Main line:

`RC Score is permission, not prediction.`

## Implementation Phase 8: Access Pipeline And Pricing

Access headline:

`Manual access, by design.`

Required line:

`Access is not instant. Manual review is intentional during beta - it keeps activation deliberate and accountable.`

Steps:
1. Choose beta tier.
2. Submit exact TradingView username.
3. Complete hosted Lemon Squeezy checkout.
4. Payment is confirmed.
5. TradingView access is reviewed and granted manually.
6. Setup instructions are sent.

Pricing:

Free Preview - `$0`
- preview only
- preview/product updates
- no live TradingView access
- no invite-only indicator access
- CTA: `[PREVIEW] See Free Preview`

Standard Beta - `$29.90`
- core RC-1 beta access
- hosted Lemon Squeezy checkout
- manual TradingView access after review
- CTA: `[CMD+B] Get Beta Access`

Extended Beta - `$49.90`
- everything in Standard Beta
- priority beta feedback
- deeper setup guidance
- earlier iteration notes
- CTA: `[CMD+B] Get Beta Access` or `Get Extended Beta`

Footnote:

`Free Preview does not include live TradingView access. Checkout is hosted by Lemon Squeezy; TradingView access is granted manually after payment confirmation and review.`

## Implementation Phase 9: Founder-Led Beta

Build section:

Headline:

`Access is intentionally manual - for now.`

Copy:

`During beta, access is intentionally manual. Early users help shape dashboard clarity, wording, and setup flow before wider release.`

Founder note:

`I review every activation by hand right now. It is slower on purpose - it keeps the tool honest while the doctrine is still being shaped.`

Allowed line:

`Feedback links open after the first beta cohort.`

Do not add Discord/X/Telegram links or fake community claims.

## Implementation Phase 10: Beta Funnel Pages

Align:
- `/beta`
- `/beta/free-access`
- `/beta/onboarding`
- `/beta/tradingview-access`
- `/beta/faq`
- `/tradingview-setup`

Acceptance:
- `/beta` anchors resolve to real elements.
- Free Preview path never implies live TradingView access.
- Paid path clearly opens Lemon Squeezy checkout and waits for manual access review.
- no 7-day wording.
- no instant access.

## Implementation Phase 11: Metadata And Social

Review:
- `app/layout.tsx`
- `app/opengraph-image.tsx`

Use:
- "Most charts do not deserve attention today."
- "Does this chart deserve attention?"
- "Chart triage for TradingView."

No:
- signals
- profit
- performance
- urgency claims

## Validation

Run and report:

```powershell
git status --short
git diff --name-status
rg -n -i "\$19|\$39|7-Day Free Access|7-day|instant access|live trial|Pro Beta|win-rate|profit promise|performance result" app lib
rg -n -i "buy|sell|entry|exit|target|signal|prediction" app/designs/rangeclarity-fox-brand-v1 app/beta app/tradingview-setup lib/notifyAdminEmail
npm run lint
npm run typecheck
npm run build
```

If `typecheck` or `build` fails because `@playwright/test` is missing:
- do not install packages
- do not edit `package.json`
- do not edit `package-lock.json`
- report as known package-level blocker requiring approval

## Final Report Format

Return:

1. PASS / BLOCKED
2. Files changed
3. Blockers fixed
4. Blockers remaining
5. Pine edited? must be no
6. Package/env edited? must be no
7. Pricing truth status
8. Free Preview truth status
9. Lemon/manual access truth status
10. No-signal language status
11. Mobile 390/430/768 status
12. Desktop 1440/1920 status
13. Validation command results
14. Recommended commit split

Stop before commit/push/staging.


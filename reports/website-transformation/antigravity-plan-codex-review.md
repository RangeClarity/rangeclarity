# AntiGravity Plan Codex Review

Mode: read-only strategy / UX / implementation review.

Repo lock verified:
- Root: `C:/Users/USER/Claude/Projects/RangeClarity`
- Branch: `landing-mobile-cta-polish`
- Latest commit: `e0c4204 pine: add RC-1 beta triage indicator with diagnostics`

## Review Status

PARTIAL.

The exact `implementation_plan.md` referenced in the mission was not found under the repo. I searched for `implementation_plan.md`, `*implementation*plan*.md`, and related phrases. The available inputs were:
- `docs/design/framer-v2/FRAMER_V2_SOURCE_OF_TRUTH.md`
- existing website transformation specs/reports
- the current transformed website files
- the supplied Framer v2 / AntiGravity screenshots
- current blocker findings from the dirty worktree

Because the named plan is missing, the AntiGravity plan cannot be approved as-is. The screenshot direction is strong enough to execute after Codex corrections are folded into a final Claude/Fable prompt.

## Verdict

REVISE_PLAN_BEFORE_EXECUTION.

## What Works

- Direction E, the 10-chart attention test, is the strongest hero structure because it proves the doctrine immediately: most charts do not deserve attention.
- Direction A, terminal authority, is the right visual discipline layer when kept clinical and quiet rather than hacker-themed.
- CMD+B / PREVIEW CTA styling is useful in the hero and pricing sections because it makes conversion controls feel native to the interface.
- The latest screenshots are materially more memorable than the earlier safe Framer implementation.
- Pricing, access pipeline, no-signals manifesto, product report card, and founder-led beta sections are all present in the screenshot direction.
- Semantic color separation works: teal for action, amber only for WATCH/state semantics.

## Risks

- The repo currently still contains the older safer homepage implementation. It uses the report card hero first, larger rounded cards, and a more generic dark SaaS rhythm than the latest screenshots.
- CMD+B styling can become too developer-like if used everywhere. Use it primarily for conversion command controls, not every navigational link or label.
- Stacked scan cards can improve the hero if they remain readable and asymmetrical; they can become clutter if the report card, attention grid, and CTA all compete at the same visual weight.
- Custom layout dividers can make the page ownable, but bright blue selection-like outlines or excessive divider frames will look like accidental editor focus states.
- Current CSS still uses many 8-16px radii and gradient panel backgrounds. The final pass should move toward sharper 2-4px terminal surfaces with dry solid borders.
- Teal is currently more than an action trigger in places. The final design should prevent teal accent bleed into general decoration.

## Product Truth Review

Preserve:
- RangeClarity answers "Does this chart deserve attention?"
- RC Score is permission, not prediction.
- High clarity is rare by design.
- No signals, targets, predictions, profit promises, or financial advice.
- Standard Beta is `$29.90`.
- Extended Beta is `$49.90`.
- Checkout is hosted by Lemon Squeezy.
- TradingView access is manual after payment confirmation and review.
- Free Preview is preview/product updates/lead capture only, not live TradingView access.

## Current Blockers To Fold Into Execution

1. `lib/notifyAdminEmail.ts` still contains stale Free Preview email copy:
   - "7-Day Free Access"
   - "Your 7-day access begins..."
   - admin instruction to manually add a free preview request to TradingView

2. `StickyCtaBar.tsx` is unimported and references `mCtaPrimary` / `mCtaSecondary`, which are not present in the current CSS module. Delete it if unused, or fully rewrite and import it intentionally.

3. Package-level validation remains blocked by missing `@playwright/test` for `tests/playwright.config.ts`. The redesign prompt must not install packages or edit `package.json` / `package-lock.json`; it should report this as a package-level blocker requiring approval.

4. Stale public/internal copy remains outside the primary transformed route:
   - `app/command-center/CommandCenter.tsx` still mentions `$29/mo`, `Pro Beta`, `$49/mo` as internal command-center copy.
   - old design routes still contain legacy sample prices and "7-Day Free Access"; these should not block the primary website unless those routes are public/live, but the final copy scan must report them.

## Design Direction Decision

Use the latest screenshot direction as the implementation target: Direction E as the master structure, with Direction A as the discipline layer.

The hero should lead with the "Most charts do not deserve attention today" thesis, a terminal attention scan of 10 charts, and the product report card stacked beside or below it. The report card should remain a product proof object, but not replace the attention scan as the first impression.

Use CMD+B CTAs in hero and pricing only. Elsewhere use restrained text links or simple rectangular controls.

Fox brand should be a mature nav badge / seal / geometric motif, not a foreground mascot.

## Section Order

1. Hero: "Most charts do not deserve attention today" + attention scan + report card + CMD+B / PREVIEW CTAs
2. Product Proof: One read, four lines
3. 10-Chart Attention Test
4. Noise vs Clarity
5. No-Signals Doctrine
6. Manual Access Pipeline
7. Paid Beta Pricing
8. Founder-Led Beta
9. FAQ
10. Final CTA

## Recommendation

Proceed only with a revised Claude/Fable execution prompt. Do not approve the missing AntiGravity plan as-is. The final prompt must explicitly combine the latest screenshot direction with blocker cleanup, copy truth, mobile acceptance criteria, and package/Pine constraints.

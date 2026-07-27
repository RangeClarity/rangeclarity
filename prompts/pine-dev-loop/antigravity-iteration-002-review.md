# AntiGravity Review Prompt: Iteration 002 Dashboard Card v2

You are reviewing RangeClarity RC-1 after Claude implemented Dashboard Card v2.

Product positioning:

No signals. No hype. Just chart clarity.

Review goal:

Determine whether Dashboard Card v2 solves the visual clarity problems without weakening the disciplined negative-first product experience.

## Context

Previous critique:

- Dashboard looked like a generic multi-row TradingView table.
- Main verdict was diluted.
- Default view showed too much Pro detail.
- Latest Clarity Mark dot was too close to, clipped by, or obscured by TradingView right-axis price tags.
- State History Strip, Missing Piece, muted MA ribbon, desaturated S/R, and rare CLEAR behavior were working and should be preserved.

Patch intent:

- Default display mode should open in Essential.
- Essential should show exactly four content rows:
  1. State
  2. Missing Piece
  3. Phase
  4. Chase
- Pro/Debug should remain available but opt-in.
- Internal gridlines should be minimized or removed.
- The dashboard should read more like a premium calm card/HUD.
- Latest Clarity Mark should be visible and shifted away from price-axis tags without looking like a signal.
- No Patch D features should appear.

## Screenshots To Review

Review these charts after the patch:

- META 1W
- NVDA 1W
- MSTR 1D
- SPX 1D
- META 1D
- SPY 1D

For each chart, inspect modes if provided:

- Essential
- Pro
- Debug

If only one mode is provided, prioritize Essential/default review and note missing evidence.

## Review Questions

1. Default / Essential

- Does the indicator open in Essential by default?
- Does Essential show exactly four content rows?
- Are title, footer, score, Pro rows, and Debug internals absent from Essential?
- Does Missing Piece remain visible and useful?
- Is State visually dominant enough?

2. Card feel

- Does the dashboard still read like a spreadsheet/table?
- Are internal gridlines removed or sufficiently muted?
- Does the outer frame feel premium/calm rather than generic?
- Is hierarchy clear at a glance?
- Is text readable without feeling dense?

3. Pro / Debug

- Are Pro details still accessible and useful?
- Does Pro feel intentionally more detailed rather than default clutter?
- Are Debug internals available only in Debug?
- Does Debug remain useful for QA without polluting default UX?

4. Clarity Mark

- Is the latest dot visible on each chart?
- Is it clear of the right-axis price tags?
- Does the x-left/y-lift offset feel natural?
- Does it look like a current-state mark, not a trade marker?
- Does it avoid arrows, labels, targets, or action-like cues?

5. Preserve working elements

- State History Strip transition emphasis preserved?
- Muted MA ribbon preserved?
- Desaturated S/R and earned-zone calmness preserved?
- Missing Piece wording preserved?
- CLEAR still rare and disciplined?
- No HTF Alignment, Relative Strength, Regime Band, or Patch D features added?

## Scoring

Score each category 0-3:

- Premium feel
- Clarity
- Noise control
- Uniqueness
- Trust

Also provide:

- Overall verdict: Approve / Needs minor visual polish / Hold
- One-sentence diagnosis
- Biggest remaining visual risk
- Whether another patch is needed before Patch D

## Expected Output

Return:

1. Overall verdict
2. Per-chart notes
3. Mode-specific notes
4. Scores
5. Must-fix issues, if any
6. Nice-to-have issues, if any
7. Recommendation: proceed, minor patch, or hold

Do not suggest adding new features. Focus only on Dashboard Card v2 and Clarity Mark visibility.

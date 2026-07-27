# Iteration 002 Dashboard Card v2 Technical Plan

## AntiGravity Summary

AntiGravity's view: the negative-first engine is working and trust risk is low, but the dashboard still feels like a generic multi-row TradingView table. Missing Piece, the muted MA ribbon, desaturated zones, and transition-focused State History Strip should be preserved. The next patch should be Dashboard Card v2: cleaner card, 4-row Essential, and a latest Clarity Mark that does not collide with right-axis price tags. No Patch D features.

## Repo Lock

Pass.

- `pwd`: `C:\Users\USER\Claude\Projects\RangeClarity`
- `git rev-parse --show-toplevel`: `C:/Users/USER/Claude/Projects/RangeClarity`
- `git branch --show-current`: `landing-mobile-cta-polish`
- `git status --short`: already dirty, including `M app/api/beta-signup/route.ts`, untracked `pine/rangeclarity_beta_demo.pine`, docs/prompts/reports, and git ignore permission warnings.

Only `pine/rangeclarity_beta_demo.pine` was inspected. No Pine file was edited.

## Current Code Findings

- Inputs: `displayMode` defaults to `Pro` near line 62: `input.string("Pro", "Display mode", options=["Essential","Pro","Debug"], ...)`.
- Mode gate: `proOrDebug = displayMode == "Pro" or displayMode == "Debug"` near line 492.
- Score engine: lens-cap engine is near lines 321-407. `rcScore` is the min of `capTrend`, `capRegime`, `capExt`, `capMomo`; `clearVeto` and `rcState` follow. Do not touch this.
- Product display variables: `missingPiece`, `structPhase`, `chaseRisk`, `markText` are near lines 448-476.
- Dashboard: table code starts near line 627. Current table is `2 x 20` near line 663 with `bgcolor=panelBg`, soft `frame_color`, `frame_width=1`, and `border_width=0`.
- Current Essential rows: exactly `State`, `Missing Piece`, `Phase`, `Chase`. Current title and footer are gated to Pro/Debug.
- Current Pro rows: header, the 4 core rows, `MA Structure`, `Trend`, `Regime`, `Location`, `Zone Quality`, footer.
- Current Debug rows: Pro rows plus `Caps T/R/L/M`, `ADX +DI/-DI`, `slopeConfirms`, `Structure`, `Trend Quality`, `Extension`, `RC Score`.
- Clarity Mark: one reusable `var label clarity` near lines 541-559. Non-Debug is `label.style_circle` with empty text. Current file already uses `size.small` and `close + nz(atr, 0) * 0.08` y-lift.

## Why Screenshots Showed 9 Rows

Primary answer: B. The default mode is still Pro, so screenshots taken with default settings can show nine content rows: four core rows plus five Pro rows.

Secondary answer: C. Header/footer make Pro/Debug feel denser, though current Essential already removes them.

Not supported by current code: A or E. Essential is not currently leaking Pro rows. D remains possible because the file already contains C.1-style changes, so screenshots may reflect an earlier/stale version.

## Verified Pine API Context

Official TradingView docs confirm table-level styling APIs: `table.new` optional `bgcolor`, `frame_color`, `frame_width`, `border_color`, `border_width`; setters include `table.set_bgcolor`, `table.set_frame_color`, `table.set_frame_width`, `table.set_border_color`, `table.set_border_width`. Cell APIs include `table.cell`, `table.cell_set_bgcolor`, `table.cell_set_text_color`, `table.cell_set_text_size`, and `table.cell_set_text_halign`.

Do not use nonexistent per-cell border APIs such as `table.set_cell_border_width`.

Docs:
- https://www.tradingview.com/pine-script-docs/visuals/tables/
- https://www.tradingview.com/pine-script-docs/visuals/text-and-shapes/

## Dashboard Card v2 Plan

Recommendation: change default `displayMode` from `Pro` to `Essential`.

Reason: RangeClarity is a triage product. The first view should be the cleanest state readout. Pro/Debug should be opt-in. This is a display default only; TradingView may persist old input settings, so QA must remove/re-add or reset settings to verify default behavior.

Essential Card v2 should show exactly four visible content rows:

1. `State`: `rcState`, right-aligned, state-colored, `size.large`.
2. `Missing Piece`: `missingPiece`, right-aligned, readable, immediately under State.
3. `Phase`: `structPhase`, right-aligned, colored through `colorFor()`.
4. `Chase`: `chaseRisk`, right-aligned, colored through `colorFor()`.

Essential should not show title, footer, RC Score, MA Structure, Trend, Regime, Location, Zone Quality, or Debug internals.

Pro should keep the four core rows and add MA Structure, Trend, Regime, Location, Zone Quality. Debug should keep internals Debug-only.

Card styling should stay simple:

- Keep table size `2 x 20` to avoid row-index risk.
- Keep `border_width=0` for no internal spreadsheet grid.
- Keep one subtle outer frame, or soften it further with high transparency.
- Use uniform `panelBg` on cells.
- Keep any title/header Pro/Debug-only.
- Avoid fake rounded corners, spacer-grid hacks, extra tables, and unsupported APIs.

## Clarity Mark Offset Plan

Current y-lift helps but may not solve right-axis tag collision because x is still `bar_index`. For Dashboard Card v2, use a small x-left plus y-lift for the non-Debug dot:

```pine
markX = debugMark ? bar_index : math.max(bar_index - 1, 0)
markY = close + nz(atr, 0) * 0.10
```

Use `(markX, markY)` in `label.new()` and `label.set_xy()`. Keep one reusable label, `label.style_circle`, empty text, `size.small`, and no arrow-like shape. Keep Debug pill behavior unless QA shows clipping.

Avoid `bar_index + 1`: it moves toward the price scale and introduces future-bar weirdness. A one-bar left offset is compile-safe but has semantic risk: it can look attached to the previous candle. QA must confirm it still reads as a current-state marker near the latest price action.

## Preserve / Do Not Touch

Preserve negative-first scoring, CLEAR rarity, Missing Piece wording, State History Strip transition scaling, muted MA ribbon, S/R and earned-zone behavior, no-signal doctrine, `rcScore`, `rcState`, and Essential/Pro/Debug structure.

Do not change: `clearMin`, `watchMin`, `slopeMin`, `capTrend`, `capRegime`, `capExt`, `capMomo`, `clearVeto`, `rcScore`, `rcState`, or any scoring/lens-cap logic.

## Risks

- Table compile risk from unsupported APIs.
- Row index risk if table dimensions are reduced.
- TradingView input persistence can hide the new default.
- One-bar-left marker can look like previous-bar state.
- Dot can become signal-like if enlarged too much, given text, or changed to arrows.
- Pro/Debug rows can regress if gates are changed too broadly.
- Object limits if the single reusable label becomes per-bar labels.

## Exact Implementation Scope

Allowed file: `pine/rangeclarity_beta_demo.pine`.

Edit only:

1. Input default near line 62: `Pro` -> `Essential`.
2. Dashboard section near lines 627-732: preserve 4-row Essential and Pro/Debug gates; no score in Essential.
3. Clarity Mark section near lines 541-559: introduce non-Debug `markX` left offset and slightly stronger y-lift.

Non-goals: no score changes, no Patch D features, no website/app/package/payment/production Pine/Agent Box changes, no commit, no push, no staging.

## QA Checklist

Charts: META 1W, NVDA 1W, MSTR 1D, SPX 1D, META 1D, SPY 1D.

Modes: Essential, Pro, Debug.

Check each chart:

- Compile clean.
- Reset/re-add confirms default opens in Essential.
- Essential has exactly four rows: State, Missing Piece, Phase, Chase.
- Pro rows remain available.
- Debug rows remain available.
- Missing Piece is visible and unchanged.
- Clarity Mark is visible and not clipped by price tags.
- Dot does not look like a signal marker.
- State History Strip preserved.
- MA ribbon preserved.
- No new visual noise.
- Data Window `rcScore`, caps, and `rcStateCode` unchanged versus pre-patch.

## Recommended Next Step

Proceed with Dashboard Card v2 as a visual-only patch by Claude Code, then send the requested screenshots to AntiGravity for review before any Patch D work.

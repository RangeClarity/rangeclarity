# Claude Code Prompt: Iteration 002 Dashboard Card v2

MISSION: RangeClarity RC-1 Pine Dev Loop - Iteration 002 Dashboard Card v2

Mode: IMPLEMENT ONLY THE APPROVED VISUAL PATCH. No commit, no push, no staging.

## REPO LOCK - READ FIRST

Repo:
C:\Users\USER\Claude\Projects\RangeClarity

Expected branch:
landing-mobile-cta-polish

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
```

Continue only if:

- repo root is `C:\Users\USER\Claude\Projects\RangeClarity`
- branch is `landing-mobile-cta-polish`

The working tree may already be dirty. Do not touch unrelated dirty files, especially `app/api/beta-signup/route.ts`.

## Allowed File

- `pine/rangeclarity_beta_demo.pine`

## Forbidden Files / Areas

- `RangeClarity_Core.pine`
- `pine/rangeclarity_ultimate_core.pine`
- `app/**`
- `lib/**`
- `components/**`
- `package.json`
- `package-lock.json`
- website/payment files
- Agent Box files
- unrelated dirty files

## Hard Rules

- Do not commit.
- Do not push.
- Do not stage.
- Do not use `git add -A`.
- Do not change score logic.
- Do not add HTF Alignment.
- Do not add Relative Strength.
- Do not add Regime Band.
- Do not add any Patch D features.
- Do not add signal-like language, arrows, targets, or hype.

## Product Goal

Implement Dashboard Card v2 as a visual-only cleanup:

1. Default view should be clean triage.
2. Essential must show exactly four visible content rows.
3. Pro/Debug detail must remain available but opt-in.
4. Dashboard should feel like a calm card/HUD, not a spreadsheet.
5. Latest Clarity Mark should be visible and shifted away from right-axis price tags without becoming a signal.

## Exact Changes

### 1. Default Display Mode

In the inputs section, change the default `displayMode` from `Pro` to `Essential`:

```pine
displayMode = input.string("Essential", "Display mode", options=["Essential","Pro","Debug"], ...)
```

Keep the options unchanged.

### 2. Essential Dashboard Rows

In the dashboard section, ensure Essential renders exactly these four content rows:

1. `State`
2. `Missing Piece`
3. `Phase`
4. `Chase`

Essential must not show:

- title/header
- footer
- `RC Score`
- `MA Structure`
- `Trend`
- `Regime`
- `Location`
- `Zone Quality`
- Debug internals

Current code may already gate title/footer to Pro/Debug. Preserve or correct that behavior.

### 3. Pro / Debug Structure

Pro must still show the four core rows plus:

- `MA Structure`
- `Trend`
- `Regime`
- `Location`
- `Zone Quality`

Debug must still add internals only in Debug:

- `Caps T/R/L/M`
- `ADX +DI/-DI`
- `slopeConfirms`
- `Structure`
- `Trend Quality`
- `Extension`
- `RC Score`

### 4. Card Styling

Use only Pine table APIs that exist:

- `table.new(... bgcolor=..., frame_color=..., frame_width=..., border_color=..., border_width=...)`
- `table.set_bgcolor`
- `table.set_frame_color`
- `table.set_frame_width`
- `table.set_border_color`
- `table.set_border_width`
- `table.cell`
- `table.cell_set_bgcolor`
- `table.cell_set_text_color`
- `table.cell_set_text_size`
- `table.cell_set_text_halign`

Do not use `table.set_cell_border_width` or any fake per-cell border API.

Preferred card approach:

- Keep table dimensions `2, 20` to avoid Pro/Debug row-index risk.
- Keep `border_width=0` for no internal gridlines.
- Use one subtle outer frame, high transparency.
- Use uniform `panelBg` for cells.
- Keep header/title Pro/Debug-only.
- Do not create extra layout tables or rounded-corner hacks.

### 5. Clarity Mark Offset

In the Clarity Mark section, keep one reusable `var label clarity`.

For non-Debug:

- Keep `label.style_circle`.
- Keep empty text.
- Keep `size.small`.
- Shift slightly left of the right-axis price tags.
- Add/keep slight y-lift.

Recommended implementation shape:

```pine
markX = debugMark ? bar_index : math.max(bar_index - 1, 0)
markY = close + nz(atr, 0) * 0.10
```

Use `(markX, markY)` in both `label.new()` and `label.set_xy()`.

Do not use `bar_index + 1`. Do not use arrows. Do not create per-bar labels. Do not add text to the non-Debug dot.

If `math.max(bar_index - 1, 0)` has type issues, use a typed int variable or a ternary that compiles cleanly, for example:

```pine
int markX = debugMark ? bar_index : (bar_index > 0 ? bar_index - 1 : bar_index)
```

## Do Not Touch Logic

Leave all of these unchanged:

- `clearMin`
- `watchMin`
- `slopeMin`
- `capTrend`
- `capRegime`
- `capExt`
- `capMomo`
- `clearVeto`
- `rcScore`
- `rcState`
- scoring/lens-cap engine
- Missing Piece wording
- State History Strip logic
- MA ribbon logic
- S/R and earned-zone logic

## Validation

After editing:

1. Report the diff summary.
2. Confirm Pine file is the only edited code file.
3. Confirm no score logic changed.
4. Confirm no commit/push/stage was performed.

TradingView QA checklist:

Charts:

- META 1W
- NVDA 1W
- MSTR 1D
- SPX 1D
- META 1D
- SPY 1D

Modes:

- Essential
- Pro
- Debug

Check:

- compile clean
- default opens in Essential after reset/re-add
- Essential exactly four rows: State, Missing Piece, Phase, Chase
- Pro rows still available
- Debug rows still available
- Missing Piece visible and unchanged
- Clarity Mark visible and not clipped by price tags
- dot does not look like a signal marker
- State History Strip preserved
- MA ribbon preserved
- no new visual noise
- no score logic change in Data Window outputs

Final response must include:

- files changed
- exact behavior changes
- validation performed
- any TradingView compile/QA limitations
- confirmation: no commit, no push, no staging

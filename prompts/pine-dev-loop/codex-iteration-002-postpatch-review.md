# Codex Postpatch Review Prompt: Iteration 002 Dashboard Card v2

MISSION: Review Claude's Dashboard Card v2 patch after implementation.

Mode: READ-ONLY CODE REVIEW.

Do not edit files. Do not commit. Do not push. Do not stage. Do not use `git add -A`.

## REPO LOCK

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

## Scope

Target file to review:

- `pine/rangeclarity_beta_demo.pine`

Allowed supporting reads:

- `reports/pine-dev-loop/iteration-002-dashboard-card-v2-technical-plan.md`
- `prompts/pine-dev-loop/claude-iteration-002-dashboard-card-v2.md`

Forbidden:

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

## Review Goal

Determine whether Claude's patch safely implemented Dashboard Card v2 without changing score logic, adding Patch D features, or creating Pine compile/runtime risk.

## Required Checks

1. Git / scope

- What files changed?
- Was only `pine/rangeclarity_beta_demo.pine` modified for implementation?
- Were forbidden files touched?
- Were there unrelated dirty files before/after?
- Was anything staged, committed, or pushed?

2. Default mode

- Did default `displayMode` change from `Pro` to `Essential`?
- Are options still exactly `Essential`, `Pro`, `Debug`?
- Note TradingView input persistence risk for QA.

3. Essential Card v2 rows

- Essential renders exactly four content rows:
  - State
  - Missing Piece
  - Phase
  - Chase
- Essential does not render title/header, footer, RC Score, Pro rows, or Debug internals.
- Pro rows remain available.
- Debug internals remain Debug-only.

4. Table/card styling

Verify only supported Pine table APIs are used:

- `table.new`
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

Flag any unsupported or suspicious API, especially `table.set_cell_border_width`.

Check that table dimensions remain safe for Pro/Debug row count, preferably `2 x 20`.

5. Clarity Mark

- Is latest mark still one reusable `var label`?
- Is non-Debug still a circle with empty text?
- Is it still `size.small` or similarly calm?
- Does it avoid `bar_index + 1`?
- Does any left offset create semantic risk by appearing attached to the previous candle?
- Is y-lift guarded with `nz(atr, 0)` or equivalent?
- Are no arrows, targets, or action-like cues introduced?

6. Preserve logic

Confirm these are unchanged:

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
- score/lens-cap engine
- Missing Piece wording
- State History Strip logic
- MA ribbon logic
- S/R and earned-zone logic

7. Patch D guardrail

Confirm none were added:

- HTF Alignment
- Relative Strength
- Regime Band
- AI features
- backend/app/payment changes
- new signal-like features

8. Compile/runtime risks

Identify risks from:

- table row indices
- unsupported table APIs
- stale cells after mode changes
- label x/y types
- object limits
- chart visual ambiguity
- Pro/Debug regression

## QA Checklist To Require From Claude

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

Checks:

- compile clean
- default opens in Essential after reset/re-add
- Essential exactly four rows
- Pro rows present
- Debug rows present
- Missing Piece visible
- Clarity Mark clear of price tags
- dot not signal-like
- State History Strip preserved
- MA ribbon preserved
- no score logic change

## Output Format

Return:

1. Technical verdict: Approve / Hold / Needs fix
2. Findings ordered by severity, with file/line references
3. Scope compliance
4. Score logic safety
5. Table/card safety
6. Clarity Mark safety
7. QA gaps
8. Recommended next action

If no issues are found, say that clearly and list residual QA risks.

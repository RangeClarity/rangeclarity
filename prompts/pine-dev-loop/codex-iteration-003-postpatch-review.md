# Codex Postpatch Review Prompt - Iteration 003 Patch D1

MISSION: Review Claude's Patch D1 implementation.

Patch: Missing-to-Clear / Diagnostic Depth v1.

Mode: READ-ONLY CODE REVIEW.

Do not edit files. Do not stage. Do not commit. Do not push. Do not use `git add -A`.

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

Supporting reads allowed:

- `reports/pine-dev-loop/iteration-003-next-patch-plan.md`
- `output/pine-dev-loop-iteration-003-next-patch-plan.json`
- `prompts/pine-dev-loop/claude-iteration-003-next-patch.md`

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

Determine whether Claude implemented Patch D1 safely as display-only diagnostic depth, without changing score logic, adding Patch D features outside scope, or degrading Dashboard Card v2.

## Required Checks

1. Scope / git

- What files changed?
- Were forbidden files touched?
- Was anything staged, committed, or pushed?
- Did unrelated dirty files remain untouched?

2. Essential dashboard

- Essential still has exactly four content rows: State, Missing Piece, Phase, Chase.
- No fifth Essential row.
- No score, Pro rows, Debug internals, title, or footer in Essential.
- Default display mode remains Essential.

3. Missing Piece / diagnostic depth

- Missing Piece is more specific and useful.
- It remains short enough for the card.
- It uses existing variables only.
- It remains descriptive chart-triage context.
- It does not use buy/sell/long/short/entry/exit/target/stop/prediction language.

4. Pro / Debug

- Pro diagnostic row, if added, is at most one row.
- Pro does not regain spreadsheet density.
- Debug caps and internals remain available.
- Diagnostic explanation aligns with the binding cap/lens shown in Debug.

5. Score logic safety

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
- lens-cap min-combine logic

If any changed, mark as blocking unless explicit approval is present.

6. Patch D guardrails

Confirm none were added:

- HTF Alignment
- Relative Strength
- Regime Band
- request.security calls
- benchmark inputs
- new chart objects
- arrows/targets/signal-like visuals

7. Preservation

- Dashboard Card v2 styling preserved.
- Clarity Mark behavior preserved.
- State History Strip preserved.
- MA ribbon preserved.
- S/R and earned-zone behavior preserved.
- Data Window outputs preserved.
- Alerts remain descriptive and confirmed-bar gated.

8. Compile/runtime risk

Flag:

- overly long strings likely to overflow the card
- fragile nested ternaries
- type issues
- row-index issues
- mode-gating mistakes
- stale cells after mode switching
- object-limit changes

## QA Checklist To Require

Charts:

- META 1D
- CRWD 1D
- MSFT 1D
- NVO 1D
- PGY 1D
- ALM 1D
- LMND 1D
- SPY 1D
- NVDA 1D
- AVGO 1D
- MSTR 1W
- META 1W
- SPX 1W

Modes:

- Essential
- Pro
- Debug

Checks:

- compile clean
- Essential exactly four rows
- Missing Piece more specific but not advice
- Pro diagnostic helps without clutter
- Debug caps align with diagnostic
- no score/state change on same bars
- CLEAR remains rare
- no signal-like wording or visuals

## Output Format

Return:

1. Technical verdict: Approve / Hold / Needs fix
2. Findings ordered by severity with file/line references
3. Scope compliance
4. Score logic safety
5. Diagnostic copy safety
6. Dashboard mode safety
7. QA gaps
8. Recommended next action

If no issues are found, say so clearly and list residual TradingView QA risks.

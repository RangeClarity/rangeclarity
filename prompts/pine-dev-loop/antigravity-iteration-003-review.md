# AntiGravity Review Prompt - Iteration 003 Patch D1

Review RangeClarity RC-1 after Patch D1: Missing-to-Clear / Diagnostic Depth v1.

Product doctrine:

- No signals.
- No buy/sell.
- No entry/exit.
- No targets.
- No prediction.
- No financial advice.
- RC Score is permission, not prediction.
- The product answers: Does this chart deserve attention?

## Patch Intent

Patch D1 should make the diagnostic explanation more useful without changing score logic or adding visual noise.

Expected behavior:

- Essential remains exactly four rows: State, Missing Piece, Phase, Chase.
- Missing Piece is more specific and useful.
- Pro may include one concise diagnostic row such as Limiter or Why Not CLEAR.
- Debug caps and internals remain available.
- No HTF Alignment, Relative Strength, or Regime Band.
- No new chart objects.
- No score/state logic changes.

## Screenshots / Charts To Review

Review these charts if provided:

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

## Review Questions

1. Essential clarity

- Does Essential still show exactly four rows?
- Is Missing Piece more specific than before?
- Is the explanation useful in 3 seconds?
- Is it short enough to avoid crowding the card?
- Does it avoid advice language?

2. Diagnostic quality

- Does the Missing Piece match the apparent chart condition?
- Does it identify the limiting issue: structure, regime, location/extension, momentum, or shock/conflict?
- Does it reduce uncertainty without implying a trade action?
- Does it preserve CLEAR rarity and discipline?

3. Pro mode

- If a Pro diagnostic row was added, does it help?
- Does Pro remain opt-in detail rather than default clutter?
- Did Pro become spreadsheet-like again?
- Would replacing an old row have been better than adding a new row?

4. Debug alignment

- Do caps and Debug internals support the displayed diagnostic?
- Does Debug remain useful for QA?
- Are there any mismatches where Missing Piece says one thing and caps imply another?

5. Preservation

- Dashboard Card v2 still premium?
- State History Strip preserved?
- MA ribbon preserved?
- Clarity Mark behavior preserved?
- No HTF/RS/Regime Band slipped in?
- No signal-like language or visual behavior?

## Scoring

Score 0-3:

- Diagnostic usefulness
- Essential clarity
- No-signal safety
- Visual calm
- Trust / false-confidence control
- Beta readiness

## Output Format

Return:

1. Overall verdict: Approve / Needs minor copy polish / Hold
2. One-sentence diagnosis
3. Per-chart notes
4. Mode-specific notes
5. Scores
6. Must-fix issues
7. Nice-to-have issues
8. Recommendation before any next patch

Do not recommend adding HTF, Relative Strength, or Regime Band in this review unless the diagnostic layer clearly passes.

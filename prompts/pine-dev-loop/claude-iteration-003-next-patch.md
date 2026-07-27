# Claude Code Prompt - Iteration 003 Patch D1 Missing-to-Clear Diagnostic Depth v1

MISSION: RangeClarity RC-1 Pine Dev Loop - Iteration 003

Patch: D1 - Missing-to-Clear / Diagnostic Depth v1

Mode: IMPLEMENT ONLY AFTER EXPLICIT HUMAN APPROVAL.

Do not proceed unless Dean has explicitly approved Patch D1 implementation.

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

The working tree may already be dirty. Do not touch unrelated dirty files. Do not stage, commit, or push.

## Allowed File

Implementation file:

- `pine/rangeclarity_beta_demo.pine`

Allowed reports/state files if needed after implementation:

- `reports/pine-dev-loop/**`
- `prompts/pine-dev-loop/**`
- `output/**`

Use explicit paths only. Do not use `git add -A`.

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

## Product Doctrine

RangeClarity answers: Does this chart deserve attention?

It does not answer: Should I buy or sell?

Hard rules:

- No buy/sell.
- No long/short.
- No entry/exit.
- No targets/stops.
- No arrows.
- No prediction.
- No profit promises.
- No financial advice.
- RC Score is permission, not prediction.
- False confidence is the enemy.
- CLEAR must remain rare.

## Exact Implementation Goals

Implement Patch D1 as display-only diagnostic depth.

### Essential Mode

Preserve exactly four visible content rows:

1. State
2. Missing Piece
3. Phase
4. Chase

Do not add a fifth Essential row. Do not show score or internals in Essential.

Improve the Missing Piece value so it is more specific and useful while staying short.

### Pro Mode

Keep existing Pro rows available.

Add at most one short diagnostic detail row, for example:

- `Limiter`
- or `Why Not CLEAR`

The value should summarize the binding lens/context in plain descriptive language. If adding one row makes Pro feel too dense, prefer replacing the less critical `Zone Quality` Pro row with the diagnostic row instead of expanding the card.

### Debug Mode

Keep current Debug internals and RC Score. You may expose a display-only diagnostic text in Debug if useful, but do not replace the caps row.

## Existing Variables To Reuse

Use existing engine/product variables only. Useful inputs include:

- `rcState`
- `rcScore`
- `minCap`
- `clearVeto`
- `capTrend`
- `capRegime`
- `capExt`
- `capMomo`
- `trendState`
- `regime`
- `regimeState`
- `shock`
- `extensionState`
- `momoState`
- `structure`
- `bias`
- `slopeConfirms`
- `hasDirStruct`
- `extended`
- `bigMove`
- `nearSup`
- `nearRes`
- `midRange`
- `rangeZone`
- `rangePos`
- `maStack`
- `trendSimple`
- `trendQuality`
- `locationTxt`
- `zoneQualityTxt`
- `chaseRisk`

Suggested display-only variables:

- `bindingLens`
- `diagnosticDetail`
- `proDiagnostic`
- improved `missingPiece`

## Safe Copy Examples

Use short context language such as:

- `Needs cleaner regime`
- `Needs slope-confirmed structure`
- `Too extended from structure`
- `Location not clean enough`
- `Zone quality not strong enough`
- `Momentum not aligned`
- `Chase risk too high`
- `Structure conflict unresolved`
- `Volatility shock unresolved`
- `Breakout not confirmed`

Forbidden copy:

- buy
- sell
- long
- short
- entry
- exit
- target
- stop
- go now
- trade this
- prediction

## Do Not Change Score Logic

Leave these unchanged:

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

If you believe score logic must change, stop and write an approval-required proposal. Do not tune logic in this patch.

## Do Not Add These Features

- HTF Alignment
- Relative Strength
- Regime Band
- AI features
- new request.security calls
- new benchmark inputs
- new chart objects
- new signal-like markers

## Preservation Rules

Preserve:

- Dashboard Card v2 look and Essential 4-row structure.
- default displayMode = Essential.
- Clarity Mark current behavior.
- State History Strip transition behavior.
- desaturated MA ribbon.
- S/R and earned-zone behavior.
- Data Window score/cap outputs.
- alert wording and confirmed-bar gating.

## Validation Steps

Static validation:

1. `git status --short`
2. `git diff -- pine/rangeclarity_beta_demo.pine`
3. Confirm only allowed implementation file changed.
4. Grep added lines for forbidden action terms.
5. Confirm no score logic identifiers changed.
6. Confirm no HTF/RS/Regime Band/request.security additions.
7. Confirm Essential still has exactly four content rows.
8. Confirm no new chart objects were added.

TradingView QA:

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

Check:

- compile clean
- Essential exactly four rows
- Missing Piece is more specific but still short
- Pro diagnostic helps without spreadsheet feel
- Debug caps align with diagnostic explanation
- no score/state change versus pre-patch on same bars
- CLEAR remains rare
- no signal-like wording or visuals
- Card v2, Clarity Mark, State History Strip, and MA ribbon are preserved

## Final Report Requirements

Return:

1. Files changed
2. Exact behavior changes
3. Confirmation: score logic unchanged
4. Confirmation: no HTF/RS/Regime Band
5. Confirmation: no commit, no push, no staging
6. Static validation results
7. TradingView QA status or limitations
8. Any risks requiring AntiGravity review

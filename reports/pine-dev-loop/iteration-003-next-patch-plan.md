# Iteration 003 Next Patch Plan

## Current Status Summary

Iteration 002, Dashboard Card v2, has been implemented and approved in screenshot review. AntiGravity's reviewed charts were AVGO 1D, MSTR 1W, META 1W, and SPX 1W. The important result is that the visual foundation is now good enough to build on: Essential is exactly four content rows, the card no longer feels like a spreadsheet, the Clarity Mark is visible, the State History Strip and muted MA ribbon are working, and the negative-first engine still keeps CLEAR rare.

Repo lock passed for this planning pass:

- pwd: `C:\Users\USER\Claude\Projects\RangeClarity`
- repo root: `C:/Users/USER/Claude/Projects/RangeClarity`
- branch: `landing-mobile-cta-polish`
- git status: already dirty, including unrelated `app/api/beta-signup/route.ts`, untracked target Pine, docs, prompts, reports, and product docs. Unrelated dirty files were not touched.

Mode for this pass: read-only technical and product planning. Pine was inspected but not edited.

## AntiGravity Approval Summary

Approved elements to preserve:

- Essential mode shows exactly four rows: State, Missing Piece, Phase, Chase.
- Dashboard Card v2 is clean, borderless, premium, and not spreadsheet-like.
- Clarity Mark is visible and no longer swallowed by the price label.
- State History Strip works well.
- Desaturated MA ribbon works well.
- Negative-first engine remains disciplined.
- CLEAR remains rare.
- Scores: Premium Feel 3/3, Clarity 3/3, Noise Control 3/3, Trust 3/3.

Nice-to-have warning: on compressed charts, the one-bar-left Clarity Mark can sometimes look attached to the previous candle. Monitor, but do not spend the next full patch on this unless screenshots show it regressing.

## Current Code Findings

Target inspected: `pine/rangeclarity_beta_demo.pine`.

Missing Piece is computed in the product display layer near lines 448-460. It currently reads the engine variables but does not change scoring. Current examples include:

- `Needs to cool off (extended)`
- `Needs a clean regime`
- `Needs breakout confirmation`
- `Needs MAs to stack`
- `Needs slope-confirmed trend`
- `Needs better location`
- `Needs momentum to align`

The binding constraint is already exposed by these variables:

- `capTrend`, `capRegime`, `capExt`, `capMomo`
- `rcScore`, `minCap`
- `clearVeto`
- `trendState`, `regime`, `shock`, `extensionState`, `momoState`
- `structure`, `bias`, `slopeConfirms`, `hasDirStruct`
- `extended`, `bigMove`, `nearSup`, `nearRes`, `midRange`, `rangeZone`, `rangePos`
- `maStack`, `trendSimple`, `trendQuality`, `locationTxt`, `zoneQualityTxt`

The code already has enough inputs to produce better explanation text without changing `rcScore`, `rcState`, thresholds, caps, or vetoes.

Essential can stay exactly four rows. Row 2 can continue to be `Missing Piece`, but the value can become more specific. Pro can expose one short diagnostic detail row without affecting Essential. Debug can keep caps and raw internals.

Current copy is mostly safe. It avoids buy/sell/entry/exit/target language. Existing words such as `Breakout`, `Pullback`, `At support`, and `At resistance` are market-structure context, not action instructions. Keep them descriptive.

## Candidate Scoring Matrix

Scores are 0-3 where 3 is best. For risk criteria, 3 means low risk / safe.

| Candidate | Product value | False-confidence reduction | No-signal safety | Pine safety | Visual noise safety | Beta readiness | Scope control | Score-logic safety | Total |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| A. Missing-to-Clear / Diagnostic Depth v1 | 3 | 2 | 3 | 3 | 3 | 3 | 3 | 3 | 23 |
| B. HTF Alignment v1 | 3 | 3 | 2 | 1 | 1 | 2 | 1 | 2 | 15 |
| C. Relative Strength v1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 3 | 17 |
| D. Regime / Chop Clarity v1 | 3 | 3 | 3 | 2 | 3 | 2 | 2 | 1 | 19 |
| E. State Confidence / Stability v1 | 2 | 2 | 3 | 1 | 3 | 2 | 1 | 0 | 14 |
| F. State History Strip v2 | 2 | 1 | 3 | 3 | 2 | 1 | 3 | 3 | 18 |
| G. Clarity Mark v2 | 1 | 1 | 3 | 2 | 2 | 1 | 3 | 3 | 16 |
| H. No new feature yet | 1 | 2 | 3 | 3 | 3 | 1 | 3 | 3 | 19 |

## Recommended Next Patch

Patch D1 - Missing-to-Clear / Diagnostic Depth v1.

This is the best next move because the strongest observed product asset is Missing Piece, and the current code already exposes the binding lens and structural context needed to improve it. It can make the indicator materially more useful without adding HTF, Relative Strength, regime bands, new data requests, new chart objects, or score changes.

The patch should be display-only. It should deepen explanation, not prediction.

## Proposed Behavior

Essential:

- Preserve exactly four rows: State, Missing Piece, Phase, Chase.
- Keep `Missing Piece` as row 2.
- Improve the Missing Piece value so it is more specific, especially for WATCH/SKIP.
- Do not add a fifth Essential row.

Pro:

- Keep existing Pro rows.
- Add at most one short diagnostic row, for example `Limiter` or `Why Not CLEAR`, showing a compact lens/context explanation.
- If adding a row makes Pro feel too dense in QA, prefer replacing `Zone Quality` with `Limiter` rather than expanding indefinitely.

Debug:

- Keep existing caps and internals.
- Optional: add display-only diagnostic text if needed, but do not add new calculations that affect state.

Safe Missing Piece language examples:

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

Forbidden language:

- buy, sell, long, short, entry, exit, target, stop, go now, trade this, prediction.

## Why Other Candidates Are Deferred

HTF Alignment: valuable, but it introduces `request.security`, lookahead/repaint concerns, UI complexity, and stronger signal-like interpretation. It should not be the first patch after Card v2.

Relative Strength: useful later, but requires benchmark choices and can drift toward performance claims. It is also a new data/context layer.

Regime / Chop Clarity: valuable, but likely tempts score or cap changes. Save for a separate approved logic proposal if QA shows false confidence.

State Confidence / Stability: probably requires state hysteresis or score/state logic changes. Approval-required and not needed immediately after a successful Card v2.

State History Strip v2: already working well. Lower leverage right now.

Clarity Mark v2: monitor the compressed-chart warning, but do not spend the next full product patch on it unless screenshots show real confusion.

No new feature: safe, but AntiGravity approved Card v2 and recommended proceeding. D1 gives meaningful product value with low implementation risk.

## Exact Non-Goals

- No HTF Alignment.
- No Relative Strength.
- No Regime Band.
- No score thresholds/caps/veto changes.
- No new chart objects.
- No new labels, arrows, targets, or signal-like visuals.
- No fifth Essential row.
- No app, website, payments, package, production Pine, Agent Box, or unrelated dirty-file changes.
- No commit, push, stage, or `git add -A`.

## Score Logic Risk

Score logic change required: no.

Patch D1 should not change:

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
- the lens-cap min-combine engine

If implementation discovers a true logic issue, stop and write an approval-required proposal. Do not tune scoring in D1.

## Pine Implementation Risk

Low if the patch is constrained to string variables and dashboard rows. Main risks:

- Long text can overflow the compact dashboard.
- Tie handling when multiple caps equal `minCap` can make the explanation feel arbitrary.
- Pro mode can become dense again if more than one diagnostic row is added.
- New string logic can become hard to read if nested too deeply.
- Copy can accidentally become directive; grep added lines for forbidden terms.

Implementation should prefer simple display-only variables after `mainReason` / product display model:

- `bindingLens`
- `diagnosticDetail`
- `missingPiece`
- optional `proDiagnostic`

## TradingView QA Plan

Use the existing QA protocol and add specific D1 checks.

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

Additional screenshot checks from recent AntiGravity flow:

- AVGO 1D
- MSTR 1W
- META 1W
- SPX 1W

Modes:

- Essential
- Pro
- Debug

Check:

- Essential remains exactly four rows.
- Missing Piece is more specific and still short.
- Pro diagnostic row, if added, helps without restoring spreadsheet feel.
- Debug caps still align with displayed limiter.
- No signal-like wording.
- No score/state changes versus pre-patch on the same bars.
- CLEAR remains rare.
- State History Strip, MA ribbon, card styling, and Clarity Mark remain unchanged.

## Human Approvals Needed

Implementation of Patch D1 requires explicit human approval because it starts the next product patch. No score-logic approval is needed if the patch remains display-only.

If score logic changes appear necessary, that is a separate approval gate.

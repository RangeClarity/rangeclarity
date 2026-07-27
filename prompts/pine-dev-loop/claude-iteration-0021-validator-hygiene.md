# Claude Code Prompt - Iteration 002.1 Validator Hygiene

MISSION: RangeClarity RC-1 Pine Dev Loop - Iteration 002.1 Validator Hygiene

Mode: IMPLEMENT ONLY AFTER EXPLICIT HUMAN APPROVAL.

Goal: remove Mac Pine validator warnings for conditional `ta.highest` / `ta.lowest` calls. Do not address hints in this patch.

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
- No UI changes.
- No Dashboard Card changes.
- No Clarity Mark changes.
- No State History Strip changes.
- No MA ribbon visual changes.
- No score threshold changes.
- No `rcScore` / `rcState` changes.
- No cap/veto changes.
- No Patch D features.
- Do not add HTF Alignment.
- Do not add Relative Strength.
- Do not add Regime Band.

## Current Validator Diagnostics

Mac Pine validator result on Dashboard Card v2 beta:

- Errors: 0
- Warnings: 2
- Hints: 2

Warnings to fix now:

1. line 267: `ta.highest` should be called on each calculation.
2. line 268: `ta.lowest` should be called on each calculation.

Hints to defer:

1. line 410: `mainReason` declared but never used.
2. line 501: `pSlow` declared but never used.

Do not remove `mainReason` in this patch. It is likely useful for Iteration 003 Missing-to-Clear diagnostic work.

Do not change `pSlow` in this patch. It is harmless and should not be bundled into the warning fix.

## Exact Code Change

Find the range/location section around the current lines 267-268:

```pine
rangeHi = na(resLevel) ? ta.highest(high, math.min(atrPctWin, 50)) : resLevel
rangeLo = na(supLevel) ? ta.lowest(low,  math.min(atrPctWin, 50)) : supLevel
```

Replace with a precomputed fallback pattern:

```pine
rangeFallbackHi = ta.highest(high, math.min(atrPctWin, 50))
rangeFallbackLo = ta.lowest(low,  math.min(atrPctWin, 50))
rangeHi = na(resLevel) ? rangeFallbackHi : resLevel
rangeLo = na(supLevel) ? rangeFallbackLo : supLevel
```

Use clear variable names. Keep types implicit unless Pine requires explicit types.

## Intended Behavior

- `ta.highest` and `ta.lowest` are called every bar.
- Intended `rangeHi` / `rangeLo` values are unchanged.
- Intended `rangePos`, location reads, `rcScore`, and `rcState` are unchanged.
- Validator warnings should clear.
- The two hints may remain.

## Do Not Change

Leave all of these unchanged:

- `mainReason` block
- `pSlow` line
- Dashboard table rows
- Clarity Mark offset
- Card styling
- State History Strip
- MA ribbon plots/fill
- earned zones
- alerts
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
- lens-cap scoring engine

## Validation Steps

After patch:

1. Run and report:

```powershell
git diff -- pine/rangeclarity_beta_demo.pine
git status --short
```

2. Confirm diff is only the `rangeFallbackHi` / `rangeFallbackLo` refactor.
3. Confirm no UI, Dashboard Card, Clarity Mark, score, cap, threshold, or state changes.
4. Copy the patched file to Mac and run:

```bash
rc pine validate pine/rangeclarity_beta_demo.pine
```

Expected:

- Errors: 0
- Warnings: 0
- Hints: 2

5. TradingView compile is still required even if validator passes.
6. Spot-check Data Window `rcScore` / `rcStateCode` on representative charts, ideally:

- META 1D
- SPY 1D
- NVDA 1D
- MSTR 1W

## Final Report Requirements

Return:

1. Files changed
2. Exact diff summary
3. Validator result after Mac run
4. TradingView compile status or limitation
5. Confirmation: no score logic change
6. Confirmation: no UI/Dashboard/Clarity Mark changes
7. Confirmation: no commit, no push, no staging
8. Remaining hints and why they were deferred

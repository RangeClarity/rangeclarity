# Iteration 002.1 Validator Hygiene Plan

## Repo Lock

Mode: read-only technical review. Pine was inspected but not edited.

Commands requested:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
```

Observed:

- `pwd`: `C:\Users\USER\Claude\Projects\RangeClarity`
- `git rev-parse --show-toplevel`: `C:/Users/USER/Claude/Projects/RangeClarity`
- `git branch --show-current`: `landing-mobile-cta-polish`
- `git status --short`: already dirty, including unrelated `M app/api/beta-signup/route.ts`, untracked target Pine, and docs/prompts/reports/output folders. Also git ignore permission warnings.

Repo lock status: pass. Root and branch match. Unrelated dirty files were not touched.

## Validator Result Under Review

Mac Pine validator result on current Dashboard Card v2 beta script:

- Errors: 0
- Warnings: 2
- Hints: 2

Diagnostics:

1. line 267: `ta.highest` should be called on each calculation.
2. line 268: `ta.lowest` should be called on each calculation.
3. line 410: `mainReason` declared but never used.
4. line 501: `pSlow` declared but never used.

## 1. `ta.highest` / `ta.lowest` Around Lines 267-268

Current code:

```pine
rangeHi = na(resLevel) ? ta.highest(high, math.min(atrPctWin, 50)) : resLevel
rangeLo = na(supLevel) ? ta.lowest(low,  math.min(atrPctWin, 50)) : supLevel
```

Why validator warns:

- `ta.highest()` and `ta.lowest()` are inside ternary branches.
- Pine validators prefer stateful/time-series functions to be called on every calculation, not conditionally.
- Even when the branch result is logically fine, conditional series calls can produce validator warnings because the function may not execute on every bar.

Safe fix:

```pine
rangeFallbackHi = ta.highest(high, math.min(atrPctWin, 50))
rangeFallbackLo = ta.lowest(low,  math.min(atrPctWin, 50))
rangeHi = na(resLevel) ? rangeFallbackHi : resLevel
rangeLo = na(supLevel) ? rangeFallbackLo : supLevel
```

Would resulting values be identical?

- Intended output should be identical.
- On bars where `resLevel` / `supLevel` exists, the fallback is computed but unused.
- On bars where fallback is needed, it is the same `ta.highest` / `ta.lowest` expression.
- This is a series-hygiene refactor, not a formula change.

Score logic impact:

- No threshold/cap/veto/state logic changes.
- It does feed existing `rangeHi`, `rangeLo`, `rangePos`, and therefore existing location/extension reads, but the intended values are unchanged.
- Treat as validator hygiene with TradingView/Data Window sanity check after patch.

## 2. `mainReason` Around Line 410

Current code:

```pine
string mainReason = "Aligned"
if rcState == "CLEAR"
    mainReason := "Structure, regime & location aligned"
else if capRegime == minCap
    ...
```

Assessment:

- It is currently dead code because no later expression reads `mainReason`.
- It appears intentionally designed as a `why_not_higher` / binding-lens explanation.
- It overlaps directly with Iteration 003 Missing-to-Clear / Diagnostic Depth v1.

Recommendation:

- Defer this hint.
- Do not remove `mainReason` in the validator patch.
- Do not wire it into the dashboard now, because that would become a diagnostic/product-copy patch and overlap Iteration 003.
- Iteration 003 should either use `mainReason`, rename it into the new diagnostic model, or delete it as part of that approved display-copy work.

## 3. `pSlow` Around Line 501

Current code:

```pine
pFast = plot(maFast, "EMA Fast", color = showMA      ? color.new(maCol, fastT) : na, linewidth = 2)
pMid  = plot(maMid,  "EMA Mid",  color = showMidLine ? color.new(maCol, 38)    : na, linewidth = 1)
pSlow = plot(maSlow, "EMA Slow", color = showMA      ? color.new(cGrey, slowT) : na, linewidth = 1)
fill(pFast, pMid, color = (showMA and proOrDebug) ? color.new(maCol, 88) : na, title = "MA Ribbon")
```

Assessment:

- `pSlow` is a plot handle.
- It is not used by `fill`; only `pFast` and `pMid` are used for the ribbon fill.
- The plot call itself creates the slow EMA visual. The variable assignment is the unused part.

Safe cleanup if desired:

```pine
plot(maSlow, "EMA Slow", color = showMA ? color.new(cGrey, slowT) : na, linewidth = 1)
```

Would this affect visuals?

- No, if the `plot()` call remains exactly the same and only the handle assignment is removed.
- However, this is only a hint, not a warning.

Recommendation:

- Defer this hint for now to keep Iteration 002.1 focused on warnings only.
- It can be safely cleaned in a later hygiene pass or bundled with Iteration 003 if Claude touches nearby display code.

## Recommended Option

Recommendation: **C. Defer hints and fix warnings only.**

Rationale:

- The two warnings are Pine series-call hygiene and should be cleaned before Iteration 003.
- `mainReason` is likely useful for Iteration 003 and should not be removed immediately.
- `pSlow` is harmless and visual-output-safe, but it is a hint rather than a warning.
- The smallest safe validator patch is two precomputed fallback series variables plus assignment rewiring.

## Exact Patch Scope

Allowed file for later Claude implementation:

- `pine/rangeclarity_beta_demo.pine`

Exact section:

- Range / location section around lines 267-268.

Exact behavior change:

- Precompute `ta.highest(high, math.min(atrPctWin, 50))` every bar.
- Precompute `ta.lowest(low, math.min(atrPctWin, 50))` every bar.
- Use those fallback variables in the existing `rangeHi` / `rangeLo` ternaries.

Expected visual/scoring outcome:

- No intended visual change.
- No intended `rangeHi` / `rangeLo` / `rangePos` change.
- No intended `rcScore` / `rcState` change.
- Mac validator warnings should drop from 2 to 0.
- Hints may remain at 2.

## Defer

Defer:

- `mainReason` unused hint, because Iteration 003 should decide whether it becomes the diagnostic explanation source.
- `pSlow` unused handle hint, because it is harmless and visual output depends on keeping the plot call intact.

## Score Logic Risk

Risk: very low.

Do not change:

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
- lens-cap engine

The patch is series hygiene only. Still, because `rangeHi` and `rangeLo` feed range/location reads, QA should confirm Data Window values are unchanged on representative symbols.

## Validation Plan

After Claude patch:

1. Run `git diff -- pine/rangeclarity_beta_demo.pine` and confirm only the range fallback refactor changed.
2. Confirm no UI/dashboard/Clarity Mark changes.
3. Copy file to Mac validator and run `rc pine validate` again.
4. Expected validator result: Errors 0, Warnings 0, Hints 2.
5. Compile in TradingView anyway.
6. Spot-check Data Window `rcScore` / `rcStateCode` on same symbols/bars.

Suggested symbols for spot check:

- META 1D
- SPY 1D
- NVDA 1D
- MSTR 1W

## Human Approval

Implementation of this tiny validator hygiene patch still requires explicit approval because it edits Pine. No score-logic approval is required if scope remains limited to the two fallback series variables.

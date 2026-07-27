# Iteration 000 — Baseline (no patch)

**Date:** 2026-07-01
**Repo:** `C:\Users\USER\Claude\Projects\RangeClarity`  **Branch:** `landing-mobile-cta-polish`
**Target file:** `pine/rangeclarity_beta_demo.pine`
**Mode:** setup + baseline analysis only. **No Pine patch implemented. Score logic untouched.**

---

## 0. Repo Lock (STATE 1)
- Root confirmed: `C:\Users\USER\Claude\Projects\RangeClarity` ✔
- Branch confirmed: `landing-mobile-cta-polish` ✔
- Working tree: **106 dirty entries** (101 tracked-modified + 5 untracked) — all pre-existing and
  **unrelated to this mission**; left untouched.
- Target file status: **untracked** (`?? pine/rangeclarity_beta_demo.pine`) — it is a new file not yet
  committed. Diffs in this loop must therefore compare against a saved baseline copy, not `git HEAD`.

## 1. File exists? 
**Yes.** 760 lines, ~42 KB. `//@version=6`, `indicator(overlay=true, max_boxes_count=20,
max_lines_count=20, max_labels_count=20)`.

## 2. Top-level structure summary
| § | Section | Role |
|---|---------|------|
| 1 | Inputs | All `display=display.none`; groups Basics / Display / MA / Swing / Advanced / Lens-Cap Engine |
| 2 | Utility functions | `clamp`, `nearestAboveIdx`, `nearestBelowIdx`, `touchesNear`, `buildMeter` |
| 3 | Shared measurements | ATR, ATR%, vol%, DMI (`diPlus/diMinus/adxVal`), RSI, EMA, `emaSlope` |
| 4 | Regime read | → `regime` ∈ Chop / Compression / Expansion / Trend / Range (+ `shock`) |
| 5 | Structure read | pivots → HH/HL/LH/LL, strong-close breakout, failed break → `structure`, `bias` |
| 6 | Support/Resistance | touch-count + age-decay + volume-percentile → `resStrength/supStrength`, `rangePos` |
| 7 | Momentum read | `momScore` → `momentum`, `momoDir` (confirm-only) |
| 7.5 | MA structure | EMA 21/55/200 → `maStack` ∈ Compression / Bull Stack / Bear Stack / Flat / Mixed |
| 8 | **Lens-cap engine** | 4 lenses → `capTrend/capRegime/capExt/capMomo`; `rcScore = MIN`; `rcState`; `mainReason` |
| 8.5 | Product display model | `trendSimple`, `missingPiece`, `structPhase`, `chaseRisk`, `markText` (presentation only) |
| 9 | Visual layers | A MA ribbon · B swing labels · B2 spine · C Clarity Mark · D state strip · E earned zones · range lines |
| 10 | Dashboard | mode-aware `table`, fixed to screen |
| 11 | Debug outputs | `plot(..., display=display.data_window)` only |
| 12 | Alerts | descriptive, `barstate.isconfirmed`-gated |

## 3. Scoring model (READ-ONLY reference — do not modify without approval)
**Negative-first lens-cap.** Four lenses each return a ceiling (0–100); `rcScore = min(capTrend,
capRegime, capExt, capMomo)`. No additive confluence → agreement never inflates. `rcState`: CLEAR if
`rcScore ≥ clearMin (78)` **and** no `clearVeto`; else WATCH if `≥ watchMin (55)`; else SKIP.

Hardening already in place (all in §8):
- **Slope-gated DMI fallback** — `slopeConfirms` requires EMA slope ≥ `slopeMin (0.5 ATR)` agreeing with DMI; a volatility burst with flat/erratic slope is not read as trend/expansion.
- **Expansion-needs-structure** — Expansion caps at 55 without directional structure.
- **No trend fallback w/o slope** — Trend regime caps at 55 unless `slopeConfirms`.
- **Breakout attempt → 60** (WATCH ceiling), **Failed breakout → 40**, **Chop → 35**, **shock caps clarity at 50**.
- **CLEAR veto** — Chop, conflict, over-extended big move, shock, failed/attempted breakout.

Score-logic surface to protect (STATE 5 approval gate): `clearMin`, `watchMin`, `slopeMin`, `capTrend`,
`capRegime`, `capExt`, `capMomo`, `clearVeto`, `rcScore`, `rcState`, and the `switch` cap tables.

## 4. Visual layers summary
- **A — MA ribbon:** 3 EMAs (`plot`) + `fill`; color from `maStack`; transparency mode-aware (fainter in Essential). Not scored, not a signal.
- **B — Swing structure:** HH/HL/LH/LL `label.new`, **Pro/Debug only**, capped at `maxSwing` (default 5) with `label.delete` on shift.
- **B2 — Swing spine:** one reused `polyline` over ≤5 recent pivots, deleted+redrawn on `barstate.islast`. **Debug always; Pro only if `showSpine` (default off); Essential never.**
- **C — Clarity Mark:** ONE reusable `var label`, chart-attached at `(bar_index, close)`, updated in place on `barstate.islast`. **Essential/Pro = tiny state-colored DOT, no text; Debug = "STATE — reason" pill (`label_left`).** This is the Patch C demotion of the long right-edge pill.
- **D — State History Strip:** transition-focused `plotshape` at `location.bottom`. Steady SKIP invisible; steady WATCH/CLEAR faint; changes emphasized (CLEAR normal, WATCH small, SKIP tiny tick). Scrolls with bars.
- **E — Earned zones:** at most ONE reused `box`, only when earned (CLEAR or strong WATCH + `actStrength ≥ 45`), **Pro/Debug only**; deleted when not earned.
- **Range bounds:** 2 reused dotted `line`s, **Debug only**.

## 5. Dashboard behavior
`var table dash = table.new(tblPos, 2, 20)`, built only on `barstate.islast`; **fixed to screen**
(position slot). Hierarchy: **Title → State (large) → Missing Piece → Phase → Chase**. **Pro** adds MA
Structure / Trend / Regime / Location / Zone Quality. **Debug** adds Caps T/R/L/M, ADX ±DI,
`slopeConfirms`, Structure, Trend Quality, Extension, **RC Score** (score lives here, muted — Patch C).
Footer: "context only - not advice". This is the **primary current-state readout**.

## 6. State strip behavior
See Layer D. Reads as history, not signals; emphasizes SKIP→WATCH→CLEAR transitions. Intended read:
"mostly SKIP, recently WATCH, rare CLEAR."

## 7. Mark / pill / dot behavior
Latest-bar-only by design (updated on `barstate.islast`, anchored to the last candle — it scrolls with
the bar, it is **not** a fixed screen badge). Essential/Pro = dot; Debug = pill. Matches the memory note:
"Clarity Mark stuck on scroll" is not a bug — only the dashboard table is screen-fixed.

## 8. Swing spine behavior
Optional, faint, structure-at-a-glance. One polyline, ≤5 points, no arrows/targets. Off in Essential;
off in Pro unless `showSpine`; on in Debug.

## 9. Score logic touched?
**No.** This is a baseline read only.

## 10. Risk areas (current)
1. **False-confidence validation is empirical, not proven (category F).** The engine is conservatively
   hardened, but "CLEAR is rare / no false CLEAR" must be *demonstrated* across the QA matrix in
   TradingView. This is the single highest-value open risk (see memory: model is un-validated, needs a
   manual TradingView gate).
2. **Untracked target file (process risk).** Because the file is untracked, `git diff` won't show
   changes vs. a committed base. The loop must snapshot a baseline copy before any approved patch so
   STATE 7 can diff meaningfully.
3. **Object budget under Debug (category J, low).** Debug stacks swing labels (≤5) + spine polyline +
   2 range lines + 1 zone box + 1 Clarity Mark. Well within `max_*_count=20`, but Debug is the worst
   case to watch if new visuals are added.
4. **Clarity Mark visibility (category I/C, minor).** A tiny no-text dot on the last candle may be easy
   to miss; the dashboard carries the real load. A Patch D "Dashboard Card v2" would lean into that.
5. **Strip legibility at scale (category E, minor).** Needs a screenshot check that steady WATCH/CLEAR
   truly reads faint and transitions truly pop, on a busy chart.

## 11. Likely next patch candidates (none approved yet)
Dashboard Card v2 · HTF Alignment · Relative Strength · Regime Band / Clarity Weather Layer · Better
State History Strip · Missing-to-Clear explanation. **All are Patch D → each needs the APPROVAL GATE.**

## 12. Recommended first real loop input
> **"Review Patch C screenshots and decide whether Dashboard Card v2 is approved."**

Rationale: Patch C must be visually verified in TradingView before any large Patch D build. The first
loop should be a **decision/review** pass (STATE 0 intake = screenshot review → STATE 11 decision), not
an implementation pass. It produces: a verdict on Patch C, and an approved/declined flag for Card v2 —
which is the gate that unlocks (or defers) the rest of Patch D.

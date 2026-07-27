# Iteration 002 — Dashboard Card v2 (Visual Cleanup)

**Date:** 2026-07-01
**Repo:** `C:\Users\USER\Claude\Projects\RangeClarity`  **Branch:** `landing-mobile-cta-polish`
**Target:** `pine/rangeclarity_beta_demo.pine`
**Type:** visual-only (Dean-approved). **Score logic untouched. No Patch D. No HTF / RS / Regime Band.**
**State node:** `S8-awaiting-tradingview-qa`

---

## 1. Goal
Dashboard Card v2, visual-only:
1. Default view = clean triage → **default `displayMode` is now `Essential`**.
2. Essential shows **exactly four** content rows (State, Missing Piece, Phase, Chase).
3. Pro/Debug detail remains available but **opt-in**.
4. Dashboard feels like a calm card/HUD, not a spreadsheet.
5. Latest Clarity Mark **shifted left of the right-axis price tags** and lifted, without becoming a signal.

## 2. Dean approval (recorded)
Proceed with Iteration 002 / Dashboard Card v2 · visual-only · default mode → Essential · preserve
Essential 4-row card · keep Pro/Debug opt-in · improve card feel with **supported** Pine APIs only ·
safe left+y Clarity Mark offset · no score-logic change · no HTF / RS / Regime Band / Patch D · no
commit / push / staging.

## 3. Exact changes (5 edits, +4 lines: 764 → 768)
| # | Location | Before | After |
|---|----------|--------|-------|
| 1 | Inputs §1 `displayMode` | `input.string("Pro", …)` | `input.string("Essential", …)` (options unchanged) |
| 2 | Visual §9 Clarity Mark | anchor `bar_index, close + nz(atr,0)*0.08` | new `int markX` / `float markY`; anchor `markX, markY` |
| 3 | Visual §9 `label.new(...)` | `(bar_index, close + …*0.08, …)` | `(markX, markY, …)` |
| 4 | Visual §9 `label.set_xy(...)` | `(clarity, bar_index, close + …*0.08)` | `(clarity, markX, markY)` |
| 5 | Dashboard §10 `table.new` | `frame_color=color.new(cGrey, 70)` | `frame_color=color.new(cGrey, 84)` (softer) + comment |

**Clarity Mark offset (edit 2–4):**
```pine
int   markX = debugMark ? bar_index : (bar_index > 0 ? bar_index - 1 : bar_index)
float markY = close + nz(atr, 0) * 0.10
```
Non-Debug dot moves **one bar left** (off the right price-axis tags) with a slightly higher lift
(0.08 → 0.10 ATR). Debug pill stays on the last bar. **No `bar_index + 1`** (never into the future),
no arrows, no text on the dot, one reusable `var label`, `label.style_circle`, `size.small`.

## 4. Files touched
- `pine/rangeclarity_beta_demo.pine` — the 5 edits (only edited code file).
- `reports/pine-dev-loop/iteration-002-card-v2.md` — this report.
- `reports/pine-dev-loop/state.json` — iteration/status update.
- `reports/pine-dev-loop/baselines/iteration-002-before-*.pine` / `iteration-002-after-*.pine` — snapshots.

Snapshots: before `e9aa6277…` (764) → after `2085bfcd…` (768).

## 5. Dashboard behavior by mode (unchanged gating, preserved from C.1)
- **Essential:** State, Missing Piece, Phase, Chase = **exactly 4 rows** (no title, no footer, no RC Score,
  no MA/Trend/Regime/Location/Zone Quality, no Debug internals).
- **Pro:** title + 4 core + MA Structure / Trend / Regime / Location / Zone Quality + footer.
- **Debug:** title + 4 core + Pro rows + Caps T/R/L/M / ADX±DI / slopeConfirms / Structure / Trend
  Quality / Extension / RC Score + footer.

**Card feel (edit 5):** uniform `panelBg` cells + **one** very soft outer frame (`cGrey` @ 84 alpha,
`frame_width=1`), `border_width=0` (no internal gridlines), table size still **2×20**. Only verified
`table.new` params used; **no** `table.set_cell_border_width`, no extra layout tables, no rounded-corner
hacks.

## 6. Card v2 — what changed vs C.1
C.1 already delivered the 4-row Essential and the first card pass. v2 adds: **default = Essential**
(users land on the clean card without switching), a **softer frame** (higher transparency → calmer),
and the **left-shifted** Clarity Mark so the dot clears the right-axis price tags.

## 7. What was explicitly preserved
Scoring/lens-cap engine · `rcScore` / `rcState` / CLEAR-WATCH-SKIP semantics · thresholds & caps
(`clearMin`, `watchMin`, `slopeMin`, `capTrend`, `capRegime`, `capExt`, `capMomo`, `clearVeto`) · Missing
Piece wording · State History Strip logic · MA ribbon · S/R and earned-zone logic · Essential/Pro/Debug
row structure · one reusable Clarity Mark label · no-signal doctrine.

## 8. Score logic changed? **No.**  Patch D features added? **No.**
Static check: no score-logic identifier appears in the before→after diff; no HTF / Relative Strength /
Regime Band / new feature added. No new objects (single reused mark label; no per-bar labels).

## 9. Validation performed (static)
- **Diff = exactly the 5 edits**, nothing else; tail (REPAINTING NOTES) intact; trailing newline present.
- Line count 764 → 768 (+4, as expected).
- Forbidden trade-action terms in added lines: **none**.
- Score-logic identifiers in diff: **none** (engine untouched).
- Essential gating intact: State/Missing/Phase/Chase unconditional; title/Pro/footer gated `proOrDebug`;
  Debug gated `displayMode == "Debug"`.
- No `bar_index + 1` anywhere.
- Git: nothing staged, HEAD unchanged (`fe74f5b`), target still untracked; forbidden code files
  (`RangeClarity_Core.pine`, `pine/rangeclarity_ultimate_core.pine`, `app/api/beta-signup/route.ts`,
  `package*.json`) show only their **pre-existing** state — untouched by this iteration.
- Implementation used a **deterministic Python replace pass** (count-verified, integrity-guarded) to
  avoid the trailing-block truncation that the editor tool caused in C.1.

## 10. TradingView compile/QA limitations
Pine cannot be compiled in this environment — compile + visual confirmation are **manual** in
TradingView. Two things to watch specifically:
1. **Type-safety of `markX`** — declared as typed `int` via a compile-clean ternary (per approved shape);
   verify no editor type error.
2. **Card compactness in Essential** — Pine renders only populated cells, so the table-level `bgcolor`
   should produce a compact 4-row card, not a tall empty panel; confirm visually.

## 11. TradingView QA checklist (manual)
**Charts:** META 1W · NVDA 1W · MSTR 1D · SPX 1D · META 1D · SPY 1D
**Modes:** Essential · Pro · Debug

Per chart/mode:
- [ ] Compiles clean.
- [ ] **Default opens in Essential** after removing + re-adding the indicator (reset defaults).
- [ ] Essential shows **exactly 4 rows**: State, Missing Piece, Phase, Chase (compact card).
- [ ] Pro rows still available in Pro (MA Structure / Trend / Regime / Location / Zone Quality).
- [ ] Debug rows still available in Debug (Caps / ADX±DI / slopeConfirms / Structure / Trend Quality / Extension / RC Score).
- [ ] Missing Piece visible and wording unchanged.
- [ ] Clarity Mark visible and **not clipped by the price tags** (sits ~1 bar left of the last candle).
- [ ] Dot does **not** look like a signal marker (small circle, no text/arrow).
- [ ] State History Strip preserved (transition-focused).
- [ ] MA ribbon preserved (desaturated).
- [ ] No new visual noise.
- [ ] Data Window `rcScore` / `rcStateCode` **unchanged** vs Patch C.1 on the same bar.

Screenshots: `iter002_<SYMBOL>_<MODE>_<state>.png` under `reports/pine-dev-loop/screenshots/iter002/`.

## 12. Next loop state
`S8-awaiting-tradingview-qa`. On a clean pass (compiles, opens in Essential, 4-row card, dot clears the
axis, no regressions, Data Window unchanged) → **Result Gate pass**, recommend commit **only after Dean's
approval**. Any mismatch → classify (STATE 3) and iterate (max 3 auto loops). Carried open: **F-001**
(CLEAR-rarity empirical validation); **I-001** now `card-v2-implemented-awaiting-screenshot-review`.

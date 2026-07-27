# Iteration 001 — Patch C.1 (Visual Cleanup)

**Date:** 2026-07-01
**Repo:** `C:\Users\USER\Claude\Projects\RangeClarity`  **Branch:** `landing-mobile-cta-polish`
**Target:** `pine/rangeclarity_beta_demo.pine`
**Type:** visual-only cleanup (approved). **Score logic untouched. No Patch D.**
**State node:** `S8-awaiting-tradingview-qa`

---

## 1. Goal
Three visual-only refinements to Patch C:
1. **Essential dashboard = exactly 4 visible rows** — State, Missing Piece, Phase, Chase. No MA/Trend/
   Regime/Location/Zone Quality, no Debug internals, no title/footer in Essential.
2. **Dashboard feels less like a spreadsheet** — card-style table using only verified table APIs.
3. **Latest Clarity Mark dot slightly more visible** — non-Debug dot `size.tiny → size.small` plus a small
   vertical lift, still a single reusable label, no arrows/text/signal behavior.

## 2. Inputs from AntiGravity (as relayed in the mission brief)
- Reviewed the **META weekly** screenshot.
- Verdict: **Patch C.1 approved as a visual-only cleanup.** Do **not** start Patch D; no HTF Alignment,
  no Relative Strength, no Regime Band.
- Direction consistent with: Essential should read as a compact card (one glance), the on-chart dot
  should be a touch more visible without becoming a signal.

## 3. Inputs from Codex (as relayed in the mission brief)
- Read-only technical feasibility review completed.
- Flag: **`table.set_cell_border_width` is likely nonexistent** — do not use it. (Honored: not used.)
- Guidance honored: keep table **2×20** (avoid row-index issues), keep `border_width=0`, subtle frame
  only if safe, uniform panel background, no rounded-corner hacks, no over-styling.

## 4. Files touched
| File | Change | Allowed? |
|------|--------|----------|
| `pine/rangeclarity_beta_demo.pine` | the 6 visual edits below | ✅ allowed target |
| `reports/pine-dev-loop/iteration-001-patch-c1.md` | this report | ✅ |
| `reports/pine-dev-loop/state.json` | iteration/status update | ✅ |
| `reports/pine-dev-loop/baselines/iteration-001-before-rangeclarity_beta_demo.pine` | pre-edit snapshot | ✅ (create) |
| `reports/pine-dev-loop/baselines/iteration-001-after-rangeclarity_beta_demo.pine` | post-edit snapshot | ✅ (create) |

No other file was edited, staged, committed, or pushed. Line count **760 → 764** (+4).

> Process note: an initial pass via the editor tool truncated the trailing REPAINTING NOTES comment
> block (file went to 757 lines). This was caught in static validation (before/after diff showed an
> unexpected tail change) and fixed by **rebuilding deterministically from the pristine `before`
> snapshot + the 6 exact edits**. Final file is 764 lines with the tail fully intact and a trailing
> newline. The final diff contains **only** the 6 intended edits.

## 5. Dashboard changes
- **Title row** now gated `if proOrDebug` → absent in Essential.
- **Footer row** ("context only - not advice") now gated `if proOrDebug` → absent in Essential.
- **Core rows unchanged and unconditional:** State, Missing Piece, Phase, Chase (render in all modes).
- **Pro block** (MA Structure / Trend / Regime / Location / Zone Quality) still gated `if proOrDebug`.
- **Debug block** (Caps / ADX±DI / slopeConfirms / Structure / Trend Quality / Extension / RC Score)
  still gated `if displayMode == "Debug"`.
- **Card styling (Goal 2):** `table.new(tblPos, 2, 20, bgcolor=panelBg, frame_color=color.new(cGrey,70),
  frame_width=1, border_width=0)`. Uniform panel background + one soft 1px outer frame, **no internal
  gridlines** (border_width stays 0). Table size unchanged at 2×20. Only verified `table.new` params
  used; `table.set_cell_border_width` **not** used.

**Result by mode:**
- **Essential:** State, Missing Piece, Phase, Chase = **exactly 4 rows** (no title, no footer).
- **Pro:** title + 4 core + 5 Pro rows + footer.
- **Debug:** title + 4 core + 5 Pro + 7 Debug rows + footer. (All ≤ 20 rows.)

## 6. Latest Clarity Mark changes
- `mSize = size.small` for the non-Debug dot (was `size.tiny`); Debug pill already `size.small`.
- Vertical lift applied to the anchor in both create and update paths:
  `close → close + nz(atr, 0) * 0.08`.
- **Preserved:** one reusable `var label clarity`; `label.style_circle` for the dot; empty text
  (non-Debug); anchored at `bar_index` (no `bar_index + 1`); updated in place on `barstate.islast`.
- **Not done (per constraints):** no arrows, no text on the dot, no per-bar/historical dots, no
  entry/exit styling.

## 7. What was explicitly preserved
Transition-focused State History Strip · desaturated MA ribbon · Missing Piece wording · Essential/Pro/
Debug structure · no-signal doctrine · scoring/lens-cap engine · `rcScore` behavior · `rcState` behavior
· CLEAR/WATCH/SKIP semantics. Untouched identifiers: `clearMin`, `watchMin`, `slopeMin`, `capTrend`,
`capRegime`, `capExt`, `capMomo`, `clearVeto`, `rcScore`, `rcState`.

## 8. Score logic changed?
**No.** Static check: none of the score-logic identifiers appear in the before→after diff.

## 9. Patch D features added?
**No.** No HTF Alignment, no Relative Strength, no Regime Band, no new features. Changes are gating +
styling + one mark size/anchor tweak.

## 10. Compile risks remaining
- **Low.** Only verified v6 APIs used (`table.new` params, `label.new`/`label.set_xy`, `nz`, `size.*`).
- `nz(atr, 0)` — `atr` is defined globally in §3 and in scope at the mark; safe.
- **To confirm in TradingView (cannot compile here):** that the table-level `bgcolor` renders a
  **compact** card in Essential (only the 4 populated rows), not a tall empty panel — Pine renders only
  populated cells, so this is expected, but verify visually.
- No new objects created; object budgets (`max_*_count=20`) unaffected.

## 11. TradingView QA checklist
Compile the file, then per symbol/mode record pass/fail:

**Symbols:** META 1W · META 1D · NVDA 1D · SPY 1D · LMND 1D · CRWD 1D

For **each**:
- [ ] Compiles clean (no error)?
- [ ] **Essential has exactly 4 rows** (State, Missing Piece, Phase, Chase)?
- [ ] Essential card is compact (no tall empty background under the 4 rows)?
- [ ] Pro rows still appear in **Pro** (MA Structure / Trend / Regime / Location / Zone Quality)?
- [ ] Debug rows still appear in **Debug** (caps / ADX±DI / slope / structure / trend quality / extension / RC Score)?
- [ ] Latest dot **visible but not signal-like** (small circle, no text/arrow)?
- [ ] Dot **not swallowed** by the price/last candle (the ATR lift helps)?
- [ ] State History Strip **unchanged** (transition-focused)?
- [ ] MA ribbon **unchanged** (desaturated)?
- [ ] Missing Piece wording **unchanged**?
- [ ] Data Window `rcScore` / `rcStateCode` **unchanged vs Patch C** (same values on same bar)?

**Table/card look:** dashboard reads as a soft card (single outer frame, uniform bg), **not** a
gridlined spreadsheet.

## 12. Screenshots needed
Name `iter001_<SYMBOL>_<MODE>_<state>.png` under `reports/pine-dev-loop/screenshots/iter001/`:
- `iter001_META_Essential_<state>.png` (1W and 1D) — prove exactly 4 rows + compact card + dot visibility
- `iter001_META_Pro_<state>.png` — Pro rows present
- `iter001_META_Debug_<state>.png` — Debug rows + RC Score present
- `iter001_NVDA_Essential_<state>.png`, `iter001_SPY_Essential_<state>.png`,
  `iter001_LMND_Essential_<state>.png`, `iter001_CRWD_Essential_<state>.png`
- At least one close-up of the latest dot to judge visibility vs. the candle.

## 13. Next loop state
`S8-awaiting-tradingview-qa`. On feedback: if compile clean + Essential shows exactly 4 rows + dot reads
right + no regressions → **Result Gate pass**, recommend commit **after Dean's approval**. Any mismatch
→ classify (STATE 3) and iterate (max 3 auto loops). Open items carried: **F-001** (CLEAR-rarity
empirical validation) and **I-001** (now awaiting screenshot review of the more-visible dot / Card v2
decision).

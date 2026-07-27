# RC-1 Beta — UX Architecture + Sync Fix Plan

*Planning only. No code in this pass. Target (when approved): `pine/rangeclarity_beta_demo.pine`. Do not touch production Pine, website, Co Work, payments, docs, score logic, or research.*

**Crux diagnosis (read first).** In Pine, a `label` anchored to `bar_index` is **chart-attached and always scrolls with the chart** — it physically cannot "stay fixed." The only object class that stays screen-pinned during scroll is a `table`. Therefore the "Clarity Mark stays fixed / disconnected" symptom in the screenshot is one of three things, in order of likelihood: (1) the **dashboard table's STATE cell** is being read as the mark (the table is pinned by design); (2) a **pre-patch paste** is loaded (the prior build anchored the mark 3 bars into the empty future, so it looked detached); (3) an expectation that the mark **annotates the bar you scroll to** — but it only ever represents the latest bar. This plan resolves all three.

---

## PART 1 — OBJECT AUDIT

| # | Object (Pine) | Represents | Fixed vs Chart-attached | Should it move on scroll? | Mode | Clutter |
|---|---|---|---|---|---|---|
| 1 | `dash` (table) | HUD: State / Reason / Trend / MA Structure / Extension / Score (+Debug rows) | **Screen-FIXED** (correct) | No — stays pinned | Essential+Pro (compact), Debug (full) | Medium, acceptable |
| 2 | `clarity` (label) | Latest-bar triage: `STATE — reason` | **Chart-ATTACHED** (`bar_index`, `close`) | **Yes** — glued to last bar | All modes | Low (one) |
| 3 | `swLab[]` (labels) | Recent HH/HL/LH/LL swings | Chart-attached (pivot bars) | Yes | Pro/Debug only | Medium if uncapped (capped at 5) |
| 4 | `zoneBox` (box) | One earned S/R zone | Chart-attached (level/bars) | Yes | Pro/Debug + earned | Low (≤1) |
| 5 | `hiLine`/`loLine` (line) | Range bounds | Chart-attached | Yes | Debug only | Low |
| 6 | `pFast/pMid/pSlow` (plot) + `fill` ribbon | EMAs 21/55/200 + ribbon | Chart-attached series | Yes | Essential (subtle), Pro/Debug (full) | Low–Medium |
| 7 | `plot(... display.data_window)` | rcScore, lens caps, slopeConfirms, stateCode | Data Window only (no chart visual) | n/a | Debug | None |

**Finding:** object #1 (table) is the *only* screen-fixed thing. Objects #2–#6 all scroll with the chart. The reported bug is a perception/version issue, not a Pine attachment bug. Historical state is **not** faked anywhere — the mark reflects the latest bar only.

---

## PART 2 — CORRECT UX BEHAVIOR

**1. Latest Clarity Mark.** It always represents the **latest bar**. It moves with the latest bar/price. On scroll-back it stays glued to the latest bar (scrolls off to the right) — it is the "now" verdict, not an annotation of whatever historical bar is centered. Recommended: keep this; do **not** make it re-point to the centered bar (that would fake history live).

**2. Historical state.** Not needed in Essential/Pro. If we want to show the past, the correct device is a **State History Strip** — tiny SKIP/WATCH/CLEAR color dots (or a faint background tint) per confirmed bar — *not* per-bar text labels (those spam). Recommend Debug-only, default off, **P1/P2** (not Patch A).

**3. Dashboard.** Table stays fixed (it's a HUD). Visible rows: **State, Reason, Trend, MA Structure, Extension, RC Score** (score muted, last). Everything else (Regime, Trend Quality, Location, Zone Quality, lens caps, slopeConfirms, ADX/RSI) → Debug.

**4. Zones.** Earned-only. **SKIP → none.** WATCH → at most one *very subtle* zone, and only when location/boundary is the binding reason (`nearBoundary`). CLEAR → one earned reference. Debug → full detail allowed.

**5. Trend / MA structure.** Essential: subtle MA lines + the `MA Structure` dashboard row + the mark. Pro: adds the ribbon + HH/HL/LH/LL swing labels + earned zones. No MA cross is ever a signal; no arrows.

---

## PART 3 — PRODUCT CRITIQUE (harsh, by persona)

**Basic TradingView user.** *Useful:* SKIP/WATCH/CLEAR + one reason is instantly graspable. *Confusing:* the state appears in **two places** (moving chart mark + pinned dashboard) — which is "the answer"? That duplication is the single biggest source of the "it's stuck" confusion. *Amateur:* the panel still reads like a generic multi-row indicator; ribbon can look busy. *Would remove:* if it clutters or the mark seems buggy on scroll. *Would keep:* if it quietly says "skip this" and gets out of the way. *Missing:* nothing — it shows too much, not too little. *Hide:* score number, all internals.

**Swing trader.** *Useful:* trend structure (HH/HL), MA stack, extension warnings, regime. *Confusing:* how RC Score maps to state; why CLEAR is so rare. *Amateur:* zones that look like every other S/R script; swing tags if they pile up. *Would remove:* if it gives no edge beyond what they already read, or if it repaints. *Would keep:* if it reliably mutes chop and flags clean trends/pullbacks. *Missing:* **HTF context** (is the daily with the weekly?), **relative strength** vs SPY/sector, distance-to-zone. *Hide:* raw ADX/RSI.

**Long-term investor.** *Useful:* regime (trend vs chop) and extension ("don't chase"). *Confusing:* momentum/swing granularity is noise at their horizon. *Amateur:* too many lines for a buy-and-hold view. *Would remove:* if it feels trader-y and noisy. *Would keep:* a calm "extended / basing / trending" read on weekly–monthly. *Missing:* HTF trend-quality over long windows. *Hide:* momentum, swing labels, zones by default.

**Advanced technical trader.** *Useful:* the negative-first transparency (`why_not_higher`), slope-gated regime, Debug internals. *Confusing:* exact cap→state mapping; whether MA feeds the score (it does not — some will want it to). *Amateur:* default ribbon styling; generic-looking zones. *Would remove:* if it's a black box or the structure read is naive. *Would keep:* sound, debuggable logic + accurate structure. *Missing:* HTF confluence, relative strength, volume/divergence context. *Hide:* nothing in Debug; everything in Essential.

**Cross-cutting verdict:** the product's biggest current weakness is **state shown twice** (pinned table + moving mark) reading as inconsistent, plus a panel that still feels like "an indicator" rather than "a quiet verdict."

---

## PART 4 — IDEAL EXPERIENCE (3 modes)

**Essential** — *appears:* the chart-attached Clarity Mark (`STATE — reason`), 3 subtle EMAs, a compact dashboard (State, Reason, Trend, MA Structure, Extension, muted Score). *Hidden:* swing labels, zones, all internals, range lines. *3-second read:* "skip / watch / look closer — and the one reason why."

**Pro** — *adds:* MA ribbon, recent HH/HL/LH/LL swing labels (≤5), at most one earned zone. *Avoid clutter:* cap swing labels, single earned zone, keep dashboard the same compact 6 rows.

**Debug** — *adds:* lens caps (T/R/L/M), slopeConfirms, Regime, Trend Quality, Location, Zone Quality, Structure, ADX/RSI, range lines, Data-Window numerics. Optional State History Strip.

**Element recommendations + ranking**

| Element | Recommendation | Rank |
|---|---|---|
| Clarity Mark text | `STATE — reason` (short, no advice) | **P0** |
| Clarity Mark anchoring | single `var label`, `bar_index`/`close`, no future offset, update on `barstate.islast` | **P0** |
| Dashboard rows | visible = State/Reason/Trend/MA Structure/Extension/Score; rest Debug | **P0** |
| Zones | earned-only, faint; SKIP none, WATCH needs `nearBoundary`, CLEAR one | **P0** |
| MA Structure label | visible dashboard row + ribbon color (Bull/Bear/Mixed/Compression/Flat) | **P0** |
| Swing labels | Pro/Debug, ≤5, calm | P1 |
| State History Strip | Debug, per-bar dots/tint (no text), off by default | P1 |
| HTF Context | higher-timeframe regime/trend alignment row | P1 |
| Relative Strength | vs SPY/sector | P2 |
| Volume / divergence context | Debug add | P2 |

---

## PART 5 — IMPLEMENTATION PLAN FOR PATCH A (proposed; awaiting approval)

Scope = 5 items only. **No HTF, no Relative Strength, no new scoring.** Note: items 2–5 are largely already in the current file from prior passes; this plan locks the exact strategy and the acceptance bar, and centers item 1 (the real fix + the table-vs-mark clarification).

**Variables to reuse (no new score logic):** `rcState`, `rcScore`, `mainReason`, `markReason`, `markText`, `trendSimple`, `maStack`, `extensionSimple`, `capTrend`, `minCap`, `clarity`, `zoneBox`, `dash`, `proOrDebug`, `displayMode`, `nearBoundary`, `actSide`, `actStrength`.

**Pine object strategy.** One `var label clarity` (chart-attached, `xloc.bar_index`/`yloc.price`, `style_label_left`, anchored at `bar_index`/`close`, updated on `barstate.islast`). One `var box zoneBox` (reused via `box.set_*`, deleted when not earned). `table dash` stays the fixed HUD. EMAs via `plot`/`fill`. No per-bar object creation anywhere.

**The five items + acceptance criteria**

1. **Clarity Mark anchoring / scroll.** Anchor at `bar_index` (no future offset); single reusable label; update on `barstate.islast`. *Plus the UX clarification:* to kill the "two states / stuck mark" confusion, make the on-chart mark the visually dominant verdict and treat the dashboard STATE as the secondary copy. *Accept:* on pan, the mark stays glued to the last candle and moves with it; only the table stays pinned; the mark never sits in empty future space.
2. **Reason on the mark.** `markText = STATE — markReason`; never the ticker. *Accept:* every state shows a short reason (e.g. "WATCH — Regime limits clarity", "WATCH — Mixed MA structure", "SKIP — No clear structure", "CLEAR — Clean structure").
3. **Simplify visible dashboard.** Visible = State/Reason/Trend/MA Structure/Extension/Score; rest → Debug. *Accept:* Essential/Pro show ≤7 rows; Debug shows internals; score is muted/last.
4. **Reduce zone dominance.** Earned-only, faint; SKIP none; WATCH ≤1 subtle zone only if `nearBoundary`; CLEAR one. *Accept:* a messy SKIP chart shows **zero** boxes; no generic S/R look.
5. **Explicit MA Structure label.** `maStack` ∈ {Bull Stack, Bear Stack, Mixed, Compression, Flat} as a visible dashboard row, calm color; no MA-cross signals, no arrows. *Accept:* row always present and correctly classified.

**Open decision for you (affects item 1):** do you want the mark to remain **latest-bar only** (recommended), or should scrolling back reveal **historical state** (which means building the State History Strip — that's P1, not Patch A)?

*Stopping here for approval. No code until you approve Patch A scope.*

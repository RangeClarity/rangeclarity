# Mobile Chart-First Specification

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** LAYOUT SPECIFICATION — NOT APPROVED FOR IMPLEMENTATION
**Classification:** CONCEPT — NOT INCLUDED IN CURRENT BETA
**Test viewports:** 430×932 · 390×844 · 360×800

---

## 1. Principle

Mobile is not the desktop reduced; it is the reading order rebuilt around one rule: **the user's eye reaches the chart inside the first viewport, having passed through exactly one compact State Gate to get there.** Everything else either compresses above the chart, discloses below it, or lives in the persistent bottom ledger.

## 2. Reading order (top to bottom)

| # | Region | Budget at 430×932 | Content |
|---|---|---|---|
| 1 | Classification + product line | ≤ 48px | `CONCEPT — NOT INCLUDED IN CURRENT BETA` · wordmark. One combined thin band, no session copy. |
| 2 | Compact State Gate | 88–104px | Identity (`Meridian 08 · 4H · 2 of 10`), state word 22–26px with rail tick, meaning sentence, `Why not higher? ─ Missing Piece`, collapsed Context row (`Phase · Chase · Instruction: None` behind one disclosure at <400px). Fused to the chart below. |
| 3 | **Chart canvas** | **≥ 38% of viewport height** (≥354px at 932; ≥323px at 844; ≥304px at 800) | Begins no lower than 45% of viewport height. Full-bleed to the 16px gutters; grayscale evidence with the single tethered constraint callout. |
| 4 | Vintage line | ≤ 24px | `As of last close · confirmed bar` |
| 5 | Disclosure stack | collapsed headers ≥ 44px each | `Why not higher? — detail` (expanded by default), `Thesis vs Evidence` (collapsed; empty state reads "No thesis recorded"), `Calibration` (collapsed), `Boundary` (one-line, always visible: "No signals. No targets. Not financial advice."). |
| 6 | Persistent bottom ledger | 56–64px, fixed | `REVIEW SET · 3 OF 10 ▸ 8 SKIP · 2 WATCH · 0 CLEAR` — one thumb-reachable bar opening the queue sheet. Safe-area aware. |

The session result never renders above the chart. On a completed session the bottom ledger carries `SESSION RESULT · 0 of 10 earned CLEAR`, and the full Session Result slab lives in the sheet header — the chart keeps the viewport (requirement: session result does not push the chart out of focus).

## 3. Hard requirements

- **No desktop shrink:** the mobile composition is authored independently; no three-column compression, no dock, no side-by-side inspector at any width below 761px.
- **Touch:** every target ≥ 44×44px — ledger bar, disclosure headers, sheet rows, Context disclosure, calibration control.
- **Type floors:** state word 22–26px; Missing Piece 14–15px; body 13px; labels/metadata 10px minimum. Nothing below 10px anywhere. The v1 7–8px mono labels are prohibited.
- **State + Missing Piece before deep scrolling:** both are inside region 2, above the chart, in the first viewport at all three test sizes.
- **Queue:** deliberate bottom sheet per `QUEUE_PROGRESSIVE_DISCLOSURE_SPEC.md` §3/§5 — never an inline strip, never a carousel.
- **Inspector information:** progressive disclosure only (region 5); nothing renders fully expanded except the reasoning detail.
- **No horizontal overflow:** all content within the 16px-gutter column; the chart may bleed to gutters but never beyond; verified at 360px.
- **One-handed loop:** select (sheet from bottom bar) → read gate → read chart → disclose reasoning → return to bottom bar. Nothing above the gate is interactive except the Context disclosure.

## 4. Per-viewport adjustments

| Viewport | Gate | Chart | Notes |
|---|---|---|---|
| 430×932 | Full gate: meaning sentence shown, Context row inline | ≥354px tall, top edge ≤ ~420px | Reference layout |
| 390×844 | Meaning sentence shown; Context row collapses behind disclosure | ≥323px, top edge ≤ ~380px | Identity and vintage may share one line |
| 360×800 | Meaning sentence truncates to first clause with full text in expanded reasoning; Context collapsed | ≥304px, top edge ≤ ~360px | State word floors at 22px; Missing Piece may wrap to two lines — gate grows, chart budget protected by collapsing region 1 to a single 40px band |

## 5. Scroll and focus behavior

- On selection from the sheet, the page scrolls to place the State Gate at the top; focus lands on the gate; the announcement reads identity + state + Missing Piece.
- The bottom ledger is `position: fixed`; content bottom padding reserves its height so the Boundary line is never obscured.
- Disclosure state persists per session (a user who expands Thesis keeps it expanded across selections) — continuity of workspace, not per-chart amnesia.
- Reduced motion: sheet appears/disappears without slide; scroll-to-gate becomes an instant jump.

## 6. What is prohibited on mobile

Session meter above the chart; any second state word at display scale; horizontal card rails; hover-dependent content; tiny metadata (<10px); a queue button buried at the end of the scroll (v1's pattern); sticky headers that consume chart viewport beyond region 1+2 budgets; auto-opening sheets.

## 7. Acceptance tests

1. **Viewport test (all three sizes):** screenshot the initial render; measure chart top edge ≤ 45% of viewport height and chart height ≥ 38%; State and Missing Piece fully visible above it.
2. **Thumb test:** with device in one hand, open queue, select chart 07, read its gate, expand reasoning, return to queue — thumb never leaves the lower two-thirds except to read.
3. **Type audit:** automated scan of computed font sizes; zero elements below 10px.
4. **Overflow audit:** `document.scrollingElement.scrollWidth === clientWidth` at 360, 390, 430.
5. **Session test:** switch to the completed zero-CLEAR session; verify the chart viewport is unchanged and the Session Result appears only in the ledger/sheet.
6. **Reduced-motion pass:** full loop with `prefers-reduced-motion`; no sliding, no scroll animation, announcements intact.

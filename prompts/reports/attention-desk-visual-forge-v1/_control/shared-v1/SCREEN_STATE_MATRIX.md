# RangeClarity — Screen and State Matrix v1

Status: **Binding shared input**

## Capture contract

- Canonical desktop: `1440 × 1024`, device scale factor `1`.
- Canonical mobile: `390 × 844`, device scale factor `1`.
- QA-only widths: `430 × 932`, `900 × 900`, `1180 × 900`, `1280 × 800`.
- Browser zoom `100%`; no browser chrome, cursor, selection, devtools, debug labels, or builder names.
- Same copy, fixture, chart geometry, scroll position, and frozen animation state for every candidate.
- Queue closed by default.
- Meridian 08 remains selected and `WATCH` in every normalized capture, including zero-CLEAR.
- Show `Illustrative product UI · Fictional chart data` quietly where needed.

## Required captures

| ID | Capture | Viewport | Render state | Required evidence | Hard assertion |
|---|---|---:|---|---|---|
| `CS-01` | Hero desktop | 1440×1024 | `hero.resolved` | Headline, CTA, ten-chart compression, WATCH, Missing Piece, distribution | Problem, mechanism, outcome, CTA without scroll |
| `CS-02` | Hero mobile | 390×844 | `hero.resolved` | Headline, CTA, WATCH, Missing Piece, distribution | First-viewport value moment; no overflow |
| `CS-03` | Desk WATCH desktop | 1440×1024 | `desk.watch.queueClosed` | Meridian, dominant chart, State Gate, statement, Missing Piece, Phase/Chase/Instruction | Queue closed; chart largest surface |
| `CS-04` | Desk WATCH mobile | 390×844 | `desk.watch.queueClosed` | Identity, State, statement, Missing Piece, chart, Queue access | Chart begins by `y≤211`; height `≥422px` |
| `CS-05` | Queue open desktop | 1440×1024 | `desk.watch.queueOpen` | Ten rows, Meridian selected, distribution, close control | Progressive disclosure; chart reflow `≤2px`; no ranking |
| `CS-06` | Queue open mobile | 390×844 | `desk.watch.queueOpen` | Accessible sheet, ten rows, selected row, close affordance | Not compressed desktop; Escape/focus behavior |
| `CS-07` | Zero-CLEAR desktop | 1440×1024 | `desk.zeroClear.queueClosed` | WATCH unchanged; distinct SESSION RESULT and distribution | Different anatomy, position, label, semantic color |
| `CS-08` | Zero-CLEAR mobile | 390×844 | `desk.zeroClear.queueClosed` | WATCH/Missing Piece/chart first; Session Result after | No empty/failure treatment |
| `CS-09` | State Gate detail | 1440×1024 | `lab.stateGate.watch` | State, statement, Why not higher?, Missing Piece, Phase/Chase/Instruction | Written State; Missing Piece attached to ceiling |
| `CS-10` | 10-Chart storyboard | 1440×1024 | `storyboard.allFrames` | Equal → withheld → WATCH retained → Meridian expands → reason → result | No ranking, race, outcome, or celebration |
| `CS-11` | Token/system plate | 1440×1024 | `system.tokens` | Type, palette, spacing, State, chart, Queue, motion | Non-color distinctions and reduced motion |

## State invariants

| Invariant | WATCH closed | Queue open | Zero-CLEAR |
|---|---|---|---|
| Selected chart | Meridian 08 | Meridian 08 | Meridian 08 |
| Timeframe | 1D | 1D | 1D |
| Chart State | WATCH | WATCH | WATCH |
| Missing Piece | Breakout not confirmed | Breakout not confirmed | Breakout not confirmed |
| Phase / Chase / Instruction | Breakout Watch / Low / None | Same | Same |
| Distribution | 8 / 2 / 0 | 8 / 2 / 0 | 8 / 2 / 0 |
| Session status | Active | Active | Complete |
| Queue | Closed | Open | Closed |

## Reading order

Desktop: selected identity → State Gate → chart evidence → Missing Piece/Reasoning → Session Result → Queue access.

Mobile: minimal header → selected identity → State → statement → Missing Piece → chart → Session Result → Reasoning → Queue sheet.

## Queue contract

- Closed control: `REVIEW SET · 10 CHARTS` and `8 SKIP · 2 WATCH · 0 CLEAR`.
- Real SVG/icon affordance, not a text glyph.
- Selected row has visible and semantic selection.
- Row: label, timeframe, State, concise Missing Piece only where verified.
- Escape closes and focus returns to trigger.
- No sorting by best, confidence, opportunity, or performance.


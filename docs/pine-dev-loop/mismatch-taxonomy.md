# Mismatch Taxonomy — RC-1 Pine Development Loop

Every issue entering STATE 3 is classified into one or more categories below. Each category carries a
**reference strategy** (what to consult in STATE 4) and the **success gates** it will be judged against
(STATE 11). An issue may be multi-category — record all that apply, and note which is *primary*.

| Code | Category | Typical trigger |
|------|----------|-----------------|
| A | Pine compile error | Red error in TradingView editor; script won't add to chart |
| B | Pine runtime / object behavior | Objects vanish, duplicate, or "max objects reached" at runtime |
| C | TradingView visual attachment / scroll | Element sits in the wrong place, floats, or drifts on scroll |
| D | Dashboard hierarchy problem | The one answer isn't obvious; table is cluttered or mis-ordered |
| E | State History Strip noise | Strip looks like signal dots; steady state too loud |
| F | False-confidence scoring | Messy/extended/conflicting chart still reads WATCH/CLEAR |
| G | Score logic / lens-cap | A cap, threshold, veto, or MIN-combine needs to change |
| H | Product doctrine violation | Any buy/sell/predict/target/profit wording or behavior |
| I | Visual premium / UX | Feels noisy, cheap, or busy; not calm/premium |
| J | Performance / object-limit risk | Approaching `max_*_count`; heavy per-bar object creation |
| K | Status-line / input clutter | Status line shows params; settings dialog confusing |
| L | TradingView manual QA mismatch | Screenshot/behavior differs from expected in the QA pack |

---

## Reference strategy per category

### A — Pine compile error
Official TradingView Pine Script v6 reference; the **exact error text**; the function/type signature
involved; the version note (`//@version=6`); local examples elsewhere in the file. Fix the *stated*
error, not a guess.

### B — Runtime / object behavior
Pine docs on `label`, `table`, `line`, `polyline`, `box`, `plotshape`, `barstate.*`, and
`max_labels_count` / `max_lines_count` / `max_boxes_count` / `max_polylines_count`. Trace the object's
lifecycle in the script (created once as `var` and mutated? deleted on shift? redrawn on `barstate.islast`?).

### C — Visual attachment / scroll
TradingView behavior facts: **tables are fixed to the screen** (position slots), **labels/lines/boxes are
attached to bars** and scroll with them. Avoid long right-edge labels; avoid future offsets unless
explicitly approved. Cross-check against the memory fact that only the dashboard table is screen-fixed
and the Clarity Mark is latest-bar-only by design.

### D — Dashboard hierarchy
RangeClarity doctrine + the Essential/Pro/Debug mode rules. Dashboard-card principles: one primary
answer (State), then the "why" (Missing Piece), then narrative (Phase), then risk (Chase); context rows
are Pro; internals + raw score are Debug only.

### E — State strip noise
Product principle: **transitions matter more than steady-state dots.** Steady SKIP invisible; steady
WATCH/CLEAR faint; changes emphasized. No signal-like dots or arrows; nothing that reads as an entry.

### F — False confidence
The core doctrine gate: high scores are **rare**; a weak lens caps the score (negative-first MIN);
messy / extended / conflicting / shocked charts must **not** reach CLEAR. Reference the existing
hardening (slope-gated DMI fallback, expansion-needs-structure cap 55, breakout capped to WATCH 60,
Chop cap 35, shock cap 50). Judge with real symbols in the QA pack.

### G — Score logic / lens-cap
**Do not change score logic without explicit approval.** If a change seems needed, write a *separate
proposal* (root cause, exact cap/threshold, before/after behavior on named symbols, doctrine impact) and
stop at the APPROVAL GATE. Never quietly tune `clearMin`, `watchMin`, `slopeMin`, a `cap*`, `clearVeto`,
or the MIN-combine.

### H — Doctrine violation
Zero tolerance: no buy/sell, no long/short, no entry/exit, no prediction, no targets, no profit/win-rate
claims, no financial advice. Descriptive context only. Alerts stay descriptive and `barstate.isconfirmed`-gated.

### I — Premium UX
Calm, clean, uncluttered. The product card outranks any indicator table. Essential mode shows exactly
one clear answer. Soft colors, few objects, clear hierarchy.

### J — Performance / object-limit
Avoid excessive labels/lines/boxes; keep only recent objects; delete old ones on shift; put heavy visuals
behind Debug. Confirm the `max_*_count` headroom in the `indicator()` header covers worst case.

### K — Status-line / input clutter
Pine input display options; `display = display.none` keeps the status line to just the indicator name
while inputs stay editable in Settings. Never hide something whose live value the user needs on the status line.

### L — Manual QA mismatch
Driven by TradingView screenshot/error input. Map each observed problem to one of A–K, then run that
category's reference strategy. The screenshot is the source of truth for the observed state.

---

## Classifying multi-category issues
Pick the **primary** category by *root cause*, not symptom. Example: "CLEAR appears on a choppy chart and
the strip lights up" is primarily **F** (false confidence at the engine), with **E** (strip noise) as a
secondary display symptom. Fixing F may resolve E for free; fixing E alone would hide a real F defect.

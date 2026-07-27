# TradingView QA Protocol — RC-1 Pine Development Loop

The manual compile + screenshot process (STATE 8). Claude cannot see TradingView; Dean runs this and
returns errors/screenshots, which re-enter the loop at STATE 0/3. This protocol makes that feedback
structured enough to act on without a second conversation.

---

## 1. Compile procedure

1. Open TradingView → Pine Editor.
2. Paste the current `pine/rangeclarity_beta_demo.pine` (whole file).
3. **Add to chart.** If it errors, capture per §4 and stop — that's a category **A** issue.
4. If it compiles, set **Display mode = Essential** first (Settings → Display), then repeat for **Pro**
   and **Debug**. Most gates are judged in Essential.

## 2. Symbol matrix (all 1D)

Chosen to span calm/clean, choppy, extended, gap-prone, and low-quality tape. For each, note the
**dashboard State**, whether it matches expectation, and screenshot.

| # | Symbol | TF | Why it's in the matrix | Expected dominant behavior |
|---|--------|----|------------------------|----------------------------|
| 1 | META | 1D | Large-cap trend/pullback | Clean trend → WATCH, CLEAR only at a confirmed, non-extended pullback |
| 2 | CRWD | 1D | Momentum name, gets extended | Frequent "Extended/Stretched" → capped; CLEAR should be rare |
| 3 | MSFT | 1D | Orderly mega-cap | Long stretches of WATCH; CLEAR only when structure+regime+location align |
| 4 | NVO  | 1D | Down/again-choppy | Mostly SKIP/WATCH; Failed-breakout and Chop caps visible |
| 5 | PGY  | 1D | Small-cap, jumpy/volatile | Shock cap + Chop should keep it off CLEAR most days |
| 6 | ALM  | 1D | Thin / erratic tape | Mostly SKIP; verify no false CLEAR on noise |
| 7 | LMND | 1D | High-volatility, conflicting | Conflict + Weak momentum caps; CLEAR essentially never |
| 8 | SPY  | 1D | Benchmark, smooth | Baseline sanity; WATCH/CLEAR track clean trend legs |
| 9 | NVDA | 1D | Strong trend + over-extension | CLEAR only at healthy pullback location; "Over-extended" caps at 45 |

## 3. Per-symbol capture (what to record)

For each symbol, in the feedback template (§6):
- **Expected state behavior** — from the table above.
- **Observed State** — the dashboard's `State` word (SKIP/WATCH/CLEAR) and the `Missing Piece`.
- **What to screenshot** — full chart showing the dashboard + the last-candle Clarity Mark; in Debug,
  include the caps row (`Caps T/R/L/M`) and `RC Score`.
- **What mismatch to report** — any of: false CLEAR, CLEAR too common, strip looks like signals, pill on
  right edge in Essential/Pro, dashboard unreadable/cluttered, wrong color, object missing/flicker,
  compile error.
- **What counts as fail** — a doctrine or clarity breach: false confidence, a signal-like element, an
  Essential-mode clutter regression, or any compile error. (A single symbol reading WATCH where you
  expected SKIP is *advisory* unless it reflects false confidence.)

## 4. Error capture format (category A)

Paste back **exactly**:
```
SYMBOL/TF: <e.g. META 1D>
DISPLAY MODE: <Essential|Pro|Debug>
ERROR TEXT (verbatim): <copy the red message in full>
LINE (if shown): <n>
WHAT I DID: <add to chart | changed setting X | scrolled>
```

## 5. Screenshot naming convention

```
iter<NNN>_<SYMBOL>_<MODE>_<state>.png
e.g.  iter001_NVDA_Essential_watch.png
      iter001_PGY_Debug_skip.png
      iter001_META_Pro_clear.png
```
Store under `reports/pine-dev-loop/screenshots/iter<NNN>/` (create if missing). Reference the filenames
in the feedback so the AntiGravity prompt can point at them.

## 6. Feedback template (copy, fill, send back)

```
ITERATION: <NNN>
BUILD: pine/rangeclarity_beta_demo.pine @ <date/time>
COMPILE: pass | fail  (if fail, paste §4 block and stop)

PER SYMBOL (repeat):
- SYMBOL/TF: META 1D
  MODE: Essential
  OBSERVED STATE: <SKIP|WATCH|CLEAR>
  MISSING PIECE: <text shown>
  MATCHES EXPECTATION: yes | no
  MISMATCH TYPE: <false-CLEAR | clear-too-common | strip-noise | right-edge-pill | clutter | color | object-glitch | none>
  SCREENSHOT: iter<NNN>_META_Essential_<state>.png
  NOTE: <free text>

OVERALL:
- CLEAR frequency across matrix: <rare | occasional | too common>
- Essential mode clean? yes | no
- Any signal-like element? yes | no  (describe)
- Premium feel (1-5): <n>
- Top 3 issues to fix next: 1) ... 2) ... 3) ...
```

## 7. What Claude does with the feedback
Each returned mismatch is normalized (STATE 0), classified (STATE 3, categories A–L), and either fixed
under an approved patch or written up as a proposal at the APPROVAL GATE. Screenshots feed the
AntiGravity review; compile errors feed the Codex review and category-A reference lookup.

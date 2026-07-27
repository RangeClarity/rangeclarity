# Success Gates — RC-1 Pine Development Loop

"Optimal enough for beta" is defined here. STATE 11 judges every iteration against these gates. A gate is
**blocking** (must pass) or **advisory** (record, don't block). The loop never commits; a full pass only
*recommends* a commit for Dean's approval.

---

## 1. Static gates (STATE 7 — run before any TradingView test)

Blocking unless noted. These run from the shell / file tools, not TradingView.

1. **Working tree scope** — `git status --short`: the only changed *code* file is
   `pine/rangeclarity_beta_demo.pine`. Every other pre-existing dirty file is unchanged by this loop.
2. **Diff review** — `git diff -- pine/rangeclarity_beta_demo.pine` (for an untracked file, diff against the
   last baseline copy): the change is minimal and matches the approved plan; no unrelated cleanup.
3. **Forbidden-term grep** — search the diff (added lines only) for:
   `buy, sell, long, short, entry, exit, target, take profit, stop loss, prediction, signal`.
   **Exclusion:** doctrine text that *negates* these terms ("no buy/sell", "not a signal", "no targets")
   is allowed. Flag only added lines that *use* the term as a feature/label/alert, not as a disclaimer.
4. **Only-allowed-files** — no forbidden file (see loop spec §4) appears in the diff.
5. **Production Pine untouched** — `RangeClarity_Core.pine` and `pine/rangeclarity_ultimate_core.pine`
   are not in the diff.
6. **Score-logic change flag** — explicitly record `score_logic_changed: yes|no`. If `yes`, the approval
   record for this iteration must contain an explicit authorization for it. No silent tuning of
   `clearMin`, `watchMin`, `slopeMin`, any `cap*`, `clearVeto`, `rcScore`, or `rcState`.
7. **Object / mode inspection** — the diff's use of `label.new`, `table.*`, `plotshape`, `line`/
   `polyline`/`box` is bounded and reuse-based; new visuals are correctly gated to Essential/Pro/Debug.

## 2. Compile gate (STATE 11 — TradingView)

Blocking. The script **compiles and adds to the chart** in TradingView with no error, on at least the
default symbol/timeframe and on the QA matrix. Capture any error verbatim (category A).

## 3. Doctrine gates (blocking)

- **No buy/sell/signal behavior** — no arrows, no directional entry markers, no targets, no
  profit/win-rate claims, no financial advice. Alerts remain descriptive and confirmed-bar gated.
- **SKIP / WATCH / CLEAR only** — the product's answer vocabulary is unchanged.
- **CLEAR stays rare** — across the QA matrix, CLEAR appears on few charts and only on genuinely clean
  ones. If CLEAR becomes common, that is a **fail** (category F), even if everything compiles.
- **False confidence not increased** — no change makes a messy/extended/conflicting/shocked chart score
  higher than before. Compare against the baseline behavior.

## 4. UX / hierarchy gates

- **Essential mode is clean** — one clear answer (State) plus the minimal "why"; no internals, no score,
  no swing labels, no spine. *(blocking)*
- **State readable from dashboard + subtle chart marks** — a user understands the current call from the
  fixed dashboard and the small on-candle mark, without a long right-edge pill. *(blocking)*
- **No long right-edge pill** in Essential/Pro — the pill is Debug-only by Patch C design. *(blocking)*
- **Premium feel** — calm, uncluttered, soft palette; passes AntiGravity screenshot review. *(advisory
  → blocking if it regresses vs. the previous accepted screenshots)*
- **Strip reads as history, not signals** — steady SKIP invisible; changes emphasized. *(advisory)*

## 5. Review gates

- **Codex review** — no blocking issues in `prompts/pine-dev-loop/codex-review-latest.md` output
  (compile risk, object risk, scope, doctrine). *(blocking on any item Codex marks blocking)*
- **AntiGravity visual review** — premium feel + SKIP/WATCH/CLEAR clarity acceptable. *(advisory)*

## 6. Performance gate

- Worst-case object counts stay within the header budgets (`max_boxes_count=20`, `max_lines_count=20`,
  `max_labels_count=20`, plus Pine's default polyline budget). No unbounded per-bar object creation. *(blocking)*

---

## Pass / fail decision

- **PASS** = all blocking gates green. → write final iteration report, set `state.json.last_status = "passed"`,
  recommend commit **pending Dean's approval**.
- **FAIL** = any blocking gate red. → classify the failure (STATE 3), iterate. **Max 3 automatic
  iterations per issue**; after the 3rd consecutive fail, STOP and escalate to Dean with the open items.

## "Optimal enough for beta" (the north star)
The beta bar is not perfection — it is: **compiles everywhere in the matrix, never lies (CLEAR rare, no
false confidence, no signals), and reads clean in Essential.** Everything else (Card v2, HTF, RS, weather
layer) is upside that must pass its own approval gate before it enters the loop.

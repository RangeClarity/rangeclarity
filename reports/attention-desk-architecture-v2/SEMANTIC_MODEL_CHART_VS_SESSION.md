# Semantic Model — Chart State vs Session Result

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** ANALYSIS ONLY — NOT APPROVED FOR IMPLEMENTATION
**Source precedence:** Pine implementation and Product Truth Audit control vocabulary; this file adds a presentation-layer model only. No engine change is implied.

---

## 1. The mandatory correction

Chart-level State has exactly three values: `SKIP`, `WATCH`, `CLEAR`.

**Zero CLEAR is not a fourth chart-level State.** It is a session-level result: none of the charts in the bounded review earned CLEAR. A zero-CLEAR session may contain WATCH charts and several different Missing Pieces. The v1 concept violated this by injecting session sentences into chart-level anatomy (documented in `FOUNDER_FEEDBACK_NORMALIZED.md` F4).

---

## 2. The four semantic layers

The Attention Desk carries information belonging to four different subjects. Each layer gets its own component, label vocabulary, grammar, location, and scale. No two layers may share all four of: label, location, scale, component anatomy. (They must in practice share none of the first three.)

### L1 — Chart State

- **Subject:** one chart at one timeframe, now.
- **Values:** `SKIP` / `WATCH` / `CLEAR` (exact Pine `rcState`).
- **Grammar:** singular, present tense, one word. "State: WATCH."
- **Component:** the State Gate (see `STATE_GATE_COMPONENT_SPEC.md`). The only place the interface renders a state word at display scale.
- **Color:** the semantic accent (gray / bronze / amber) at full strength appears here and in queue-row state words only.

### L2 — Selected-chart reasoning

- **Subject:** why the selected chart's state is what it is.
- **Fields:** Missing Piece (exact Pine strings only), "Why not higher?", Phase (8 exact values), Chase (`Low`/`Medium`/`High`), `Instruction: None`, boundary copy.
- **Grammar:** explanatory sentences about *this chart*. Never counts, never plurals across charts.
- **Component:** State Gate body (Missing Piece is inside the gate) plus the reasoning surface (inspector/dossier). Missing Piece is never detached from the State that it explains.
- **Rule:** Phase and Chase are display-only context (Product Truth Audit) and must render visually subordinate to State and Missing Piece.

### L3 — Session Result

- **Subject:** the completed or in-progress bounded review as a whole.
- **Fields:** review size, position (during review), tally, most repeated constraint, completion status.
- **Grammar:** plural, count-based, past/perfect tense. States are *counted objects*, never a verdict word standing alone.
- **Canonical language (locked for v2 concepts):**

  ```
  SESSION RESULT
  0 of 10 charts earned CLEAR
  8 SKIP · 2 WATCH · 0 CLEAR
  Most repeated constraint: Needs cleaner regime
  ```

- **Component:** the Session Ledger (collapsed line) and the Session Result slab (expanded, in the queue container header or session-complete surface). Never inside the State Gate, never inside the Missing Piece band, never replacing the screen's guiding question in place.
- **Color:** counts render in text colors (`--rc-text-soft` numerals). State *names* inside the tally render small, mono, and may carry a muted tint — never the display-scale accent used by L1. `0 CLEAR` must not render in amber: an amber zero reads as a scoreboard miss.

### L4 — Queue distribution

- **Subject:** the per-chart states across the set, as rows.
- **Fields per row:** index, chart label, timeframe, state word (small), short Missing Piece.
- **Grammar:** tabular. A row is an identity plus its facts, not a summary sentence.
- **Component:** queue rows inside the drawer/sheet (see `QUEUE_PROGRESSIVE_DISCLOSURE_SPEC.md`).
- **Rule:** row state words are recognition-scale (11–12px), never display-scale; the selected row is marked by structure (seam/indent), not by enlarging its state.

---

## 3. Why the v1 screen failed, in this model's terms

| v1 element | Layer it belongs to | Layer whose anatomy it used | Resulting misread |
|---|---|---|---|
| "Zero CLEAR is a valid result." in header slot | L3 | Shared slot/typography with the L2 guiding question | Session result reads as a screen mode or chart state |
| "No chart earned the current attention threshold." under Missing Piece | L3 | L2 Missing Piece band | Session fact reads as this chart's reasoning |
| `08 SKIP · 02 WATCH · 00 CLEAR` meter, amber `00` | L3 | L1 color vocabulary near L1 scale | Tally competes with the verdict; zero reads as failure |
| Dock cells with state words | L4 | Ambiguous — always visible like L3, styled like L1 | Queue reads as ten tiny verdicts, not a distribution |

---

## 4. Separation rules (binding for all v2 architectures)

1. **One state word at display scale per screen** — the selected chart's, inside its State Gate. All other state words are recognition-scale.
2. **The word "State" is reserved for L1.** The session layer never uses it. Session uses `SESSION RESULT`, `REVIEW SET`, or `SESSION` labels.
3. **Grammar firewall.** L1 is one present-tense word. L3 is always a counted sentence ("0 of 10 charts earned CLEAR"). Neither may borrow the other's form. "Zero CLEAR" as a bare two-word headline is prohibited; it must always be expressed as a count over the set.
4. **Location firewall.** L1/L2 live inside the evidence frame. L3 lives in the ledger and the queue container. L4 lives in queue rows. Session facts never render inside the evidence frame; chart facts never render inside the ledger.
5. **The selected chart keeps its own State at all times**, including on a zero-CLEAR session screen. A SKIP chart selected during a zero-CLEAR session shows `SKIP` in its gate and `Needs cleaner regime` (or its actual Missing Piece) — nothing else.
6. **Repeated-constraint synthesis is L3.** "Needs cleaner regime repeats across 5 charts" belongs to the Session Result, not to any single chart's reasoning. The chart-level reasoning may cross-reference it only with explicit framing: "This constraint repeats across the session (see Session Result)."
7. **Completion is a session property.** "Session complete" language attaches to the ledger/result slab, never to a chart.
8. **No celebration/failure valence at L3.** Zero-CLEAR is composed and complete; a session with CLEARs is not a win. The tally typography is identical in both cases.

---

## 5. Canonical zero-CLEAR screen (semantic wireframe)

```
[header: product identity · classification · session label]

[SESSION LEDGER — collapsed, own anatomy]
  SESSION RESULT · REVIEW COMPLETE
  0 of 10 charts earned CLEAR
  8 SKIP · 2 WATCH · 0 CLEAR · Most repeated constraint: Needs cleaner regime   [chevron]

[EVIDENCE FRAME — selected chart, fully independent]
  [STATE GATE]
    Northfield 03 · D
    STATE: SKIP — "This chart has not earned attention."
    Why not higher? → Missing Piece: Needs cleaner regime
    Phase: No Structure · Chase: Low · Instruction: None
  [chart]

[reasoning surface — L2 detail for Northfield 03 only]
```

Two subjects, two components, two grammars, one screen. The user can hold both facts — "my review produced no CLEAR" and "this chart is SKIP because it needs a cleaner regime" — without either contaminating the other.

---

## 6. Vocabulary lock for v2 concepts

- State values, Missing Piece strings, Phase values, Chase values: exactly the implemented Pine vocabulary (Product Truth Audit §Exact Product Vocabulary). No invented constraints, no participation language.
- Session language: the canonical block in §2-L3, plus "Zero CLEAR is a valid result." and "The filter is working." (locked strings from the competition brief) *only inside Session Result anatomy* — never as chart-adjacent copy.
- New strings introduced by this model (`SESSION RESULT`, `REVIEW SET`, `REVIEW COMPLETE`, `Most repeated constraint:`) are proposals and **REQUIRE FOUNDER COPY APPROVAL** before any concept build treats them as locked.

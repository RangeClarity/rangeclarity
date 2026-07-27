# State Gate — Signature Component Specification

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** SEMANTIC SPECIFICATION — NOT APPROVED FOR IMPLEMENTATION
**Classification:** CONCEPT — NOT INCLUDED IN CURRENT BETA
**Constraint:** State cannot be only a badge. Prohibited: green/red, pulse, celebratory CLEAR, large glow, gauge, progress ring, action CTA, signal language.

---

## 1. Definition

The State Gate is the load-bearing header member of the evidence frame. It is not placed *near* the chart; the chart hangs *from* it. One gate exists per surface, governing exactly one chart+timeframe, and it is the only place a state word renders at display scale.

Why it is not a badge: a badge annotates an object that would survive its removal. The gate *is* the top edge of the evidence frame — its left seam continues down the frame's border, its baseline rules the chart's top boundary. Removing it visibly decapitates the evidence. Authority comes from structure (position, fusion, fixed anatomy), never from affordance (it is not a button, carries no verbs, and has no hover behavior).

---

## 2. Content model

| Slot | Content | Source of truth |
|---|---|---|
| Identity | Chart label · timeframe · review position ("3 of 10") | Session data |
| State label | `STATE` (reserved word, L1 only) | Semantic model |
| State value | `SKIP` / `WATCH` / `CLEAR` | Pine `rcState`, exact |
| Meaning | One fixed sentence per state (see §3) | This spec (copy requires founder approval) |
| Why not higher? | Fixed interrogative label introducing the Missing Piece | Locked copy |
| Missing Piece | Exact Pine string (e.g., `Breakout not confirmed`; on CLEAR: `Trend aligned` / `Clean structure`) | Pine `missingPiece`, exact |
| Context | `Phase: <value> · Chase: <value> · Instruction: None` | Pine `structPhase`, `chaseRisk`; Instruction fixed |
| Vintage | `As of <bar close> · confirmed bar` (or `forming`) | Concept-level provenance line |

### The "Why not higher?" relationship

Missing Piece never appears without its question. The thread is rendered as one connected line inside the gate:

```
Why not higher? ─ Missing Piece: Breakout not confirmed
```

On CLEAR the interrogative flips to its bounded counterpart: `What earned it? ─ Trend aligned` — **REQUIRES FOUNDER COPY APPROVAL**; fallback is retaining the Missing Piece label with the CLEAR-state value, exactly as the Pine dashboard does.

### Phase and Chase as subordinate context

One quiet mono row, all three values inline, visually one step below the Missing Piece. Never stacked as three co-equal cells competing with the state (v1's evidence-foot pattern). `Instruction: None` terminates the row — the non-action boundary lives inside the gate, so the verdict and its refusal-to-instruct are read as one object.

---

## 3. Meaning sentences (fixed vocabulary)

- **SKIP** — "This chart has not earned attention."
- **WATCH** — "Partial clarity. One binding constraint remains." (locked copy from brief)
- **CLEAR** — "Structure, regime, and location currently agree. Attention permission — not action."

Each sentence contains its own boundary; no state's sentence may contain urgency, readiness, or action language. All three **REQUIRE FOUNDER COPY APPROVAL** except the locked WATCH line.

---

## 4. Semantic color

| State | Token | Application |
|---|---|---|
| SKIP | `--rc-skip` #858A90 | State word, engaged rail position, gate seam |
| WATCH | `--rc-bronze` #AA7D4C | Same slots |
| CLEAR | `--rc-amber` #E8A13D | Same slots — same *sizes*, same *coverage* as SKIP |

Color appears only on the state word, the engaged rail position, and the 2px gate seam. Never as a fill, wash, or background. CLEAR's amber is identical in footprint to SKIP's gray: rarity is expressed by the engine, not by visual volume.

---

## 5. Non-color state distinction

Two redundant non-color channels, both always present:

1. **The word itself** — SKIP/WATCH/CLEAR is always rendered text, never an icon or color alone.
2. **The gate rail** — a fixed three-position vertical rail on the gate's left edge, one slot per state in fixed order (SKIP low, WATCH mid, CLEAR high). The current state's slot is filled and connected to the seam; the other two remain as outlined, labeled positions.

The rail is categorical, not continuous: all three positions are always visible and labeled, there is no track between them, no fill proportion, no animation of travel. It cannot be read as a gauge or progress ring because it displays *position within a closed vocabulary*, and SKIP's engaged position is rendered with the same weight as CLEAR's — low is not "empty."

Optional third channel: seam pattern (SKIP dotted, WATCH solid, CLEAR double hairline) if the rail alone proves insufficient in testing.

---

## 6. Desktop anatomy (reference 1440×1024)

```
┌─ STATE GATE ──────────────────────────────────────────────────────────┐
│▌ Northfield 03 · D · 3 of 10          As of last close · confirmed    │
│▌                                                                      │
│▌ ○ CLEAR    STATE                                                     │
│▌ ○ WATCH    SKIP        "This chart has not earned attention."        │
│▌ ● SKIP                                                               │
│▌  Why not higher? ─ Missing Piece: Needs cleaner regime               │
│▌  Phase: No Structure · Chase: Low · Instruction: None                │
├────────────────────────────────────────────────────────────────────────┤
│                                                                        │
│                            [ chart canvas ]                            │
```

- Height 96–120px; full evidence-frame width; zero gap to the chart (shared border).
- State value: 30–34px display face, the largest text on the screen after nothing — it outranks the 20–22px identity.
- Missing Piece: 16–18px sentence weight, on the connected thread line.
- Identity, vintage, context row: 11–12px; labels 10px minimum.
- Rail: 3 slots × 16px, left-edge, fused to the seam.

## 7. Mobile anatomy (reference 430×932)

```
▌ Northfield 03 · D · 3 of 10
▌ ● SKIP  — This chart has not earned attention.
▌ Why not higher? ─ Needs cleaner regime
▌ Context ▸                                (Phase · Chase · Instruction: None)
├──────────────────────────────
│        [ chart canvas ]
```

- Height 88–104px; state value 22–26px; Missing Piece 14–15px; nothing below 10px.
- Rail compresses to the engaged slot plus two outlined ticks (labels on the engaged slot only; all three labels available in the expanded Context row).
- Context row collapses behind a single disclosure if width < 400px; `Instruction: None` remains visible in the collapsed summary.
- The gate is compact enough that the chart begins within the first viewport (see `MOBILE_CHART_FIRST_SPEC.md`).

---

## 8. Transition behavior (chart selection changes)

One scoped transaction, total ≤ 240ms:

1. Identity, state value, meaning, Missing Piece cross-fade out/in (120–160ms); the rail's engaged slot switches discretely — fade at the new position, never a slide along the rail (travel animation would imply progress between states).
2. The chart swaps beneath the stable frame (fade 180–240ms); the gate's geometry never reflows — fixed slot heights prevent layout jump between short and long Missing Piece strings.
3. Context row and vintage update with the text swap.
4. Focus moves to the gate's identity line; the queue container (if open) closes per its own spec.

No pulse, no color flash, no scale change. A state *value* change for the same chart (e.g., re-evaluated session) uses the same crossfade — state changes are information, not events.

## 9. Accessibility behavior

- The gate is a `region` labeled by identity: "Northfield 03, daily, chart 3 of 10."
- A single `aria-live="polite"` announcer serves the whole surface; on selection it announces: "Northfield 03, daily. State: SKIP. Missing piece: needs cleaner regime."
- The rail carries a text equivalent ("State SKIP, one of three: SKIP, WATCH, CLEAR") and is skipped as decorative by default since the word conveys the value.
- Contrast: state word and Missing Piece ≥ 4.5:1 against the gate surface (bronze on `--rc-surface-1` must be verified; lighten text-side if needed, never fill background).
- The gate contains no interactive elements except the mobile Context disclosure — verdicts are not controls.

## 10. Reduced-motion behavior

Under `prefers-reduced-motion`: all crossfades become instant swaps; the chart replaces without fade; the rail slot switches with no transition; the aria-live announcement is unchanged. No information is carried by motion, so nothing is lost.

---

## 11. Failure conditions (component-level acceptance gates)

The gate fails review if: the state word is smaller than the chart identity; Missing Piece renders outside the gate as the primary instance; color is the only difference between two states at a glance with the words covered; CLEAR's anatomy differs from SKIP's in any dimension except token color and the meaning sentence; any session-level sentence or count renders inside the gate; the gate detaches from the chart (visible gap or independent border) at any breakpoint.

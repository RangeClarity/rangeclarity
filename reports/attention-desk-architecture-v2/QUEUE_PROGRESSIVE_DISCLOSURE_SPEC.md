# Queue Progressive-Disclosure Specification — Bounded Ten-Chart Review

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** INTERACTION SPECIFICATION — NOT APPROVED FOR IMPLEMENTATION
**Classification:** CONCEPT — NOT INCLUDED IN CURRENT BETA

---

## 1. What the queue is (and is not)

The queue is a **bounded work sequence plus a distribution summary** — ten user-selected charts, reviewed once, in review order. It is not a screener, watchlist, feed, or browsing surface. v1 failed by giving it a navigation-collection container (permanent dock); this spec gives it two bodies matched to its two jobs:

- **Collapsed — the Session Ledger:** always visible, answers "how big is my review, what did it produce, where am I" without interaction.
- **Expanded — the queue container:** on request, answers "what exactly is each chart's state and constraint, and which do I inspect next."

## 2. Collapsed default — the Session Ledger

```
REVIEW SET · 10 CHARTS                                    [chevron ▸]
8 SKIP · 2 WATCH · 0 CLEAR        Most repeated constraint: Needs cleaner regime
```

- One component, two lines (desktop) or one compressed line (mobile bottom bar).
- Counts are text-colored numerals; state names within the tally are small mono (recognition scale). Zero counts are never amber (see `SEMANTIC_MODEL_CHART_VS_SESSION.md` §2-L3).
- During an active review, the ledger's first line reads `REVIEW SET · CHART 3 OF 10`; on completion it becomes the Session Result header (`SESSION RESULT · REVIEW COMPLETE`, `0 of 10 charts earned CLEAR`).
- The selected chart's identity is *not* the ledger's job — identity remains visible in the State Gate at all times, satisfying "selected-chart identity remains visible while closed."
- The whole ledger is one ≥44px interactive row; the chevron is a real SVG icon, rotating 90° on open (instant under reduced motion).
- Discoverability: fixed location (top of workspace on desktop, bottom bar on mobile), visible chevron, `aria-expanded`, and a keyboard shortcut surfaced in its tooltip/help ("Q").

**Default state: collapsed on desktop and mobile.** No evidence supports permanent expansion; v1's permanently visible dock was the founder's direct complaint, and every fact needed ambiently (size, distribution, position, repeated constraint) fits the collapsed form.

## 3. Container evaluation

| Container | Verdict | Reasoning |
|---|---|---|
| **Right drawer (desktop)** | **Recommended default** | Slides over the reasoning surface (secondary content), so the chart never shrinks or reflows — queue browsing and reasoning-reading are alternating modes, not simultaneous needs. Width 380–420px allows full rows (label, TF, state, constraint) at legible sizes. Close is symmetrical (chevron, Escape, row selection). |
| **Bottom drawer (desktop)** | Rejected | Re-creates v1's dock geometry: rows compress horizontally, ten items force a strip or grid, and it collides with the chart's vertical space — the founder's complaint in a new costume. |
| **Modal sheet (mobile)** | **Recommended mobile default** | Bottom sheet to 82vh max: one-handed, standard, keeps a sliver of workspace visible for context. Full rows at touch scale. |
| **Dedicated queue view** | Scoped to session boundaries | Right for session *start* (compose the set) and session *end* (result review) — wrong for mid-review switching, where a full navigation would break selected-object continuity and read as an app-level context switch. |
| **Optional pinned rail** | Allowed as preference, ≥1600px only | A 300–320px left rail for users who want ambient rows on very wide screens. Off by default; never auto-pins; collapses back to the ledger below 1600px. The chart must remain the largest surface with the rail pinned. |

## 4. Expanded anatomy — rows

```
┌ REVIEW SET · 10 CHARTS                                   [close ✕]
│ 8 SKIP · 2 WATCH · 0 CLEAR
├─────────────────────────────────────────────
│ 01  Northfield 03   D    SKIP   Needs cleaner regime          ← selected: seam + surface
│ 02  Meridian 08     4H   WATCH  Breakout not confirmed
│ 03  Atlas 21        1H   SKIP   Needs directional structure
│ …   (exactly 10 rows — no scroll virtualization, no paging, no "load more")
```

- Row height ≥ 56px (touch ≥ 44px content + padding); full row is the target.
- Row contents, in order: index (review order, immutable), chart label (never truncated below 12 characters — wrap to two lines before ellipsis), timeframe, state word (11–12px, tinted, always as text), short Missing Piece (one line, truncatable — it is a preview; the gate holds the authoritative copy).
- Selected row: left seam (2px, state-tinted) + raised surface (`--rc-surface-2`). Exactly one selected row, mirrored to `aria-selected`.
- **Order is review order, always.** No state sorting, no reordering controls — a state-sorted queue is a leaderboard (doctrine lens, `EIGHT_LENS_ARCHITECTURE_REVIEW.md` §7).
- Bounded means bounded: ten rows, a definite end, and a footer line (`End of review set`) instead of any scroll affordance. No infinite-scroller behavior, no carousel, no peeking eleventh item.

## 5. Interaction contract

**Open:** ledger click/tap, Enter/Space on ledger, or `Q`. Drawer/sheet slides in 180–240ms (instant under reduced motion). Focus moves to the selected row. Background stays visible; on desktop the chart is untouched — opening never permanently shrinks the chart (overlay, not reflow).

**Navigate:** `↑/↓` move row focus; `Home/End` jump; typing a digit pair (e.g., `0`,`4`) focuses that index. Focus wraps nowhere — bounded set, hard stops.

**Select:** Enter/Space or click/tap selects the row, closes the container, and executes the selection transaction (`STATE_GATE_COMPONENT_SPEC.md` §8). **Focus lands on the affected chart's State Gate**, and the aria-live announcer reads identity + state + Missing Piece. Selecting the already-selected row simply closes.

**Close without selecting:** Escape, close control, chevron, or backdrop tap (mobile). Focus returns to the ledger. No selection change occurs.

**While open:** desktop drawer traps focus (background inert); mobile sheet is `role="dialog"`, `aria-modal="true"`, focus-trapped, with the backdrop as an explicit labeled close button.

**Session complete:** the container's header swells to the full Session Result slab (canonical block from the semantic model) above the rows — the one place tally, completion, and rows cohabit, because here the subject *is* the set.

## 6. What the queue never does

No chart thumbnails (ten mini-charts = screener optics). No per-row actions (dismiss/alert/pin) in this concept phase. No live re-sorting or flashing on state change. No count-up animation. No empty-slot upsell ("add more charts"). No horizontal layout at any breakpoint.

## 7. Acceptance tests

1. Cold user, queue collapsed: states review size and distribution correctly without touching anything.
2. Keyboard-only: open with `Q`, walk to row 07, select; focus is observed on the State Gate; announcement includes state and Missing Piece; reopen shows row 07 selected.
3. Chart-stability: with a ruler on the chart canvas edges, open and close the drawer — zero pixels of chart movement on desktop.
4. Doctrine: rows appear in review order after multiple selections; no interaction reorders them.
5. Mobile: open sheet, select a row one-handed at 430×932; sheet closes; the State Gate of the chosen chart is at the top of the viewport.
6. Escape from open container changes nothing and returns focus to the ledger.

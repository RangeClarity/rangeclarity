# Architecture Decision Matrix — ARCH-1 / ARCH-2 / ARCH-3

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** EVALUATION — NOT APPROVED FOR IMPLEMENTATION
**Scale:** 1 = weak, 3 = viable with material work, 5 = exemplary for this concept phase.
**Method:** scored against the specs in this report set, not against renders (none exist yet — scores are architectural judgments and must be re-scored after the Codex v2 concept build).

| # | Criterion | ARCH-1 Verdict Spine | ARCH-2 Evidence Lens | ARCH-3 Review Bench |
|---|---|---:|---:|---:|
| 1 | Five-second State comprehension | **5** | 4 | 4 |
| 2 | Missing Piece comprehension | **5** | **5** | 4 |
| 3 | Chart dominance | 3 | **5** | 4 |
| 4 | Session-result clarity | 4 | 3 | **5** |
| 5 | Queue usefulness | 3 | 3 | **5** |
| 6 | Queue non-interference | 4 | **5** | 4 |
| 7 | Serious-system credibility | 4 | 4 | **5** |
| 8 | Desktop usefulness | 4 | 4 | **5** |
| 9 | Mobile usefulness | 4 | **5** | 4 |
| 10 | One-handed mobile behavior | 4 | 4 | **5** |
| 11 | Progressive-disclosure quality | 3 | **5** | 4 |
| 12 | RangeClarity doctrine safety | **5** | 3 | 4 |
| 13 | Distinctiveness | **5** | **5** | 3 |
| 14 | Implementation feasibility | 4 | 3 | **5** |
| 15 | Resistance to generic-dashboard drift | **5** | 4 | 3 |
| | **Total / 75** | **62** | **62** | **64** |

## Score justifications (where not obvious)

**1 / State comprehension.** ARCH-1's display-scale verdict at the reading origin is unbeatable; ARCH-2's gate is one step smaller (callout shares the load); ARCH-3's eye passes the work-object band first.

**2 / Missing Piece.** ARCH-2's tethered callout is the strongest single explanation ever available to this product; ARCH-1's thread is equally comprehensible without spatial binding; ARCH-3 relies on gate + dossier (two locations, one authoritative).

**3 / Chart dominance.** ARCH-1 trades area for verdict sequence (its named cost); ARCH-2 is maximal; ARCH-3 protects the chart at all widths but shares with a dossier.

**4–5 / Session clarity & queue usefulness.** ARCH-3 is the only architecture that gives the session a body beyond the ledger (position band, stepper walk, completion surface) — the queue becomes a path rather than a list, which is what "useful" means for a bounded review. ARCH-2 treats the session most minimally (score 3: clear but thin).

**6 / Non-interference.** ARCH-2's collapsed-everything model can never collide with the chart; ARCH-1's drawer overlays its own reasoning; ARCH-3's drawer + optional pinned rail introduce more surfaces to police.

**7–8 / Credibility & desktop usefulness.** ARCH-3's provenance band, disclosure memory, and completion state most directly express the `SERIOUS_WORK_PRODUCT_CRITERIA`; a daily-use desk benefits from the loop, not just the read.

**9–10 / Mobile.** ARCH-2 collapses most naturally (it is almost the mobile spec on desktop); ARCH-3 wins one-handed because the stepper lives in the bottom ledger — walking the review requires no reach at all.

**11 / Progressive disclosure.** ARCH-2 is disclosure-native; ARCH-1 deliberately refuses disclosure on desktop (always-visible reasoning), which is a coherent choice but scores low on this axis.

**12 / Doctrine safety.** ARCH-1 is safest (verdict + boundary as one object, nothing annotates the chart). ARCH-2 carries the callout risk — one step from drawing-tool optics, two steps from signal optics (score 3, with hard limits specified). ARCH-3's stepper needs its no-progress-bar rule enforced.

**13 / Distinctiveness.** A verdict spine and an annotated lens are unlike anything in the category; a bench with header/stepper/dossier has familiar cousins (score 3 — mitigated by the gate, not erased).

**14 / Feasibility.** ARCH-3 composes from conventional primitives; ARCH-2's callout requires reliable constraint-to-geometry mapping from real data someday — the open product question (concept freeze §18.1–18.2) lands hardest on it.

**15 / Anti-drift.** ARCH-1's two-object grammar cannot absorb widgets without visible violence; ARCH-3 could quietly grow dashboard organs if ungoverned (score 3 — the dossier's fixed section list is the control).

## Founder-feedback-weighted view

Doubling the five criteria the founder's feedback names directly — State authority (1), session-result clarity (4), queue usefulness (5), serious credibility (7), mobile usefulness (9):

| | ARCH-1 | ARCH-2 | ARCH-3 |
|---|---:|---:|---:|
| Weighted total / 100 | 82 | 81 | **87** |

ARCH-3's margin comes precisely from the axes the founder flagged as broken (queue, session, seriousness); ARCH-1 and ARCH-2 lead on the axes the founder flagged as *already working or fixable by component* (State, chart) — which the State Gate spec repairs in any architecture.

## Sensitivity notes

- If **doctrine safety and distinctiveness** are weighted highest instead, **ARCH-1 wins**; it is the recommendation's designated runner-up and the correct choice if the founder wants the boldest signature with the least policing.
- **ARCH-2 should be chosen only if the tethered callout is confirmed buildable against real engine output**; without the callout it degrades into a thin ARCH-1 and should not be selected in that form. Its callout concept can, however, be trialed later inside either other architecture as a scoped, founder-approved addition.
- Ties inside the matrix were not engineered away: the unweighted totals (62/62/64) honestly reflect three viable, differently-shaped answers. The decision is a weighting decision, and the weights belong to the founder.

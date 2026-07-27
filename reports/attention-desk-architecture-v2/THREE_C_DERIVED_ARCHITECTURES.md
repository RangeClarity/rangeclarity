# Three C-Derived Architectures

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** ARCHITECTURE BRIEFS — NOT APPROVED FOR IMPLEMENTATION
**Classification:** CONCEPT — NOT INCLUDED IN CURRENT BETA

Naming note: to avoid collision with the v1 direction letters, the three v2 architectures are labeled **ARCH-1, ARCH-2, ARCH-3**. All derive from Direction C's one correct decision (evidence dominance) and all share: the State Gate component, the Session Ledger, the four-layer semantic model, the queue spec, the mobile spec, and RangeClarity doctrine. They differ in **object model and interaction skeleton**, not styling.

---

## ARCH-1 — State-anchor-first: "The Verdict Spine"

**Thesis.** The review is a sequence of verdicts; each verdict is one continuous vertical object — state, meaning, missing piece, reasoning — with the chart as its bound exhibit. Read the spine, consult the evidence.

**Desktop layout (1440×1024).** Two objects only. Left 30–34%: the Verdict Spine — a single full-height column beginning with the State Gate (state value at maximum scale, rail, meaning, Missing Piece thread) and continuing *in the same column* through reasoning detail, Thesis vs Evidence, calibration, and boundary. No separate inspector exists. Right 66–70%: the evidence frame, fused to the spine along one shared seam; chart absorbs the full height; context row and vintage under the canvas. Header: thin band with classification and the collapsed Session Ledger.

**Mobile layout.** The spine folds into the standard mobile order (per `MOBILE_CHART_FIRST_SPEC.md`): compact gate → chart → the spine's remaining sections as the disclosure stack → bottom ledger. Mobile and desktop share the spine's content order exactly — one authoring model.

**Eye path.** State value (top-left) → down the thread to Missing Piece → across the seam to the chart → back to reasoning below the gate. One saccade pattern, no triangulation between three panels.

**State Gate placement.** Head of the spine; the gate's seam *is* the spine-evidence boundary, so the verdict physically clamps the chart's left edge.

**Queue model.** Collapsed ledger in the header; right overlay drawer (over the spine's lower sections — never over the chart); optional pinned rail rejected here (a third column would dissolve the two-object clarity).

**Session-result placement.** Ledger line (header) and Session Result slab as drawer header on completion. Never in the spine.

**Chart size and dominance.** ~66–70% width × full workspace height — larger than v1's slab. Dominant by area; the spine dominates by *sequence* (read first), which is the architecture's named trade.

**Inspector behavior.** Abolished as a separate surface. Reasoning is the spine's continuation — always visible, no disclosure on desktop; sections collapse only on mobile.

**Thesis vs Evidence treatment.** A spine section with strict user-authorship: "No thesis recorded" empty state; when present, user thesis quoted, current evidence in product voice, tension line last. Full-width slab reserved for the dedicated Thesis screen later.

**Strongest product moment.** The refusal made monumental: a SKIP verdict at display scale with its reason threaded beneath — the calm "no" as the hero object. No competitor frames refusal this way.

**Primary risk.** Verdict-first can drift toward "the product announces, the chart illustrates" — inverting the evidence-first doctrine; on very wide screens the spine column may feel like a permanent sidebar of prose. Mitigation: spine width cap, evidence seam prominence, chart height supremacy.

**Why not a restyle of C.** Deletes the inspector panel, the session band, and the dock (three of v1's five regions); merges reasoning into the verdict column; introduces the fused seam and drawer. The layout grammar (two bound objects vs three loose panels + strip) is different in kind.

**Screens Codex builds next.** ①Desktop selected-WATCH, ②desktop zero-CLEAR session (selected SKIP), ③desktop queue-drawer open, ④mobile selected-WATCH, ⑤mobile zero-CLEAR session, ⑥mobile queue sheet open, ⑦desktop rare-CLEAR selected (doctrine rehearsal).

---

## ARCH-2 — Chart-lens-first: "The Evidence Lens"

**Thesis.** The chart is the page. The State Gate is the chart's own header — verdict as the frame's title bar — and the Missing Piece is *shown on the evidence* via one tethered callout. Everything else is disclosure.

**Desktop layout (1440×1024).** One dominant object: the evidence frame at ~75–78% width and full workspace height, its State Gate fused as the frame's header. Inside the canvas: the single quiet constraint callout tethered to the geometry that binds the score (e.g., `Missing Piece: Breakout not confirmed` tagging the unconfirmed level). Right edge: a 56px collapsed reasoning rail — vertical tabs (Why not higher? · Thesis · Calibration) that open a 360px overlay panel on demand and close back to 56px. Header: classification + collapsed ledger. No permanent second column.

**Mobile layout.** Compact gate → near-full-bleed chart at the maximum budget the mobile spec allows (~40–44% viewport) with the callout → context/vintage → disclosure stack → bottom ledger. The purest expression of the mobile chart-first spec.

**Eye path.** Gate (frame header) → chart → the tethered callout (which *is* the Missing Piece, in place) → optional rail disclosure for depth.

**State Gate placement.** Fused as the evidence frame's header bar — slightly shorter than ARCH-1's (structure identical, scale one step down), because the callout carries part of the explanatory load.

**Queue model.** Collapsed ledger; **left** overlay drawer (mirrors reading start, keeps the reasoning rail's right edge stable); mobile bottom sheet. Pinned mode rejected (any permanent rail contradicts the lens thesis).

**Session-result placement.** Ledger + drawer-header Session Result slab. The canvas never carries session copy.

**Chart size and dominance.** Maximum of the three architectures — ~78% width, full height. Unambiguously dominant.

**Inspector behavior.** Fully progressive: closed rail by default; one panel at a time; panel overlays the canvas' right margin without reflowing it; Escape closes; state persists per session.

**Thesis vs Evidence treatment.** Rail tab; same authorship rules. Deliberately quiet in this architecture — the lens is about the structural read, and thesis depth belongs to the dedicated screen.

**Strongest product moment.** The binding-reason moment made literal: the reason is *at* the geometry. "Why not higher?" is answered by looking where the product points — an explanatory move TradingView's fixed dashboard cannot make.

**Primary risk.** Doctrine-adjacent: an on-chart callout flirts with drawing-tool/annotation optics, and a near-fullscreen chart flirts with trading-platform ambience. Hard limits required: exactly one callout, text-only, state-tinted hairline tether, no shapes/arrows/levels beyond it, no callout on CLEAR unless it tags the aligned structure descriptively. Secondary risk: reasoning depth is one click away — the always-visible-reason principle is satisfied only by the callout + gate pair. If founder review judges the callout unbuildable from real data, this architecture loses its signature and should not be chosen in a degraded form.

**Why not a restyle of C.** Dissolves the inspector into a collapsed rail, moves the primary explanation *into* the evidence, removes the session band and dock, and reduces the page to one object + disclosures. v1 had three peer panels; ARCH-2 has one.

**Screens Codex builds next.** ①Desktop selected-WATCH (callout on the unconfirmed level), ②desktop zero-CLEAR session, ③desktop reasoning-rail open, ④desktop queue-drawer open, ⑤mobile selected-WATCH, ⑥mobile zero-CLEAR, ⑦mobile queue sheet, ⑧desktop rare-CLEAR (callout rules rehearsed).

---

## ARCH-3 — Workbench-first: "The Review Bench"

**Thesis.** The Desk's unique value over TradingView is not the single read — the indicator already delivers that on-chart. It is the **bounded session as work**: walk ten charts in order, hold each read against its reasoning, and finish with a result. The architecture makes the session physical: a persistent work-object header, a stepper, and a dossier.

**Desktop layout (1440×1024).** Header: classification + session identity + collapsed ledger (top right). Beneath: the **work-object band** — a persistent strip owning selected-object continuity: chart label, timeframe, review position (`3 OF 10`), vintage, and quiet `previous / next` steppers (review order, hard stops at 1 and 10, no wraparound). Below, two fixed panes: left ~66%: State Gate fused to the chart (gate at full ARCH-1 scale); right ~34%: the **Reasoning Dossier** — sectioned, not tabbed: Why not higher? (expanded default), Thesis vs Evidence, Calibration, Boundary; sections are disclosures with persistent state. The dossier is typographically calmer than v1's inspector: three type roles, no micro-labels.

**Mobile layout.** Standard mobile order; the work-object band compresses into the gate's identity line (`Meridian 08 · 4H · 3 of 10`); steppers become 44px `‹ ›` controls flanking the bottom ledger — walk the review one-handed from the bottom bar.

**Eye path.** Work-object band (where am I) → State Gate (what is it) → chart (show me) → dossier (why) → stepper (next). A loop, not a scan — the eye path *is* the work loop.

**State Gate placement.** Full-scale gate fused to the chart inside the left pane, identical spec to ARCH-1; the work-object band above it carries identity, so the gate leads with the state value itself.

**Queue model.** Collapsed ledger; right drawer over the dossier; **plus the stepper as the primary sequential access** — most mid-review chart switching never opens the queue at all. Optional pinned rail at ≥1600px (the one architecture where it coheres, since the bench is already multi-pane).

**Session-result placement.** Ledger evolves with the walk (`CHART 3 OF 10` → `SESSION RESULT · REVIEW COMPLETE`); on stepping past chart 10, the workspace presents the Session Result slab as a designed completion surface (drawer opens with the result header) — the refusal moment as a *finished shift*, not an empty state.

**Chart size and dominance.** ~66% width; largest single surface at every width; dossier capped at 400px so intermediate widths shrink the dossier into disclosures before the chart loses a pixel (per `SERIOUS_WORK_PRODUCT_CRITERIA.md` §13).

**Inspector behavior.** The dossier is a disciplined document, not a widget stack: one subject (the selected chart's reasoning), sections in fixed order, disclosure with memory, cross-reference line to the session's repeated constraint explicitly framed ("This constraint repeats across the session — see Session Result").

**Thesis vs Evidence treatment.** Dossier section with the strongest treatment of the three: user thesis (authored or "No thesis recorded"), current evidence, tension — and the calibration question bound directly beneath it, because thesis-tension is what calibration notes are *about*.

**Strongest product moment.** Completing the walk: ten charts stepped in order, the ledger flipping to `0 of 10 charts earned CLEAR`, the repeated constraint named — the zero-CLEAR session experienced as *finished work with findings*, which is the premium "refusal moment" the concept freeze demands.

**Primary risk.** Most conventional silhouette of the three — two panes + header can drift toward generic-pro-dashboard; the stepper could read as gamified progress. Mitigations: no progress bar or percentage (position only, `3 OF 10`), no completion celebration (the result slab is typographically identical for any tally), dossier-as-document discipline, and the gate's full-scale authority breaking the generic silhouette.

**Why not a restyle of C.** v1 had no object continuity, no sequence, no completion state, and a browsing dock; ARCH-3's skeleton *is* those four things: work-object band (new), stepper walk (new), session completion surface (new), dock deleted. The inspector survives in name only — re-founded as a sectioned dossier with disclosure memory.

**Screens Codex builds next.** ①Desktop selected-WATCH mid-walk (`3 OF 10`), ②desktop zero-CLEAR completion surface, ③desktop queue-drawer open over dossier, ④desktop rare-CLEAR mid-walk, ⑤mobile selected-WATCH with stepper-ledger, ⑥mobile zero-CLEAR completion, ⑦mobile queue sheet, ⑧1024px intermediate width (dossier collapsed to disclosures).

---

## Shared acceptance constraints (all three)

Chart/evidence remains the largest surface at every width; zero-CLEAR renders only through Session Ledger/Result anatomy; WATCH never urgent, CLEAR never actionable (`Instruction: None` present in every gate), SKIP never broken; queue collapsed by default, review order immutable; no green/red, no gauges, no pulse, no celebration; every screen carries the concept classification label and a vintage line; fictional data only, thesis fields user-authored or explicitly empty.

## Material distinctness check

| Dimension | ARCH-1 Verdict Spine | ARCH-2 Evidence Lens | ARCH-3 Review Bench |
|---|---|---|---|
| Page object model | Two fused objects (spine + evidence) | One object + disclosures | Work loop (band + gate/chart + dossier) |
| Where reasoning lives | In the verdict column, always visible | Behind a collapsed rail, on demand | In a sectioned dossier with memory |
| Where Missing Piece explains itself | Gate thread | On the chart (tethered callout) | Gate thread + dossier detail |
| Primary chart access | Queue drawer | Queue drawer | Stepper walk (drawer secondary) |
| Session presence | Ledger only | Ledger only | Ledger + position band + completion surface |
| What v1 structure each deletes | Inspector panel, session band, dock | Inspector panel, second column entirely, dock | Dock, static panels; adds sequence |

Three different answers to "what kind of thing is this screen": a verdict document, a lens, a workbench. None is a cosmetic variant of v1 or of each other.

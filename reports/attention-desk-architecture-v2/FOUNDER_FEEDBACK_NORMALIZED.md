# Founder Feedback — Normalized Problem Statements

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** ANALYSIS ONLY — NOT APPROVED FOR IMPLEMENTATION
**Scope:** Direction C — Balanced Hybrid (v1 concept build). Founder feedback is treated as authoritative usability evidence.

Every observation below was verified against the v1 artifacts (`output/attention-desk-concepts-v1/direction-c-balanced-hybrid/`, four C screenshots, `app.js`, `styles.css`) before normalization. None was softened.

---

## F1 — State lacks visual authority

**Founder observation.** The State is understandable but needs significantly more authority through color, boundary, geometry, typography, or a dedicated treatment.

**Verified evidence.** In `C-watch-desktop-1440x1024.png` the state is a ~20px word in the top-right corner of the evidence slab under a 7px `STATE` micro-label (`.state-read strong { font-size: 20px }`). The chart identity `Meridian 08` is 27px — the object's *name* outranks its *verdict*. The state has no geometry, no boundary treatment, no dedicated component: it is a labeled key-value cell, structurally identical to the `Phase` and `Chase` cells in the evidence foot.

**Normalized problem.** State is rendered as metadata about the chart rather than as the product's primary output. Nothing in the anatomy would break if the state were removed — which is the definition of a badge.

**Root cause.** No component owns the State. It shares the generic `label + value` anatomy used by every other field on the screen.

**Severity.** Critical — the State is the product.

**v2 requirement.** A dedicated, load-bearing State Gate component (see `STATE_GATE_COMPONENT_SPEC.md`) that is structurally fused to the evidence frame.

**Acceptance test.** Blur test: at 8px Gaussian blur of the desktop screen, the State region must still be the most structurally distinct element after the chart. Removal test: deleting the State Gate must visibly decapitate the evidence frame, not merely blank a cell.

---

## F2 — Chart and Evidence correctly primary

**Founder observation.** The chart and Evidence successfully feel like the primary surface.

**Verified evidence.** The evidence slab spans `minmax(630px,1fr)` against a 342px inspector; the chart canvas is the largest single element on both desktop screens.

**Normalized statement.** This is the one structural decision v1 got right. It is a hard constraint on v2, not an open question: chart/evidence dominance must survive every proposed change.

**v2 requirement.** All three v2 architectures must preserve or increase chart dominance. Any architecture in which the chart loses area or hierarchy to a new State treatment fails automatically.

**Acceptance test.** On desktop, the chart canvas remains the largest contiguous surface; on mobile, the chart begins within the first viewport or immediately after a compact State Gate.

---

## F3 — Queue not compelling; should collapse

**Founder observation.** The Queue should probably be collapsed by default, expanded through a chevron, drawer, sheet, or similarly deliberate pattern.

**Verified evidence.** The v1 dock is a permanently visible, full-width strip of ten equal cells (`grid-template-columns: repeat(10, 1fr)`, 101px tall) with 7–9px type. Rows omit the Missing Piece (it exists only in the mobile sheet rows). Cells truncate labels with ellipsis. The strip reads as a tab bar or carousel, consumes ~170px of full-width real estate, and communicates nothing the three session counts do not already say.

**Normalized problem.** The queue is modeled as a *navigation collection* (always-on browsing surface) when its product job is a *bounded work sequence plus a distribution summary*. Always-visible presentation gives it permanent cost with intermittent value — the exact inversion of progressive disclosure.

**Root cause.** v1 inherited "the queue must be visible" from the Visual Constitution's left-rail anatomy and satisfied it with the cheapest container (a dock) rather than asking what the queue is *for* at each moment of the loop.

**Severity.** High.

**v2 requirement.** Collapsed-by-default Session Ledger with deliberate expansion (see `QUEUE_PROGRESSIVE_DISCLOSURE_SPEC.md`). Distribution stays visible while collapsed; rows appear only on request.

**Acceptance test.** With the queue collapsed, a first-time user can state how many charts are in the review and the SKIP/WATCH/CLEAR split. With the queue open, selecting a row closes it and returns focus to the affected chart's State Gate.

---

## F4 — Zero-CLEAR screen semantically confusing

**Founder observation.** It was unclear whether zero CLEAR meant "no good structure," whether it was a chart State, or what had happened.

**Verified evidence.** Three distinct semantic leaks in `C-zero-clear-desktop-1440x1024.png`:

1. The session sentence "Zero CLEAR is a valid result." replaces the chart-level question in the same header slot, same typography — session result and chart question share one anatomy.
2. The session-level sentence "No chart earned the current attention threshold." is rendered *inside the selected chart's Missing Piece band*, directly under the chart-level constraint `Needs cleaner regime` — a session fact injected into chart anatomy.
3. The session counts (`08 SKIP · 02 WATCH · 00 CLEAR`) use the state words at chart-State color and near chart-State scale, so the tally and the verdict compete in the same visual vocabulary. The amber `00 CLEAR` additionally reads as a scoreboard miss.

**Normalized problem.** The interface has no Session Result object. Session information is expressed by *mutating chart-level components*, so the user cannot tell which layer produced any given sentence.

**Root cause.** Missing semantic model. Chart State, selected-chart reasoning, session result, and queue distribution were never separated into distinct components (see `SEMANTIC_MODEL_CHART_VS_SESSION.md`).

**Severity.** Critical — this is a false-confidence risk, not just a comprehension bug: a user who reads zero-CLEAR as a chart state has misunderstood the product's core vocabulary.

**v2 requirement.** A dedicated Session Result component with its own label (`SESSION RESULT`), grammar ("0 of 10 charts earned CLEAR"), location, scale, and anatomy — never sharing any of these with chart State. The selected chart keeps its own independent State Gate at all times.

**Acceptance test.** Show the zero-CLEAR screen for five seconds; the user must correctly answer: (a) what state is the selected chart in, (b) what happened to the session, (c) whether "zero CLEAR" describes the chart or the review. All three, unprompted.

---

## F5 — Mobile acceptable but not premium; not chart-first enough

**Founder observation.** The layout does not keep the eye strongly enough on the chart.

**Verified evidence.** At 430×932: the session band and three-number meter occupy the first ~140px; the chart canvas is 218px tall (~23% of the viewport) and starts ~270px down; 7–8px mono labels persist from desktop; the queue control sits at ~770px; the meter cells are not touch targets; the mobile stylesheet is the desktop stylesheet with sizes reduced — the definition of a compressed desktop.

**Normalized problem.** Mobile inherits desktop's reading order (session first) and desktop's micro-typography, then shrinks the one element that should grow. The chart is the smallest major element on the screen it is supposed to dominate.

**Severity.** High.

**v2 requirement.** A designed mobile reading order (identity → compact State Gate → chart within first viewport → context → disclosures → bottom ledger), 44px targets, mobile type floors, no horizontal overflow (see `MOBILE_CHART_FIRST_SPEC.md`).

**Acceptance test.** At 430×932, 390×844, and 360×800: chart top edge ≤ 45% of viewport height; chart height ≥ 38% of viewport height; no text below 10px; queue reachable one-handed from a persistent bottom ledger.

---

## F6 — Concept feels basic and unresolved

**Founder observation.** Not yet a serious professional work product.

**Verified evidence.** Symptoms across the artifacts: the Missing Piece string appears twice on one screen with identical wording (binding-reason band and inspector block) — duplication reads as template fill; the Thesis vs Evidence block is a single static object shared by every chart, so a SKIP chart in the zero-CLEAR session displays thesis copy about an unconfirmed breakout from the WATCH scenario; the type system has effectively two sizes (27px identity, 7–9px everything else); the evidence slab leaves a large dead zone below the context row on desktop; `New bounded review` and `Add calibration note` are inert; selection re-renders the entire DOM via `innerHTML`, destroying focus; there is no as-of/data-vintage row anywhere even though the Pine engine explicitly distinguishes forming vs confirmed bars; there is exactly one breakpoint (760px), so a 900px window gets the full three-band desktop.

**Normalized problem.** "Basic" is not a styling deficit. It is the absence of an object model (no component owns anything), the absence of system states (no updating/empty/complete/focus behavior), and decoration standing in for structure (micro-mono labels as a costume of seriousness).

**Severity.** High.

**v2 requirement.** Observable seriousness criteria (see `SERIOUS_WORK_PRODUCT_CRITERIA.md`) applied as acceptance gates, not aspirations.

**Acceptance test.** Every fact appears exactly once per screen at one authoritative location; every interactive element has default/hover/focus/selected states; every screen answers "what changed and when" via a data-vintage line; an intermediate 1024px layout exists.

---

## F7 — More critique and genuinely independent iteration required

**Founder observation.** More critique, more iterations, and independent architectural thinking are required before implementation.

**Normalized requirement.** This pass must produce materially distinct architectures — different object models and interaction skeletons, not restyles — plus an eight-lens independent review, and must end with implementation still blocked.

**Acceptance test.** For each proposed architecture, a reviewer can name at least three structural elements (not styles) that do not exist in v1 Direction C, and at least one v1 structure it deletes outright.

---

## Summary table

| # | Problem | Layer | Severity | Governing v2 file |
|---|---|---|---|---|
| F1 | State rendered as metadata, not verdict | Component | Critical | STATE_GATE_COMPONENT_SPEC.md |
| F2 | Chart dominance correct — lock it | Constraint | — | all |
| F3 | Queue modeled as navigation, not sequence + summary | IA / interaction | High | QUEUE_PROGRESSIVE_DISCLOSURE_SPEC.md |
| F4 | No Session Result object; session leaks into chart anatomy | Semantic model | Critical | SEMANTIC_MODEL_CHART_VS_SESSION.md |
| F5 | Mobile is compressed desktop; chart minimized | Responsive IA | High | MOBILE_CHART_FIRST_SPEC.md |
| F6 | No object model, no system states, decoration as seriousness | System design | High | SERIOUS_WORK_PRODUCT_CRITERIA.md |
| F7 | Independent iteration demanded | Process | — | THREE_C_DERIVED_ARCHITECTURES.md |

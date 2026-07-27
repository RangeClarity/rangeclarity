# CLAUDE ARCHITECTURE RECOMMENDATION — FOUNDER AND CROSS-MODEL REVIEW REQUIRED

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** RECOMMENDATION ONLY — NOT A DECISION — NOT APPROVED FOR IMPLEMENTATION

---

## Part 1 — Core architecture questions, answered explicitly

**1. What should the eye see first?**
The selected chart's compound object: State Gate fused to the evidence frame. Within that object, the state value — because the gate is the frame's head. Never the session, never the queue, never a metric.

**2. Where should the chart-level State live?**
Inside the State Gate, the load-bearing header of the evidence frame — the only display-scale state word on the surface. Never in the global header, never floating, never repeated.

**3. How should State attach to the chart, visually and semantically?**
Physically: fusion — shared seam, zero gap, the gate's left rail continuing into the frame border; removing the gate visibly decapitates the evidence. Semantically: the gate names what it governs (`Meridian 08 · 4H · 3 of 10`), so state, subject, and scope are one read.

**4. How can State feel strong without becoming an action prompt?**
Authority from structure, not affordance: display scale, fixed anatomy, fused position, the three-position rail — while carrying no button shape, no hover, no verb, and containing its own boundary (`Instruction: None` and the meaning sentence's built-in negation). Strong the way a section heading is strong, not the way a CTA is strong.

**5. How should Missing Piece remain immediately attached to State?**
Inside the gate on the connected thread: `Why not higher? ─ Missing Piece: <exact Pine string>`. The reasoning surface elaborates; it never owns the primary instance. One authoritative location, always in the same slot.

**6. How does the Queue stay discoverable while staying subordinate?**
By splitting its jobs: the collapsed Session Ledger (fixed location, chevron, counts, repeated constraint) is permanently discoverable and ambient; the rows appear only on deliberate expansion. Ambient summary, on-demand detail.

**7. Right drawer, bottom drawer, modal sheet, dedicated view, or pinned rail?**
Desktop: right overlay drawer (over the reasoning surface — the chart never moves). Mobile: bottom modal sheet (≤82vh). Dedicated view: only at session boundaries (compose set / review result). Pinned rail: optional preference at ≥1600px only, and only in ARCH-3. Bottom drawer on desktop: rejected — it re-creates v1's dock geometry.

**8. Default Queue state on desktop?** Collapsed ledger.

**9. Default Queue state on mobile?** Collapsed bottom ledger bar; sheet closed.

**10. How should chart selection update State, chart, reason, and inspector?**
One scoped transaction ≤240ms: gate text crossfades, rail slot switches discretely, chart swaps under a stable frame, reasoning rebinds, ledger position updates, queue closes, focus lands on the gate, aria-live announces identity + state + Missing Piece. Reduced motion: instant. Never a full-surface rebuild.

**11. How is zero CLEAR communicated as a completed session result?**
Through a dedicated Session Result component with its own grammar and anatomy: `SESSION RESULT / 0 of 10 charts earned CLEAR / 8 SKIP · 2 WATCH · 0 CLEAR / Most repeated constraint: Needs cleaner regime` — in the ledger and the queue-container header, never inside the evidence frame. The selected chart keeps its own independent gate (`SKIP · Needs cleaner regime`). Count grammar plus separate anatomy makes "session outcome" and "chart state" unconfusable.

**12. What is visible by default vs progressive?**
Default: classification, identity, State Gate (state + meaning + Missing Piece + context row), chart, vintage, collapsed ledger, boundary line. Progressive: reasoning detail, Thesis vs Evidence, calibration, queue rows, session result detail, any diagnostics. Rule: what the five-second read needs is ambient; what the five-minute review needs is disclosed.

**13. What makes this a serious daily work product rather than a polished concept page?**
Provenance (vintage line, confirmed/forming), single-owner facts, real system states (empty/in-progress/complete), interaction continuity with focus management, disclosure memory, intermediate-width behavior, and the session-as-work loop — per `SERIOUS_WORK_PRODUCT_CRITERIA.md`. Not density, widgets, or terminal styling.

**14. What can be removed from C without losing value?**
The permanent dock; the header KPI meter; the duplicated Missing Piece; the static prewritten thesis; the dead controls; the sub-10px label system; the dead slab zone; the session-sentence injection into chart anatomy. Everything on this list subtracts confusion when deleted.

**15. What is the minimum architecture that proves the Desk adds value beyond TradingView?**
The indicator already delivers state + reason on one chart. The Desk's irreducible additions are cross-chart and temporal: a bounded review set walked in order, a Session Result with the repeated constraint named, and calibration notes that persist. Minimum: State Gate + evidence frame + Session Ledger/Result + sequential access (stepper or queue) + one calibration affordance. Anything less is TradingView re-rendered in a browser.

---

## Part 2 — Recommendation

**Recommend ARCH-3 — the Review Bench — as the primary candidate for the Codex v2 concept build, with ARCH-1 (Verdict Spine) built alongside it as the designated challenger, and ARCH-2's tethered callout held as a scoped, founder-gated enhancement rather than a base architecture.**

### Why ARCH-3

1. **It fixes what the founder said is broken, structurally.** The three named failures — queue not useful, session result confusing, insufficient seriousness — are ARCH-3's skeleton: the queue becomes a walked sequence with a collapsed ledger; the session gets a body (position band, completion surface, canonical result block); seriousness arrives as provenance, continuity, and completion rather than decoration. The founder-weighted matrix view (87 vs 82/81) reflects exactly this alignment.
2. **It is the only architecture whose signature moment is the Desk's actual differentiator.** ARCH-1's signature (monumental verdict) and ARCH-2's (annotated evidence) both improve the *single-chart read* — which the TradingView layer already owns. ARCH-3's signature is the *finished bounded review*: the zero-CLEAR session experienced as completed work with findings. That is the premium "refusal moment" of the concept freeze, and it answers core question 15 head-on.
3. **State authority is not sacrificed.** ARCH-3 carries the full-scale State Gate spec unchanged; the founder's F1 complaint is solved by the component, in any architecture.
4. **Feasibility protects the concept phase.** ARCH-3 composes from provable primitives; ARCH-2's callout depends on constraint-to-geometry mapping that current open product questions (data entry, integration) cannot yet guarantee.

### Honest costs and the guard against closeness bias

ARCH-3 is the least distinctive silhouette (matrix: 3) and the nearest structural relative of v1's two-pane C — the acceptance gates rightly demand suspicion here. The recommendation rests on the session-as-work thesis and the weighted matrix, not on proximity; but the correct control is competitive: **build ARCH-1 alongside it.** ARCH-1 is maximally distinct, maximally doctrine-safe, and wins the unweighted matrix's State axes; if the Bench render reads generic next to the Spine, the founder sees it immediately and the decision is made on renders, not prose. ARCH-2 is built third if capacity allows, primarily to put its callout in front of the founder as evidence for a future scoped decision; it must not be selected in a degraded no-callout form.

Anti-drift conditions attached to ARCH-3: no progress bar or percentages (position only), fixed dossier section list (no new organs without founder approval), completion surface typographically identical for any tally, gate at full spec scale.

### What this recommendation does not do

It selects nothing. It authorizes concept renders only, under `CODEX_BUILD_BRIEF_V2.md`, in new directories. Founder and cross-model review of the built concepts — scored against `ARCHITECTURE_DECISION_MATRIX.md` criteria — precedes any high-fidelity expansion, and implementation remains blocked behind the concept-freeze approval gate.

**CLAUDE ARCHITECTURE RECOMMENDATION — FOUNDER AND CROSS-MODEL REVIEW REQUIRED**

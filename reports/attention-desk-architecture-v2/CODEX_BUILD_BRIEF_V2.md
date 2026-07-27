# Codex Build Brief — Attention Desk Concepts v2

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** CONCEPT-BUILD BRIEF — IMPLEMENTATION REMAINS FORBIDDEN
**Classification for every generated screen:** `CONCEPT — NOT INCLUDED IN CURRENT BETA`
**Scope:** static concept pages and screenshots only. No app routes, no product code, no edits to any existing file.

---

## 1. Mission

Build the three v2 architectures (`THREE_C_DERIVED_ARCHITECTURES.md`) as reviewable concept screens so the founder can judge them against the v1 Direction C baseline. This is iteration, not implementation: the same pipeline as `output/attention-desk-concepts-v1/` (static HTML/CSS/JS + captured PNGs + a review board), in a **new** directory.

## 2. Output locations (new files only)

- Concepts: `output/attention-desk-concepts-v2/arch-1-verdict-spine/`, `arch-2-evidence-lens/`, `arch-3-review-bench/`
- Shared: `output/attention-desk-concepts-v2/shared/` (may copy tokens/reset/fictional-data from v1 shared; never edit v1 files in place)
- Screenshots: `output/attention-desk-concepts-v2/screenshots/`
- Review board: `output/attention-desk-concepts-v2/review-board.html`
- Reports: `reports/attention-desk-concepts-v2/` (build report, visual QA, updated scorecard against `ARCHITECTURE_DECISION_MATRIX.md` criteria, founder decision sheet)

## 3. Governing documents (in precedence order)

1. Pine implementation + `PRODUCT_TRUTH_AUDIT_v1.md` — vocabulary (exact State, Missing Piece, Phase, Chase strings only)
2. `SEMANTIC_MODEL_CHART_VS_SESSION.md` — four-layer separation rules (binding)
3. `STATE_GATE_COMPONENT_SPEC.md`, `QUEUE_PROGRESSIVE_DISCLOSURE_SPEC.md`, `MOBILE_CHART_FIRST_SPEC.md` — component contracts (binding)
4. `SERIOUS_WORK_PRODUCT_CRITERIA.md` — acceptance criteria per screen
5. `RANGECLARITY_PREMIUM_CONCEPT_FREEZE_v1.md` + `RANGECLARITY_VISUAL_CONSTITUTION_v1.md` — doctrine, palette, typography
6. `THREE_C_DERIVED_ARCHITECTURES.md` — per-architecture layout briefs and screen lists

## 4. Required screens

Per architecture, the screen list in its brief (§"Screens Codex builds next"): 7–8 screens covering desktop selected-WATCH, desktop zero-CLEAR session (selected SKIP chart), queue-open state, rare-CLEAR rehearsal, mobile selected-WATCH, mobile zero-CLEAR, mobile queue sheet, plus ARCH-3's 1024px intermediate width. Capture sizes: 1440×1024 and 430×932 (plus 1024×768 for ARCH-3 ⑧; mobile specs must also be *verified* at 390×844 and 360×800 even if not captured).

New relative to v1 — all mandatory:

- **Queue-open states.** v1 never showed the queue expanded; v2 must show drawer (desktop) and sheet (mobile) with a selected row.
- **Rare-CLEAR states.** CLEAR anatomy must be rehearsed before anyone invents it under deadline: same gate anatomy as SKIP, amber token, `Trend aligned` / `Clean structure` in the Missing Piece slot, `Instruction: None` present, zero celebration.
- **Session-complete surfaces.** Zero-CLEAR must render through Session Ledger / Session Result anatomy with the canonical block: `SESSION RESULT` / `0 of 10 charts earned CLEAR` / `8 SKIP · 2 WATCH · 0 CLEAR` / `Most repeated constraint: Needs cleaner regime`.

## 5. Content rules

- Fictional labels from the competition brief set (Northfield 03, Meridian 08, Atlas 21, …); timeframes as neutral metadata; no real tickers, prices, news, or numeric RC Scores.
- Selected-WATCH scenario: State `WATCH`, Missing Piece `Breakout not confirmed`, Phase `Breakout Watch`, Chase `Low`, Instruction `None`.
- Zero-CLEAR scenario: 8 SKIP / 2 WATCH / 0 CLEAR; selected chart `Northfield 03 · D · SKIP · Needs cleaner regime · Phase: No Structure`; repeated constraint `Needs cleaner regime` (5 charts).
- Thesis vs Evidence: render the **empty state** (`No thesis recorded`) on at least half the screens; where filled, visibly frame the thesis as user-authored.
- Every screen: classification label + vintage line (`As of last close · confirmed bar`).
- Default selection = chart 01 in review order, except screens whose scenario specifies otherwise. Never auto-select by state.
- New copy strings introduced by the v2 specs are marked in the build report as REQUIRES FOUNDER COPY APPROVAL.

## 6. Interaction to demonstrate (concept level)

Row/stepper selection updating gate + chart + reasoning as a scoped transaction (no full-page rebuild); drawer/sheet open/close with focus return; disclosure sections with memory; keyboard path per the queue spec; `prefers-reduced-motion` variants. Controls that cannot function in a static concept must be rendered as labeled specimens, not silent dead buttons.

## 7. Acceptance checklist (every screen, before capture)

1. Chart/evidence is the largest contiguous surface; on mobile, chart begins ≤45% viewport with the mobile spec's budgets.
2. Exactly one display-scale state word (the selected chart's, in its gate); session facts appear only in ledger/result anatomy; the two share no label, location, scale, or anatomy.
3. Missing Piece inside the gate on the `Why not higher?` thread; vocabulary exactly from the Pine set.
4. Queue collapsed by default; expanded states match the queue spec (order, row anatomy, close/focus behavior described in the build report).
5. WATCH not urgent; CLEAR not actionable and not celebrated; SKIP not broken; no green/red, no pulse, no gauge, no progress ring, no action CTA, no signal language.
6. Type floors (≥10px), touch targets (≥44px), no horizontal overflow at 360px, no duplicated facts, no dead zones, no KPI-card meters.
7. Classification label and vintage line present.

Any screen failing any item is rebuilt before review; the visual QA report records the checklist per screen.

## 8. Explicitly out of scope

Editing anything under `output/attention-desk-concepts-v1/`, `reports/attention-desk-concepts-v1/`, `docs/`, `app/`, `pine/`, or any existing file; production components or routes; real data integration or implication of one; authentication, payments, alerts; new Pine work; selecting a winner (the founder decision sheet stays blank); any public claim.

## 9. Definition of done

Three architecture folders + screenshots + review board v2 (side-by-side with v1 C baseline thumbnails for reference) + four reports, all as new files; checklist §7 passing; founder decision sheet prepared with the matrix criteria; **no implementation authorized or implied**.

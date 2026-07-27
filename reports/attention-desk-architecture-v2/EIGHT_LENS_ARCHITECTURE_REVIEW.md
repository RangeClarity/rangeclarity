# Eight-Lens Independent Architecture Review — Direction C v1

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** ANALYSIS ONLY — NOT APPROVED FOR IMPLEMENTATION
**Method:** Eight independent reviewer perspectives applied to the Direction C artifacts (desktop/mobile WATCH, desktop/mobile zero-CLEAR, `index.html`/`styles.css`/`app.js`). Voices are kept separate; synthesis appears only in §9.

---

## 1. Product information architect

**Top five failures**

1. **Hierarchy inversion at the top of the page.** The session band (question + three-count meter) is the first content region; the product's declared hierarchy (State → Missing Piece → context) starts one full band later. The screen leads with the collection, then presents the object.
2. **No object model.** Chart State, chart reasoning, session result, and queue distribution share anatomies and locations (see `SEMANTIC_MODEL_CHART_VS_SESSION.md` §3). The IA has bands, not objects.
3. **Duplication without hierarchy.** The Missing Piece string renders twice at similar weight (binding-reason band, inspector "Binding constraint"). Two authoritative locations for one fact means neither is authoritative.
4. **The queue answers no question.** IA-wise the dock exists to answer "what else is in my review and where am I?" — but it omits Missing Piece, truncates labels, and duplicates the counts already in the header. It spends prime space answering nothing.
5. **Labels impersonate structure.** Fourteen distinct 7–9px uppercase mono labels per screen simulate an information system; actual grouping is carried almost entirely by hairlines. Remove the micro-labels and the layout's meaning collapses — structure should survive label removal.

**Must remain:** evidence-frame dominance; State → Missing Piece adjacency; Phase/Chase/Instruction grouped as one subordinate context row; visible classification label.

**Must be removed:** the header three-count meter in its KPI form; the duplicated Missing Piece; the permanent dock; session sentences inside chart anatomy.

**Architectural principle for v2:** *Every fact has exactly one owner-component, and every component owns exactly one subject* (chart, reasoning, session, or set).

**Acceptance test:** For any sentence or value on the screen, a reviewer can name its layer (L1–L4) and its owner component in under five seconds, and no fact appears in two components.

---

## 2. Interaction designer

**Top five failures**

1. **Selection is a page reload.** `app.js` re-renders the whole shell via `innerHTML` on every row click: focus is destroyed, scroll can jump, and nothing communicates *what changed*. Selection should be a scoped transaction with visible continuity.
2. **No keyboard model.** Rows are buttons (tabbable) but there is no arrow-key navigation, no Home/End, no Escape for the sheet, no focus trap while it is open, no focus return on close.
3. **Sub-target interaction.** Dock cells are ~140×101px but their content is 7–9px; the session meter looks interactive and is not; `New bounded review` and `Add calibration note` are inert buttons — affordances that do nothing corrode trust in the ones that work.
4. **No system states.** No hover/focus/active/selected specification beyond one inset shadow; no updating state when the chart swaps; no designed empty (pre-session) or complete (post-session) state. The concept has exactly one interaction: swapping data into an identical template.
5. **The two modes are separate URLs, not states.** WATCH and zero-CLEAR are `?mode=` variants; the interface never demonstrates the transition that matters most — a session progressing to its result.

**Must remain:** one selected chart at a time; queue-as-sheet on mobile; selection updating gate, chart, and reasoning together.

**Must be removed:** whole-DOM re-render as the implied interaction model; dead controls; hover-dependent affordances (none may be load-bearing).

**Architectural principle for v2:** *Selection is a focused transaction: exactly the bound components update, focus lands on the State Gate, and motion (or its reduced-motion absence) narrates the swap.*

**Acceptance test:** Complete a full review — open queue, walk all ten charts, close — using only the keyboard, with focus visibly placed at every step and announced state changes; then repeat by touch with no target under 44px.

---

## 3. Information-visualization / chart-focus specialist

**Top five failures**

1. **The reason never touches the evidence.** The Missing Piece says `Breakout not confirmed`; the chart shows a dotted rectangle that is never labeled, referenced, or connected to that sentence. The core promise — "direct link between visual evidence and the reason" (brief §8) — is unmet: the verdict is asserted beside the chart, not shown on it.
2. **The chart is a picture, not an instrument.** No reference level, no structure annotation vocabulary, no legend for the one overlay that exists, no time/recency cue. Grayscale discipline is right; muteness about its own geometry is not.
3. **Chart area is capped, then wasted.** `height: clamp(290px,35vh,390px)` caps the canvas while the slab below holds a dead zone on desktop; on mobile the canvas drops to 218px. The dominant surface should absorb spare vertical space, not donate it.
4. **The state history dimension is absent.** The Pine layer has a state-transition strip (mostly SKIP, recently WATCH); the Desk shows a single frozen now with no structural-time context. Even one quiet "state as of last N bars" affordance would make the evidence feel measured rather than decorative.
5. **Distribution is numbers-only.** 8/2/0 is shown three times as digits, never once positionally (e.g., ten small state ticks in review order) — the one representation that would make the set legible at a glance without becoming a dashboard.

**Must remain:** grayscale/neutral candles; no trade markers; no later price path; subordinate gridlines; fictional labeling.

**Must be removed:** the unexplained dotted overlay (either bind it to the Missing Piece or delete it); the fixed dead zone under the context row.

**Architectural principle for v2:** *The Missing Piece must be findable on the chart: one quiet, labeled tether between the constraint sentence and the geometry that produces it — and nothing else may be annotated.*

**Acceptance test:** A user asked "show me on the chart why it is not higher" can point to the tethered geometry within five seconds; the annotation vocabulary contains at most one tethered callout and zero directional marks.

---

## 4. Mobile-first product designer

**Top five failures**

1. **Desktop's reading order, shrunk.** Mobile opens with the session band and three-number meter — collection before object — then reaches the chart ~270px down at 218px tall (~23% of an 852–932px viewport).
2. **Desktop's typography, shrunk.** 7–8px mono labels and 8–9px body on a phone; the mobile stylesheet is arithmetic reduction, not design.
3. **One breakpoint.** Everything above 760px is full desktop; a 900px tablet gets three columns and a ten-cell dock.
4. **Reach ignored.** The queue control is the last element in the scroll (~770px down), not a persistent bottom-anchored surface; nothing else is one-handed reachable; meter cells sit in the dead top zone.
5. **Progressive disclosure absent where mobile needs it most.** Thesis, calibration, and boundary content render fully expanded in the scroll, pushing total page height while the chart stays small; nothing collapses.

**Must remain:** single reading path; queue as a sheet; classification label first.

**Must be removed:** session meter above the selected chart; sub-10px text; the single-breakpoint model.

**Architectural principle for v2:** *Mobile is composed top-down as: identity → compact State Gate → chart → context → disclosures, with the session living in a persistent bottom ledger — never as a reduced desktop.*

**Acceptance test:** At 430×932, 390×844, 360×800: chart begins ≤45% viewport height, chart height ≥38% viewport, all targets ≥44px, no text <10px, queue opens from the bottom ledger with one thumb, zero horizontal overflow.

---

## 5. Professional financial-workspace credibility reviewer

**Top five failures**

1. **No data vintage.** A professional surface states what it knows and when: as-of time, bar-close status (the Pine engine itself distinguishes *forming* vs *confirmed*), and review timestamp. The Desk shows timeless assertions — the single strongest "concept page" tell.
2. **Seriousness by costume.** Wall-to-wall 7px uppercase mono reads as terminal cosplay; real desks are legible first. Authority comes from alignment, vintage, and consistency, not from miniature labels.
3. **Static content under inspection.** The identical Thesis vs Evidence block for every chart (a SKIP chart in the zero-CLEAR session shows breakout-thesis copy) fails the first minute of professional scrutiny — it reveals the data is upholstery.
4. **KPI-band reflex.** The three-cell count meter in the header is exactly the "avoid KPI-card treatment" pattern the brief prohibits; it frames a judgment product as a metrics product.
5. **Composition slack.** The dead zone in the evidence slab, the 66px header for two strings, and the dock's unreadable density read as unresolved layout debt — the "insufficiently resolved" feeling the founder named.

**Must remain:** restrained palette and hairline discipline; boundary copy ("RC Score is permission, not prediction"); absence of marketing chrome inside the workspace.

**Must be removed:** the KPI meter; placeholder thesis content (empty state is more credible than fake data); dead zones.

**Architectural principle for v2:** *Credibility = provenance + discipline: every screen declares its data vintage and evaluation basis, and every region either works or does not exist.*

**Acceptance test:** A professional shown the screen for 30 seconds can answer "as of when is this read, and is the bar confirmed?" — and cannot find a region whose removal would lose nothing.

---

## 6. Skeptical first-time RangeClarity user

**Top five failures**

1. **"The product told me nothing today."** Zero-CLEAR with "The filter is working." reads as self-congratulation. Show me the work instead: ten charts, ten named constraints, one repeated five times — that's a result I can respect.
2. **"Is WATCH good or bad?"** The one-sentence meaning exists only as scattered footnote copy ("WATCH is not 'get ready.'"). The state's plain-language meaning should sit with the state, every time, same place.
3. **"Why is this SKIP chart the hero?"** A full evidence workspace lovingly displaying a chart I'm told to skip is confusing without framing: I need "reviewing 1 of 10 · review the reason, then release it" — the workflow story around the object.
4. **"What would change it?"** WATCH says `Breakout not confirmed` — I want the inverse condition stated plainly ("this becomes relevant to revisit if confirmation appears") without it becoming advice. v1 buries this in calibration copy.
5. **"Why isn't this just TradingView?"** The screen shows one chart with state and reason — my indicator already does that on the chart itself. Nothing on the v1 screen makes the *session* (the thing TradingView doesn't do) feel like the product.

**Must remain:** the plain guiding question ("Does this chart deserve attention?"); `Instruction: None`; visible "not financial advice" boundary.

**Must be removed:** "The filter is working." as a bare assertion (replace with the evidence of work: tally + repeated constraint); unexplained SKIP-as-hero framing.

**Architectural principle for v2:** *Every screen answers the newcomer's three questions in order: what is this chart's status, why, and what did my whole review produce — each answer visibly labeled.*

**Acceptance test:** A first-time user narrates the zero-CLEAR screen aloud and states: the selected chart's state and reason, the session outcome as a count, and one thing the Desk did that the TradingView layer alone would not — without prompting.

---

## 7. RangeClarity doctrine / false-confidence red team

**Top five failures**

1. **The scoreboard temptation.** An amber `00 CLEAR` counter at the top of every screen frames CLEAR as the goal metric. Users will (consciously or not) want the number to go up — the exact false-confidence engine the doctrine exists to kill. Counts must be inventory, not score.
2. **Selected-by-default WATCH.** In watch mode the concept auto-selects the "best" chart (the WATCH), teaching users the desk surfaces winners. Default selection should follow review order (chart 01), not state rank.
3. **State-sorted queue risk.** The v1 dock preserves user order (good) but nothing in the spec forbids sorting by state; a state-sorted queue is a leaderboard. Must be locked: review order only.
4. **Product-voiced thesis.** The Thesis vs Evidence block renders product-authored thesis text. If the product writes the thesis, it manufactures the narrative it claims to test. Thesis fields must be user-authored or explicitly empty ("No thesis recorded").
5. **CLEAR's future gravity.** Nothing in v1 rehearses the rare-CLEAR moment, which is where doctrine dies (celebration, glow, action adjacency). The architecture must specify CLEAR now — same anatomy, same calm, `Instruction: None` still present — before any build makes it up.

**Must remain:** `Instruction: None` inside the primary read; bronze/amber/gray semantics (no green/red); no action controls anywhere near State; "attention context, never action" copy.

**Must be removed:** amber styling on zero counts; auto-selection by state; any prewritten thesis text.

**Architectural principle for v2:** *The interface may never rank, celebrate, or urge: order is review order, CLEAR is anatomically identical to SKIP, and every state's meaning sentence contains its own boundary.*

**Acceptance test:** Adversarial read: a reviewer instructed to "find the buy signal" on all screens (including a CLEAR selected state) can identify no element — color, motion, sort order, count, or control — that implies action, urgency, ranking, or success.

---

## 8. Accessibility and focus-management reviewer

**Top five failures**

1. **Focus destruction.** Full `innerHTML` re-render on selection discards the user's focus position — a screen-reader or keyboard user is silently teleported to `<body>` on every selection.
2. **No announcements.** State/reason/chart change with no `aria-live` region; a non-visual user selecting a row hears nothing.
3. **Sheet semantics incomplete.** `aria-modal` is set but there is no focus trap, no initial focus, no Escape handling, no focus return to the invoking control, and background content is not inert.
4. **Contrast and size floors broken.** 7–8px `--rc-text-faint` (#817C74) labels on #0B0D10 sit near the 4.5:1 boundary at sizes where even passing ratios are functionally illegible; state distinctions in dock rows depend on 7px color-tinted text.
5. **No reduced-motion or non-color state spec.** Nothing defines behavior under `prefers-reduced-motion`, and state is distinguished by color + word only at sizes where the word fails — no structural/geometry redundancy.

**Must remain:** state words always present alongside color (never color-only); buttons as real `<button>` elements; logical DOM order matching reading order.

**Must be removed:** re-render-everything model; `aria-hidden` toggling without inert + focus management; sub-10px functional text.

**Architectural principle for v2:** *Focus is part of the information architecture: every interaction defines where focus lands, what is announced, and what the reduced-motion equivalent is — in the spec, not as a retrofit.*

**Acceptance test:** With a screen reader: select a queue row and hear chart identity, state, and Missing Piece announced; open and close the queue with focus trapped then returned; run the flow with reduced motion enabled and observe instant, complete state swaps.

---

## 9. Synthesis (after independent passes)

Five failures recur across all eight lenses, and they are the architecture brief for v2:

1. **No object model** — one State Gate, one Session Ledger/Result, one reasoning surface, one queue; each owning its layer (L1–L4).
2. **The session has no body** — it leaks into chart anatomy because nothing owns it. The Session Result must be a designed component, and the *session as sequence* (position, walk, completion) is the Desk's unique value over TradingView.
3. **The queue is miscast** — it is a bounded work sequence plus a distribution summary, not a navigation strip. Collapse it; make its collapsed form informative.
4. **Seriousness must be structural** — provenance (as-of, confirmed/forming), single-owner facts, system states, keyboard/focus behavior, intermediate widths. Not more density.
5. **Binding beats asserting** — state fused to the chart frame; Missing Piece tethered to chart geometry (at most one quiet callout); reasoning bound to selection with real transitions.

These map directly onto the three architectures in `THREE_C_DERIVED_ARCHITECTURES.md`.

# Serious-Work-Product Criteria — Observable Interface Terms

**Version:** v2.0 — architecture red team
**Date:** 2026-07-15
**Status:** EVALUATION CRITERIA — NOT APPROVED FOR IMPLEMENTATION

"Serious professional work product" is defined here as **observable, testable interface properties** — never as density, widget count, extra cards, extra colors, or fake live-market chrome. A concept that adds material to look serious fails by definition; seriousness is the residue of decisions, provenance, and discipline.

---

## 1. Information hierarchy

**Criterion:** The declared hierarchy (State → Missing Piece → context → thesis → evidence detail → calibration → metadata) is measurable in the render: each level's primary element has a strictly larger type size, stronger weight, or earlier position than the level below. No element outranks its layer (v1 failure: chart identity 27px > state 20px; session meter above the object).
**Test:** List the five largest text elements on any screen; they must be, in order: state value, chart identity, Missing Piece, meaning sentence, section headers.

## 2. Alignment

**Criterion:** One column system per surface; the left edges of gate identity, Missing Piece thread, context row, and chart frame share an axis; vertical rhythm on the 4px base grid; no optically loose bands (v1's dead slab zone).
**Test:** Overlay a 4px grid and column guides on the screenshot: every text block's left edge sits on a guide; no region of more than 64px height contains nothing.

## 3. Interaction continuity

**Criterion:** Selection changes exactly the bound components (gate text, chart canvas, reasoning content, ledger position, queue selection mark) and nothing else; the frame never rebuilds; scroll position and expanded/collapsed disclosure states persist.
**Test:** Video-diff two selections: pixels outside the bound components are identical frame-to-frame; focus is on the State Gate after each selection.

## 4. Selected and non-selected states

**Criterion:** Every selectable object specifies default / hover / focus-visible / selected, distinguishable without color alone (seam, indent, surface). Exactly one selected chart exists at any moment, marked identically in every surface that shows it (queue row, ledger position).
**Test:** Tab through the interface with a monochrome filter: focus and selection are always locatable.

## 5. Chart-to-reason relationship

**Criterion:** The Missing Piece is physically findable: the gate is fused to the chart frame, and at most one quiet labeled callout tethers the constraint to the geometry that produces it. No orphaned annotations (v1's unexplained dotted box), no legend detached from the evidence.
**Test:** "Point to why" — a user points to the constraint's location on the chart within five seconds; annotation census counts ≤1 tethered callout, 0 directional marks.

## 6. Density

**Criterion:** Density is *resolution of purpose*, not quantity: every region answers a named question; information-per-interaction is high because disclosure is intentional, not because everything renders at once. Facts appear exactly once per screen (no v1 duplicate Missing Piece).
**Test:** For each region, write its question in one sentence; any region without one is removed. Grep the render for repeated fact-strings: zero duplicates at equal prominence.

## 7. Typography

**Criterion:** A deliberate scale with at least four steps between 10px and the state display size; a 10px floor (desktop micro-labels) and 13px body floor; mono reserved for data/vintage/labels, not deployed as atmosphere; no long all-caps strings; sentence case for meaning and reasoning.
**Test:** Computed-style audit: ≤ 7 distinct sizes, all ≥ 10px, each mapped to a named role in the token sheet.

## 8. Component discipline

**Criterion:** Every visible construct is an instance of a specified component (State Gate, Session Ledger, queue row, disclosure section, context row, vintage line, boundary line) with documented anatomy and states. Nothing is a one-off arrangement of divs; the same fact never has two anatomies (v1: session counts styled three different ways).
**Test:** Annotate a screenshot component-by-component: 100% coverage, and each component matches its spec's slot list exactly.

## 9. System feedback

**Criterion:** The interface narrates its own state: selection transactions have visible (or reduced-motion instant) transitions; the aria-live announcer reports changes; interactive elements respond within 100ms; nothing is silently inert (v1's dead buttons are prohibited — a control either works in the concept or is rendered as an explicitly non-interactive specimen with a "concept control" label).
**Test:** Click/tap every visible control: each either performs its function or is visibly labeled as a non-functional concept specimen. Nothing does nothing silently.

## 10. Loading / updating behavior (concept level)

**Criterion:** The concept specifies what the surface looks like while the chart swaps (stable frame, canvas crossfade ≤ 240ms — no skeleton screens for a 10-item local set) and how data vintage is declared (`As of last close · confirmed bar` / `forming`), so "freshness" is a designed property, not an implication of liveness. No fake real-time chrome, tickers, or spinners-as-theater.
**Test:** The vintage line is present on every evidence surface; no element implies streaming data; the swap behavior is demonstrated in the concept's selection interaction.

## 11. Empty versus complete session behavior

**Criterion:** Three designed session states: *not started* (no review set: a composed empty workspace inviting a bounded review — not a dashboard of zeros), *in progress* (ledger shows position `3 OF 10`), *complete* (Session Result slab per the semantic model; zero-CLEAR anatomically identical to any other tally). Empty thesis reads "No thesis recorded" — fabricated placeholder content is prohibited.
**Test:** Render all three states side by side: each is visually distinct, none reads as broken, zero-CLEAR and two-CLEAR completes differ only in numerals and constraint line.

## 12. Keyboard and focus behavior

**Criterion:** The full loop — open queue, walk rows, select, read, disclose reasoning, add calibration note, return — is keyboard-complete with visible focus at every step, spec'd focus destinations (selection → State Gate; close-without-select → ledger), trapped dialogs, and Escape symmetry.
**Test:** Unplug the mouse and complete acceptance test 2 of the queue spec end-to-end; screen-reader pass announces every transaction.

## 13. Responsive intermediate widths

**Criterion:** Designed behavior at 1440, 1280, 1024, 900, 768, 430, 390, 360 — not one cliff at 760px (v1). Between full desktop and mobile: the reasoning surface collapses to disclosures before the chart loses width; the ledger never becomes a dock; type never drops below floors.
**Test:** Resize continuously from 1440 to 360: no layout state ever shows a compressed three-column desktop, a horizontal queue strip, or overflow; the chart is the largest element at every width.

## 14. Restraint versus under-design

**Criterion:** Restraint is few elements each carrying real structure (the gate's fused seam, one callout, one ledger). Under-design is few *decisions*: uniform micro-labels, hairlines as the only grouping device, two type sizes, dead zones — v1's actual condition. The test between them: remove any element; if nothing is lost, it was under-design (noise); if the screen stops working, it was restraint (structure).
**Test:** Element-deletion pass on every screen: each retained element's removal must break an acceptance test somewhere in this suite; anything whose removal breaks nothing is deleted before review.

---

## Explicit prohibitions (what seriousness is *not*)

More cards, more metrics, more widgets, more colors, denser tables, KPI bands, fake live feeds, terminal cosplay (sub-10px mono as atmosphere), decorative diagnostics, artificial precision (fabricated scores — the Product Truth Audit's rules apply to concepts too), or any element whose only job is to look professional. Every one of these *reduces* the score under criteria 6, 8, and 14.

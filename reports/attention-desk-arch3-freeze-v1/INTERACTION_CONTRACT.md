# Frozen Interaction Contract

## Selection transaction

Chart selection is a scoped update inside one stable shell. It updates identity, timeframe, review position, State, State meaning/boundary, Missing Piece, Phase, Chase, chart SVG, Why-not-higher detail, previous/next disabled state, and selected Queue row.

It does not rebuild the page, reset dossier disclosures, reorder rows, or change Session Result.

After a successful Queue selection, focus moves to the selected chart State Gate and one polite live region announces identity, timeframe, State, and Missing Piece.

## Queue open

Open by pointer/tap on the Review Set control, Enter/Space on that button, or `Q` outside an editable field. The selected row receives initial focus. The shell becomes inert. Focus remains trapped inside the modal surface.

Desktop/tablet uses a right overlay drawer. Mobile uses a bottom sheet. The chart does not reflow.

## Queue navigation

- Arrow Down: next row, hard stop at row 10.
- Arrow Up: previous row, hard stop at row 1.
- Home: row 1.
- End: row 10.
- Enter/Space or pointer: select row.
- No wrapping and no sorting.

## Queue close

- Escape, close control, Queue toggle, or backdrop close without selection.
- Focus returns to the Review Set control.
- No selected-chart data changes.
- Selection closes the Queue and sends focus to the State Gate.

## Previous / next

Previous and next move only in fixed review order. They never wrap. Previous is disabled at chart 1. Next is disabled at chart 10. The position label and all chart-bound fields update as one transaction.

## Dossier disclosures

All headers are native buttons with `aria-expanded`, `aria-controls`, and real SVG chevrons. Enter and Space toggle them. Default states:

- Why not higher?: expanded.
- Thesis vs Evidence: collapsed.
- Calibration: collapsed.
- Boundary: expanded.

Disclosure states persist across chart selection.

## Motion and system feedback

Normal motion is limited to 140ms evidence opacity and 220ms drawer/sheet transitions. No pulse, travel, flash, count-up, spinner, or loading theater. Under `prefers-reduced-motion: reduce`, transitions become effectively instant and focus/live-region behavior is unchanged.

## Accessibility

- One display-scale State word plus categorical rail position prevents color-only meaning.
- Queue uses dialog semantics and background inertness.
- Rows expose `role="option"` and `aria-selected`.
- Gate is a focusable labeled region.
- All mobile targets are at least 44 × 44px.
- No hover-only information exists.

## Verified path

`load → Q → selected row focus → End → Home → ArrowDown → Enter → chart-bound update → Queue closes → gate focus → Q → focus trap → Escape → Review Set focus → disclosure keyboard toggle → pointer selection → hard-stop checks`

All assertions pass in `output/attention-desk-arch3-freeze-v1/qa-measurements.json`.

**VERDICT: PASS**

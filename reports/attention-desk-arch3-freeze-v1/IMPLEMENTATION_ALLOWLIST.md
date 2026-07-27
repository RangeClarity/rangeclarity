# No-Creative-Liberties Implementation Allowlist

This document governs any later runtime implementation brief. The current architecture freeze does not itself authorize runtime work.

## Exact screen regions

Implement only:

1. Product Bar.
2. Review Set control.
3. Selected-Object Band.
4. Evidence Column: horizontal State Gate and Chart Evidence Viewport.
5. Reasoning Dossier with exactly five sections.
6. Right Queue drawer / mobile Queue sheet.
7. Mobile normal-flow previous/next region.
8. One polite live region.

No additional screen region is allowed.

## Exact persistent controls

- Review Set open/close control with SVG chevron.
- Previous chart control.
- Next chart control.
- Four disclosure headers.
- Queue close control and backdrop.
- Ten Queue rows.

There are no other controls. Disabled previous/next states are mandatory at hard stops.

## Exact default disclosure states

- Session Result: visible, not collapsible.
- Why not higher?: expanded.
- Thesis vs Evidence: collapsed.
- Calibration: collapsed.
- Boundary: expanded.

## Exact State / Session separation

- State Gate owns one display-scale `SKIP`, `WATCH`, or `CLEAR` for the selected chart.
- Missing Piece remains inside the gate's attached reason thread.
- Session Result owns counted grammar and indigo treatment.
- Session Result never changes on chart selection.
- Queue State words remain recognition-scale.

## Exact desktop behavior

- Product bar above 64px selected-object band.
- Evidence/dossier side by side at full desktop.
- Dossier capped near 378px in the 1440 reference.
- Chart remains the largest surface.
- Queue opens as a right overlay and does not reflow the chart.

## Exact mobile order

1. Product/classification.
2. Review Set control.
3. Identity/timeframe/position.
4. State Gate.
5. Chart and vintage.
6. Dossier.
7. Previous/next.
8. Queue sheet when open.

No alternative mobile stacking is permitted.

## Exact Queue behavior

- Closed by default.
- Exactly ten fictional/chart records in immutable review order.
- Open by pointer, Enter/Space, or `Q`.
- Initial focus on selected row.
- Arrow Up/Down, Home/End with no wrap.
- Select by pointer or Enter/Space.
- Selection closes, updates chart-bound fields, focuses State Gate, and announces once.
- Escape/close/backdrop returns focus to Review Set.
- Background inert and modal focus trapped while open.

## Exact visual tokens

Use the token values in `VISUAL_TOKEN_CONTRACT.md` without reinterpretation. Preserve near-black canvas, warm ivory text, muted bronze WATCH, desaturated gray SKIP, amber CLEAR, indigo session/system, grayscale chart, one-pixel rules, rectangular geometry, type roles, 10px floor, 44px mobile targets, 140/220ms motion, and reduced-motion fallback.

## Exact allowed copy

Allowed product vocabulary is limited to the strings frozen in the canonical architecture document, exact Pine State/Missing Piece/Phase/Chase values, the exact Session Result block, the exact thesis specimen, fixed labels for the component inventory, and explicit rejection/boundary language.

The primary WATCH copy is:

```text
Meridian 08 · 4H
WATCH
Breakout not confirmed
Breakout Watch
Low
Instruction: None
Partial clarity. One binding constraint remains.
WATCH is not “get ready.” Attention context, never action.
```

No numeric RC Score may be fabricated.

## Exact prohibited additions

An implementer must not add:

- dashboard widgets;
- extra cards;
- new analytics;
- alerts;
- ranking;
- search;
- filters;
- sorting;
- watchlists;
- portfolio modules;
- news;
- AI chat;
- social proof;
- onboarding tours;
- action buttons;
- new State labels;
- live-sync claims;
- Evidence Lens annotations;
- extra dossier sections;
- ARCH-1 layout patterns;
- progress bars, completion percentages, thumbnails, infinite lists, State sorting, or “best chart” language;
- green/red semantics, neon, glassmorphism, glow, bento layouts, terminal imitation, fake notifications, or decorative organs.

## Change-control rule

Implementation may solve technical details—component boundaries, semantic HTML, data typing, tests, and performance—only when the visible information architecture, copy, behavior, and visual hierarchy remain unchanged. Any visible or behavioral deviation requires founder approval backed by new user evidence.

**ALLOWLIST STATUS: FROZEN**

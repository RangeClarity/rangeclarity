# ACCESSIBILITY_QA — The Gate v1

## Automated (axe-core 4.10.3, WCAG 2.0/2.1 A+AA rulesets, production build)

| Viewport | Violations |
|---|---|
| Desktop 1448×1086 | **0** |
| Mobile 390×844 | **0** |

Contrast fixes made during the pass: `--faint` #7A766E → #86827A (4.5:1 on row surfaces),
`--skip` #C6564A → #CD5F52 (4.5:1 on ink), WATCH chip bg #A06F24 → #8A5E1D under #FFE5B8
text, explicit `color: var(--fg)` on scan-row buttons (UA button color would otherwise
apply), chart axis labels lightened to #86827A.

## Semantics & keyboard

- Landmarks: `header` / `nav` (labelled ×3: primary, mobile, legal) / `main` / `footer` /
  `section[aria-labelledby|aria-label]` per section.
- Scan rows: real `<button>`s with `aria-pressed` selection state; selection changes are
  announced via a visually-hidden `aria-live="polite"` region (symbol, state, score, note).
- Tabs: `role=tablist/tab` + `aria-selected`. Settings: `role="switch"` + `aria-checked`.
- Charts: `role="img"` with descriptive labels that state the data is illustrative;
  decorative SVGs (`sparklines`, icons, shield, ring) are `aria-hidden`.
- Walkthrough: `role="dialog" aria-modal`, focus moves to Close on open and returns via
  natural stacking; Esc, ←/→, dot buttons labelled "Go to step N: <title>";
  autoplay suppressed under `prefers-reduced-motion` (Play/Pause hidden, manual Next).
- Resources menu: `aria-haspopup/aria-expanded`, `role=menu/menuitem`, Esc + outside-click
  close. Mobile menu button has open/close labels.
- FAQ: native `<details>/<summary>` (built-in keyboard support), custom marker only.
- Focus visibility: 2px amber `:focus-visible` outline with 3px offset on every
  interactive element (verified by keyboard sweep).
- `prefers-reduced-motion: reduce` collapses all transitions/animations (media block)
  and disables the walkthrough timer; in-demo "Interface motion" switch offers the same
  control explicitly.

## Known notes

- Small mono metadata (9–10px) is decorative/secondary and passes AA contrast; primary
  content reads at 13px+.
- Chart information is never color-only: every state is also labelled by text chip and
  numeric score.

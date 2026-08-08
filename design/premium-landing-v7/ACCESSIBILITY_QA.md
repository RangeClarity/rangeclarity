# ACCESSIBILITY QA — premium-landing-v7

## Contrast (WCAG, computed) — all text ≥ 4.5 (AA normal) after repair
| Pair | Ratio |
|---|---|
| ink / ivory | 14.62 |
| ink-soft / ivory | 8.37 |
| ink-faint / ivory | 6.43 |
| ink-faint / cream | 5.95 |
| eyebrow teal-ink / ivory | 5.31 |
| trust teal-ink / teal-soft | 4.79 |
| button white / orange-btn (#c14f15) | 4.78 |
| CLEAR / clear-soft | 5.60 |
| WATCH / watch-soft | 4.74 |
| SKIP / skip-soft | 5.23 |

Repair: darkened ink-faint, added teal-ink for small eyebrow/label text, deepened CLEAR/WATCH,
dedicated AA button orange (living orange retained for accents/glow/hover), darker SKIP badge text.

## Keyboard / SR / motion
- Focus-visible outlines on all interactive elements (verified: Tab → nav link focus, outline solid).
- State never by color alone: CLEAR/WATCH/SKIP badges carry a text label + dot; lens states are labeled.
- Semantic landmarks: header/nav/main/section/footer; aria-label on nav, scanner group, rows;
  FAQ uses aria-expanded/aria-controls; toggles use aria-pressed; decorative SVG aria-hidden.
- prefers-reduced-motion honored (scanner shows final state; transitions collapsed).
- 0 pageerror/console errors across desktop, mobile, scrolled, and reduced-motion contexts.

Note: SKIP scanner rows are intentionally de-emphasized (opacity) as "set aside" content; their
badge text is darkened so it stays legible; this is a deliberate, disclosed design choice.

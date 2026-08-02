# RESPONSIVE_QA — The Gate v1

Validated on the production build at every target width (full-page screenshots archived
in the release bundle under `screenshots/`).

| Viewport | Result | Notes |
|---|---|---|
| 1448×1086 (reference) | PASS | Composition matches mockup: header 49px (ref 48), H1 top 138 (ref 132), demo panel top 76 / left 572 / w 797 (ref 75/578/790) |
| 1440×900 | PASS | Identical layout; demo fully above fold with hero |
| 1280×800 | PASS | Demo grid narrows (232/1fr/220); no wraps introduced |
| 1024×768 | PASS | Hero stacks: copy block (max 620px) above full-width demo; all 3 demo columns retained |
| 768×1024 | PASS | Scan list becomes 2-column grid above chart+report pair; header switches to menu button; steps 2×2; pricing stacks; trust bar 2×2 |
| 430×932 | PASS | Single column; demo: list (all 10 rows) → chart+axis → legend → report card; example cards stack; trust bar 1-col |
| 390×844 | PASS | Headline impact preserved (3 lines, ~32-38px); CTAs full width; micro-features 2×2 grid; no clipped text; product proof (chips, chart, report) fully present |

Checks applied at each width:

- No horizontal overflow (`document.scrollWidth − innerWidth ≤ 1`; also asserted by
  `home.e2e.ts` at desktop and manually via Chromium mobile shots).
- No text clipping/orphaned fragments (visual review of full-page captures).
- Tap targets: nav CTA 30px within 48px header row; mobile menu rows 44px+; scan rows
  ~38px full-width (mobile) — acceptable for list rows with generous horizontal area.
- Demo credibility preserved on mobile: all 10 rows shown (no hidden-scroll data
  contradiction), report card totals visible.
- Mobile-only adjustments: "Demo Data" tag hidden ≤480 (disclosure line retains the
  honesty statement); demo tabs hidden ≤640 (SCAN view only — WATCHLIST/SETTINGS are
  desktop affordances).

Intentional design (not stacking-by-accident): 2×2 step grid at tablet, scan-list 2-col at
768, example cards 2+1 at 640 and 1-col at 430, pricing single column ≤768 with features
under a hairline.

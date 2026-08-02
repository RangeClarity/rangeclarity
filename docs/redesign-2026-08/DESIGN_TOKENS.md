# DESIGN_TOKENS — The Gate v1 (approved mockup implementation)

All tokens are scoped under `.page` in
`app/designs/rangeclarity-the-gate-v1/theGate.module.css` (repo convention: design
routes own their tokens; `app/globals.css` is legacy and intentionally untouched).

## Color

```css
--bg: #0A0B0E;            /* page base */
--bg-deep: #08090B;       /* top/bottom fade */
--panel: #111318;         /* product surfaces */
--panel-2: #15181D;       /* raised surfaces (cards) */
--row: #14171C;           /* scan rows */
--ink: #0B0C0F;           /* inset wells (chart bg) */
--fg: #F2F1EC;            /* primary text (warm off-white) */
--dim: #A6A29A;           /* secondary text */
--faint: #7A766E;         /* tertiary/labels */
--line: rgba(242, 241, 236, 0.10);
--line-strong: rgba(242, 241, 236, 0.17);
--amber: #E8A13D;         /* THE accent — CTAs, WATCH, highlights */
--amber-bright: #F4B458;  /* hover */
--amber-deep: #8A5F1F;    /* borders/dims of amber */
--amber-ink: #221604;     /* text on amber */
--skip: #C6564A;          /* muted red (text/icon) */
--skip-bg: rgba(176, 70, 60, 0.16);
--skip-border: rgba(198, 86, 74, 0.38);
--watch: #E8A13D;         /* amber (text/icon) */
--watch-bg: rgba(232, 161, 61, 0.14);
--watch-border: rgba(232, 161, 61, 0.36);
--clear: #4CA06C;         /* calm green (text/icon) */
--clear-bg: rgba(61, 138, 95, 0.16);
--clear-border: rgba(76, 160, 108, 0.4);
--candle-up: #2F9E6A;
--candle-down: #C14B41;
--glow-amber: 0 0 24px rgba(232, 161, 61, 0.14);   /* restrained */
```

Chips render as filled tints (`*-bg` + `*-border` + state text color) — matches mockup
chip construction. Semantic mapping per brief §16: SKIP red / WATCH amber / CLEAR green.

## Typography

Loaded via `next/font/local` (woff2 committed in `fonts/`), exposed as CSS vars on `.page`:

```
--font-display: Space Grotesk (500/600/700) — H1–H3, nav brand, buttons, prices
--font-body:    Inter (400/500/600) — paragraphs, feature rows, FAQ bodies
--font-mono:    JetBrains Mono (400/500/600/700) — eyebrows, labels, tickers, scores, axis
```

Scale (desktop reference 1448):

| Role | Size/line | Weight | Tracking |
|---|---|---|---|
| H1 | clamp(2.6rem → 4.05rem) / 1.06 | 700 | -0.022em |
| H2 section | 1.9rem / 1.15 | 700 | -0.018em |
| H3 card | 1.02–1.12rem | 600 | -0.01em |
| Lead | 1.02rem / 1.62 | 400 | 0 |
| Body | 0.92rem / 1.6 | 400 | 0 |
| Eyebrow (mono) | 0.72rem | 600 | 0.18em caps |
| Nav link | 0.72rem | 600 | 0.10em caps |
| Micro label (mono) | 0.62–0.66rem | 500 | 0.12em caps |
| Ticker / score (mono) | 0.72–0.78rem | 600–700 | 0.02em |
| Price | 2.1rem | 700 | -0.02em |

## Geometry

```
--container: 1288px;  /* measured content width at 1448 ref ≈ 1288 + 2×80 gutter */
--gutter: clamp(20px, 5.5vw, 80px);
--r-panel: 12px;   /* demo panel, pricing cards */
--r-card: 10px;    /* legend/example cards, quote card */
--r-btn: 7px;
--r-chip: 4px;
--r-thumb: 5px;    /* sparkline wells */
--header-h: 52px;
Section rhythm: hero pad-top 46px, pad-bottom 56px; sections 64–84px block padding;
mid-band single bordered panel w/ internal 3-col grid, dividers 1px --line.
```

Hero grid at ≥1200px: `minmax(0, 30fr) minmax(0, 62fr)` with 44px gap (mockup ratio).
Demo internal grid: `250px 1fr 232px`, gaps 14px. Borders always 1px; no drop shadows
except `--glow-amber` on the demo panel and shield.

## Motion

```
--t-fast: 140ms ease-out       (hovers, chips)
--t-med: 260ms cubic-bezier(.2,.7,.3,1)  (row select, tab swap)
--t-score: 700ms ease-out      (ring/score reveal)
Demo walkthrough steps: 3.2s cadence.
@media (prefers-reduced-motion: reduce) → all transitions/animations disabled,
walkthrough becomes stepped (no autoplay).
```

## Breakpoints

1448 reference · ≤1280 laptop (demo grid 230px/1fr/210px) · ≤1120 (report card moves
below chart, 2-col) · ≤1024 tablet (hero stacks, demo full-width) · ≤860 (mid band 1-col,
how-it-works 2×2) · ≤768 (pricing stacks) · ≤640 phone (scan list horizontal-scroll
cards, nav → menu button, micro-features 2×2) · ≤430/390 (type step-down, full-bleed
demo, CTAs full-width).

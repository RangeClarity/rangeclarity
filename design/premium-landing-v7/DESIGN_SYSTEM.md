# premium-landing-v7 — Design System

Scoped, warm-light design system for the RangeClarity premium landing page.
All tokens are declared on the route root (`.page` in `premium.module.css`) so
nothing leaks into `globals.css` (a dark neon theme used by other `/designs/*`
routes) or any other route. Source of truth: `app/designs/premium-landing-v7/premium.module.css`.

## Palette (warm light)

| Token | Value | Use |
|---|---|---|
| `--ivory` | `#fbf8f2` | page background |
| `--cream` | `#f5efe3` | alternating section wash |
| `--surface` | `#ffffff` | cards / panels |
| `--surface-warm` | `#fffdf9` | subtle warm surface |
| `--ink` | `#1c2436` | primary text (deep navy/graphite) |
| `--ink-soft` | `#414a5e` | body text |
| `--ink-faint` | `#6b7386` | captions / meta |
| `--line` | `#ece5d8` | faint warm border |
| `--orange` | `#e8712d` | primary action (living orange) |
| `--teal` | `#1f9e94` | context accent |
| `--clear` | `#2f7d54` | CLEAR (restrained forest green) |
| `--watch` | `#c2892b` | WATCH (warm ochre) |
| `--skip` | `#9aa0ab` | SKIP (soft stone gray) |

Forbidden (per §5, not used anywhere in this route): pure white/black fields,
neon green, signal red, purple AI gradients, heavy glassmorphism, glowing orbs.

## Typography

- Display: **Instrument Serif** (`--font-display`) — headlines/H2.
- Sans/UI: **Manrope** (`--font-sans`) — body + UI.
- Data: **IBM Plex Mono** (`--font-mono`) — market labels, counts, eyebrows.

Loaded via `next/font/google` (self-hosted at build, no layout shift, system
fallbacks attached). Config: `fonts.ts`.

Scale: `--display` clamp(2.6rem–4.3rem)/1.04; `--h2` clamp(2rem–3rem)/1.1;
`.h3` 1.22rem; body 17px/1.6; `.lead` clamp(1.05–1.28rem). Mono eyebrow 12px,
0.14em tracking, uppercase.

## Spacing / radii / elevation

8px base scale `--s-1..--s-10` (4→128). Radii `--r-sm..--r-xl` (8→26) + pill.
Elevation `--shadow-sm/md/lg` (warm, low-alpha navy shadows). Container `--maxw` 1120px.

## Motion tokens

`--ease` cubic-bezier(.22,1,.36,1); durations `--dur-1..4` (140→640ms).
All transitions collapse to ~0ms under `prefers-reduced-motion: reduce`
(global rule at the bottom of the module).

## Primitives

- `CtaLink` — the single interactive link/button (variants: primary/secondary/ghost/nav);
  preserves UTM, fires `rcTrack`, smooth-scrolls anchors (reduced-motion aware).
- `SectionHeading` — mono eyebrow + serif H2 + optional lead.
- `StateBadge` — CLEAR/WATCH/SKIP; state by label+dot+color (never color alone).
- `Panel` — warm surface container with border + soft elevation.

## Breakpoints (planned)

1440 / 1280 / 1024 / 768 / 430 / 390. Hero collapses to single column below 900px;
scanner simplifies row motion and reduces sticky duration on mobile.

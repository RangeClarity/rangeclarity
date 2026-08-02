# COMPONENT_INVENTORY — The Gate v1

Route: `app/designs/rangeclarity-the-gate-v1/` · mounted at `/` via `app/page.tsx`
re-export (repo convention; design route itself is noindex + gated).

## New components

| Component | File | Type | Purpose |
|---|---|---|---|
| `TheGateV1Page` | `page.tsx` | server | Composition + noindex metadata |
| `SiteHeader` | `components/SiteHeader.tsx` | client | Sticky nav, Resources dropdown, mobile menu (Esc/outside-click close) |
| `HeroSection` | `components/HeroSection.tsx` | client | Copy column + CTA row + micro-features; owns walkthrough-open state |
| `HeroProductDemo` | `components/HeroProductDemo.tsx` | client | SCAN/WATCHLIST/SETTINGS tabs, scan list w/ selection, Share (clipboard), Export (JSON download), Re-scan, live-region a11y announcements |
| `SessionRing` | (in HeroProductDemo) | client | Segmented SVG donut computed from session data |
| `ReportCard` | (in HeroProductDemo) | client | Ring, state tiles, quality bar, time saved, weakest lens, re-scan strip |
| `WalkthroughModal` | (in HeroProductDemo) | client | 45-second guided tour: 6 auto-advancing steps (3.4s), dots, Play/Pause, arrow keys, Esc, backdrop close, focus management, reduced-motion → manual stepping |
| `ProductChart` | `components/ProductChart.tsx` | shared | Pure-SVG candles + p88 regression channel + EMA ribbon + volume dots + HTML axis rail w/ price tag |
| `Sparkline` | (in ProductChart) | shared | Neutral row thumbnails |
| `MiniCandles` | (in ProductChart) | shared | Example-card candle thumbs |
| `HowItWorksSection` | `components/Sections.tsx` | server | 4 steps + dashed connectors + quote card |
| `MidBandSection` | `components/Sections.tsx` | server | False-confidence ✕ list · members ✓ list + shield SVG · real chart examples |
| `PricingSection` | `components/Sections.tsx` | server | Two plan cards (mirrors `lib/payments/plans.ts` truth), Free Preview line, LS microcopy |
| `FAQSection` | `components/Sections.tsx` | server | `<details>` accordion, 8 items |
| `SiteFooter` | `components/Sections.tsx` | server | Trust bar + legal row |
| icons | `components/icons.tsx` | shared | 22 custom SVG icons — one family: 20×20 grid, 1.6 stroke, round caps |
| fonts | `fonts.ts` + `fonts/*.woff2` | — | next/font/local: Space Grotesk 500-700, Inter 400-600, JetBrains Mono 400-700 (latin, 220KB committed, zero build-time network) |
| data | `data.ts` | — | All copy constants, links (funnel truth), deterministic seeded demo data (mulberry32), session aggregates computed from the list |

## Reused (not forked)

- `app/_components/FoxSeal.tsx` — brand seal (header, demo brand, quote card, footer)
- Funnel routes: `/beta`, `/beta/free-access`, `/beta/tradingview-access`, `/beta/faq`,
  `/beta/how-to-use`, `/beta/disclaimer`, `/beta/feedback`, `/tradingview-setup`,
  `/terms`, `/privacy`
- `lib/payments/plans.ts` — prices/labels mirrored (not imported into client bundle;
  values asserted equal in copy)

## Styling

Single module `theGate.module.css` (~1,100 lines): tokens scoped under `.page`
(see DESIGN_TOKENS.md), zero global-CSS changes, zero new dependencies, no Tailwind,
no absolute positioning except the modal overlay, axis rail, and popular tag.

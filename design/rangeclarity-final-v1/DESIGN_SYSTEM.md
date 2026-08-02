# RangeClarity — Final v1 Design System (2026-08-02, corrected-mockup contract)

Implemented in `app/designs/rangeclarity-the-gate-v1/theGate.module.css` (tokens on `.page`).
Source of truth: founder's corrected v2 mockup. This document is the formal spec.

## Brand qualities
Premium · Calm · Precise · Disciplined · Technical · Trustworthy · Restrained · Structure-first.

## Forbidden qualities
Generic SaaS, crypto casino, neon cyberpunk, glassmorphism, excessive glow, rounded-card
overload, AI-template feel, signal-product language, beginner-tool aesthetic, decorative
clutter, **any visible scoring system** (no RC Score, no 0–100, no ranking numbers,
no confidence %, no score bars).

## Color system
| Token | Value | Use |
|---|---|---|
| `--bg` / `--bg-deep` | #0A0B0E / #08090B | page base / top fade (never pure black) |
| `--panel` / `--panel-2` | #111318 / #15181D | primary / secondary surface |
| `--row` / `--ink` | #14171C / #0B0C0F | muted surface / inset wells |
| `--line` / `--line-strong` | rgba(242,241,236,.10 / .17) | default / strong border |
| active border | rgba(232,161,61,.15–.55) | demo panel, Pro card |
| `--fg` / `--dim` / `--faint` | #F2F1EC / #A6A29A / #86827A | text hierarchy |
| `--amber` / bright / deep / ink | #E8A13D / #F4B458 / #8A5F1F / #221604 | primary accent, hover, dim, on-amber text |
| CLEAR | text #4CA06C · chip #35754E/#4A8F64/#CDEFDA | calm green |
| WATCH | text #E8A13D · chip #B57F2B/#D19A3E/#241604 (dark text on amber) | amber |
| SKIP | text #CD5F52 · chip #8F3D34/#A85448/#FFD9D2 | muted red |
| chart | grid rgba(242,241,236,.05) · candles #2F9E6A/#C14B41 · channel #E8A13D · MA rgba(47,158,106,.42) | |
| focus ring | 2px `--amber`, 3px offset | all interactives |

## Typography
Display **Space Grotesk** (500/600/700) · Body **Inter** (400/500/600) · Utility
**JetBrains Mono** (400–700). Committed woff2, `next/font/local`.

| Role | Spec |
|---|---|
| H1 | clamp(29.6→35.2px)/1.13, 700, -0.02em |
| H2/eyebrows | mono 10.7px, 600, 0.18em caps, amber |
| Body lead | 12.8px/1.62 `--dim` |
| Compact body | 10.2–10.6px/1.45–1.55 |
| Label / micro | mono 8–9.6px, 600, 0.08–0.17em caps |
| Nav | display 11.2px, 600, 0.10em caps |
| Buttons | display 600: md 12.6px / sm 11.4px / xs 10.1px |
| Table row | mono ticker 9.9px 700 · tf 9px `--faint` |
| Chart labels | mono 9px axis / 8.5px dates |
| Report labels | mono 9px caps `--faint`; values mono 700 |
| Pricing | kicker mono 9.9px caps · price display 20.5px 700 · features 9.4px |

## Spacing scale
2 · 4 · 6 · 8 · 11 · 13 · 16 · 18 · 22 px. Bands separated by 14px (`.section` 7px×2).
Band padding 13–18px; column padding 15–17px; row padding 3–4px.

## Geometry
Container **1306px**, gutter clamp(16–70px). Radii: band 13 / panel 11 / card 8 / button 7 /
chip 4. Borders always 1px. Table row height ≈24px. Chart min 196px tall, ≈45% of demo
width. Demo grid 236 / 1fr / 248. Hero grid 350 / 1fr, gap 18. Lower band grid
0.98/1.14/0.94/1.08 fr with hairline column dividers.

## Motion
160–280ms ease-out only (no bounce): hovers 160ms, tab/row 160ms, chevron 200ms,
walkthrough autoplay 3.4s/step. `prefers-reduced-motion` collapses all animation and
disables autoplay; in-demo "Interface motion" switch mirrors it.

## Component inventory
SiteHeader · HeroSection (band) · HeroProductDemo (tabs, toolbar w/ Share/Export/currency,
ScanResultsTable w/ sort+filter, VerdictBadge chips, ChartPanel, VerdictSummaryCards,
ReportCard w/ SessionRing + TimeSaved + WeakestLens, walkthrough dialog) ·
HowItWorksSection (band, 4 WorkflowSteps + arrows + TrustMessagePanel) ·
LowerBandSection (FalseConfidence · MemberBenefits+shield · RealChartExamples ·
PricingColumn w/ Core/Pro PricingCards) · FAQSection · SiteFooter (trust band + legal row).
Shared: Button variants (primary/ghost × md/sm/xs), band/panel classes, custom icon set
(20×20, 1.6 stroke), FoxSeal brand mark.

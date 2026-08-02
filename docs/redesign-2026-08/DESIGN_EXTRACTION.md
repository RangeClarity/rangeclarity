# DESIGN_EXTRACTION — Approved homepage mockup (2026-08-02)

Source of truth: founder-approved mockup `ChatGPT_Image_Aug_2_2026_09_28_38_AM_1.png`,
native **1448 × 1086** (reference viewport). Copy of the file: `qa/redesign-2026-08/mockup.png`
(workspace) — not committed. This document records what was measured/extracted from the
image before implementation, plus every place where repository business truth (AGENTS.md)
overrides mockup copy.

## Page anatomy (top → bottom)

1. **Header** (~48px tall, full-width, hairline bottom border)
   - Left: brand seal + "RangeClarity" wordmark (Grotesk 600).
   - Center-right nav, caps, letterspaced: THE GATE · HOW IT WORKS · PRICING · FAQ · RESOURCES ▾.
   - Right: ghost button ("Log in" in mockup — see deviations) + amber primary CTA.
2. **Hero** (first viewport, two columns ≈ 30/70 at 1448)
   - Eyebrow (mono caps amber): `CHART TRIAGE · ATTENTION FILTER`.
   - H1, 3 lines, ~60–64px/1.06, weight 700, tracking ≈ -0.02em:
     "Most charts do / not deserve your / attention today."
   - Lead ≈16px/1.6 dim, ~46ch.
   - CTA row: amber solid + outlined secondary with play glyph ("Watch 45-Second Demo").
   - Micro-feature row: 4 items, each = small amber outline icon + 2-line caption
     (10 Charts Scanned / Objective Scoring / Skip The Noise Save Time / Focus Only On
     High-Quality Setups).
3. **Hero product demo** (right, ~840px wide panel, radius ~12px, amber-tinted hairline,
   faint outer glow)
   - Panel top bar: mini seal + "RangeClarity", tabs SCAN / WATCHLIST / SETTINGS
     (active tab underlined amber), right: Share · Export · USD chips.
   - Left column (~260px): `SCAN RESULTS · 10 CHARTS`, 10 rows: sparkline thumb,
     ticker + timeframe, state chip, RC score. One row selected (lighter + border).
   - Center: candlestick chart w/ trend channel (two amber diagonals), moving-average
     ribbon, price axis right, amber price tag, star/box/list glyphs top-right,
     volume dots bottom.
   - Right (~230px): REPORT CARD — ring "10 Scanned", 3 stat tiles (WATCH/CLEAR/SKIPPED),
     QUALITY SCORE n/100 + amber progress bar, TIME SAVED ~n min "vs. full manual review",
     footer strip "Scan completed 2m ago" + "Re-scan Now" button.
   - Bottom of demo: 3 legend cards (SKIP / CLEAR / WATCH) with colored titles +
     3-line descriptions.
4. **HOW IT WORKS** — eyebrow left; 4 steps in a row, dashed connectors, round icon
   badges (amber stroke): 1 Scan Your Charts · 2 RangeClarity Triage · 3 Get Your Report ·
   4 Focus & Execute; right-side quote card ("Built for traders who value clarity, not
   noise…").
5. **Mid band** (one bordered panel, 3 columns):
   - WHY MOST INDICATORS CREATE FALSE CONFIDENCE — 4 ✕ rows + amber conclusion
     ("More indicators. More confusion. Worse decisions." / "RangeClarity does the
     opposite.").
   - WHAT MEMBERS GET — 7 ✓ rows + central glowing shield illustration.
   - REAL CHART EXAMPLES — sub-line + 3 mini chart cards (SKIP/CLEAR/WATCH) + captions
     + "View more examples →".
6. **Pricing** — center eyebrow `SIMPLE PRICING. POWERFUL EDGE.`; 2 cards (~770px total),
   right card amber-bordered with MOST POPULAR tag. Card: tier kicker, blurb, big price,
   6 ✓ features (right column inside card), amber CTA, microcopy under button.
7. **Footer** — single trust bar, 4 icon+text items separated by hairlines:
   Built by Traders, for Traders · Data-Driven & Objective · Privacy First. No Data
   Selling · Cancel Anytime (see deviations).

## Measured colors (mode-sampled from PNG)

| Element | Sampled | Token decision |
|---|---|---|
| Page background | #080810–#0D0E12 | `--bg #0A0B0E`, deep `#08090B` |
| Header bar | #080808 + blur | `rgba(8,9,11,.86)` + blur |
| Demo panel | #101010–#14171B | `--panel #111318`, alt `#15181D` |
| Scan row | #101018 | `--row #14171C`, selected lighter + amber hairline |
| CTA amber | #E0A048 | **#E8A13D** (existing brand amber — within tolerance, snapped) |
| CTA text | dark brown | `#221604` |
| H1 | #F0F0F0 | `--fg #F2F1EC` |
| Body | dim warm gray | `--dim #A6A29A`, faint `#7A766E` |
| Chip red (SKIP) | #A03028 | `--skip #B0463C` family |
| Chip amber | #B07020 | `--watch = amber` family |
| Chip green | #307048 | `--clear #3D8A5F` family |
| Candles | green/red muted | `#2F9E6A` / `#C14B41` |
| Borders | ~10–14% warm white | `rgba(242,241,236,.10/.16)` |

## Typography decision

Mockup renders a geometric grotesk for display, neutral sans for body, mono for
labels/numbers. Repo previously shipped **no** webfonts (fragile "Arial Narrow" display
stack). Implemented via `next/font/local`, files committed under the design route:

- Display/UI: **Space Grotesk** 500/600/700
- Body: **Inter** 400/500/600
- Labels/numeric: **JetBrains Mono** 400/500/600/700

## Approved-copy deviations (business truth > mockup text)

AGENTS.md is the repo's commercial source of truth and the task brief's own claim-safety
section (§17) requires accurate claims. The following mockup strings are **intentionally
not shipped**; each is one constant in `data.ts`:

| Mockup | Shipped | Why |
|---|---|---|
| "Start 7-Day Full Access" | "Get Beta Access" | The 7-day-trial concept is retired (AGENTS.md); no such entitlement exists in checkout. |
| "Log in" | "Member Access" → `/beta/tradingview-access` | No auth system exists; dead login would be a fake control (§8). |
| "$29.90 /month", "Cancel Anytime" | "$29.90" one-time beta, footer item replaced with "No Signals. No Predictions." | No monthly billing exists (AGENTS.md "No monthly pricing"). |
| CORE / PRO tier names | STANDARD BETA / EXTENDED BETA | Live plan labels (`lib/payments/plans.ts`); "Pro" naming retired. |
| "No credit card required" (under paid CTAs) | "Hosted checkout by Lemon Squeezy · manual TradingView access after review" | Paid checkout requires a card; claim was false. |
| WATCH=green / CLEAR=amber chips | SKIP muted red / WATCH amber / CLEAR calm green | Brief §16 explicitly specifies this mapping; doctrine: CLEAR is the rare top state. |
| "higher probability" (legend) | "passed the strict threshold" | §17 bans probability claims. |
| Pricing feature bullets that don't exist (Export & save scans, Priority scan queue, Custom watchlist groups, 10/20 charts per scan) | Real Beta Access Pack / Extended items | §7: never advertise features that don't exist. |
| Report-card numbers 4/2/4 (sum ≠ list) | Computed from demo data (4 WATCH / 1 CLEAR / 5 SKIPPED) | Mockup internal inconsistency; UI computes totals from data so they always sum. |
| "New updates & enhancements weekly" | "Product calibration + updates during beta" | No weekly cadence commitment exists. |

Everything else — layout, geometry, density, color language, section order, icon
treatment, glow restraint — follows the mockup as closely as the medium allows.

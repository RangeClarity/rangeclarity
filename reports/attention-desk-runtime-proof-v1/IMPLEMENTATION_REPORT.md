# RangeClarity — ARCH-3 Attention Desk Runtime Proof v1

**Implementation report** · isolated Next.js product proof of the frozen
ARCH-3 "Review Bench" Attention Desk concept.

> **This route is NOT connected to live markets.** All chart evidence is bounded
> historical fixture data (two AAPL windows from a public MIT-licensed sample
> dataset). The attention verdicts (State / Missing Piece / Phase / Chase) are
> calibrated concept readings, not calculated by the web prototype. No live API,
> no TradingView synchronization, no real-time price movement.

---

## Repository lock

| Check | Value |
| --- | --- |
| Working directory | `C:\Users\USER\Claude\Projects\RangeClarity` |
| Git root | `C:/Users/USER/Claude/Projects/RangeClarity` |
| Branch | `landing-mobile-cta-polish` |
| HEAD | `7ca7815 web: add beta desk and polish clarity gate storytelling` |

No staging, commit, push, merge, or deploy was performed. The heavily dirty
worktree was left untouched; every founder-owned dirty path was treated as
read-only. No destructive git command was used.

## Sources read

1. `docs/product-concept/attention-desk/ATTENTION_DESK_ARCHITECTURE_FREEZE_v1.md`
2. `reports/attention-desk-arch3-freeze-v1/*` (summary, build report, component inventory, contracts)
3. `output/attention-desk-arch3-evidence-v2/**` — the founder-validated spike:
   `variant-a-real-evidence/index.html`, `shared/{tokens,components,evidence,reset}.css`,
   `shared/{app,chart,data}.js`, `shared/lightweight-charts.standalone.production.js`,
   `fixtures/aapl-*.json`
4. `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md` — Missing Piece / Phase / Chase vocabulary
5. Existing app conventions: `app/layout.tsx`, `tsconfig.json`, `eslint.config.mjs`,
   `tests/playwright.config.ts`, `app/designs/rangeclarity-clarity-gate-v1/page.tsx` (noindex pattern)

Source precedence honored: Pine/Product-Truth vocabulary → Architecture Freeze
layout → Evidence Vitality v2 chart behavior → existing site conventions.

## Files created

All work is **new, untracked files**. No existing tracked file was modified.

**Route**
- `app/product-lab/attention-desk-v1/page.tsx` — server component, noindex/nofollow metadata, scenario param

**Components** (`components/attention-desk-v1/`)
- `AttentionDesk.tsx` — client shell (state, focus management, scroll lock, Q shortcut, aria-live)
- `StateGate.tsx` — load-bearing verdict surface (forwardRef for focus return)
- `EvidenceChart.tsx` — Lightweight Charts controller (Variant A quiet crossfade)
- `Dossier.tsx` — Session Result + 5 frozen sections with disclosures
- `QueueDrawer.tsx` — drawer/bottom-sheet, focus trap, arrow-key nav, Escape
- `icons.tsx` — inline SVG glyphs
- `chartApi.ts` — minimal typed surface + client-only script loader for the standalone library
- `attentionDesk.module.css` — scoped port of the frozen visual system

**Data / logic** (`lib/attention-desk-v1/`)
- `types.ts` — typed data contract (`AttentionState`, `OhlcBar`, `ReviewChart`, `ReviewSession`, `SessionResult`)
- `session.ts` — 10-chart review session + computed Session Result + vocabulary constants
- `evidenceMetrics.ts` — EMA/ATR/range overlay math (ported from the validated spike) + accessible summary
- `fixtures/aapl-watch-2016q1.json`, `fixtures/aapl-zero-2015q3.json` — bounded historical OHLC (copied from spike)

**Vendored static asset** (`public/product-lab/attention-desk-v1/`)
- `lightweight-charts.standalone.production.js` — TradingView Lightweight Charts v5.2.0 standalone build
- `LIGHTWEIGHT_CHARTS_LICENSE.txt`, `LIGHTWEIGHT_CHARTS_NOTICE.txt` — Apache-2.0 attribution
- `fox-seal.svg` — geometric line-glyph seal

**Test / proof artifacts**
- `tests/e2e/attention-desk-proof.e2e.ts` — 16 targeted specs (new file only)
- `output/attention-desk-runtime-proof-v1/capture.mjs` + `screenshots/*.png`
- `reports/attention-desk-runtime-proof-v1/IMPLEMENTATION_REPORT.md` (this file)

## Files edited

**None.** No existing shared file was changed. `package.json`, `package-lock.json`,
`eslint.config.mjs`, `tsconfig.json`, `app/layout.tsx`, `app/globals.css`,
`sitemap`, `robots`, Pine, payments, API, beta, and admin code are all untouched.

## Dependency findings

- `lightweight-charts` is **not** an npm dependency and was **not** added — no
  package/lockfile change.
- The founder-validated spike delivered the library as a **standalone production
  build** (`window.LightweightCharts`, v5.2.0, Apache-2.0). That exact file is
  vendored under `public/` and loaded at runtime via a client-only injected
  `<script>` (Next.js serves static assets only from `public/`). This reproduces
  the validated delivery mechanism with zero bundler coupling and no package
  files touched.
- Playwright (`@playwright/test` 1.61.1) and the Chromium browser were already
  installed; the proof spec ran through the installed CLI without any package
  change.

### One deviation from the "preferred write scope", flagged

The spec preferred new files under `app/product-lab/**`, `components/**`,
`lib/**`, `reports/**`, `output/**`. Serving the standalone chart library and the
seal required files under `public/product-lab/attention-desk-v1/`, because
Next.js only serves static script/image assets from `public/`. These are new,
namespaced, isolated files — no existing asset was altered. Additionally, the
vendored copy of the minified library has a leading `/* eslint-disable */`
prepended so a third-party minified asset is never linted; this keeps the shared
`eslint.config.mjs` untouched.

## Architecture fidelity

Frozen **desktop** composition preserved in order and ownership: Product bar →
Selected-object band → two-column workspace → Evidence column (horizontal State
Gate fused to a dominant chart) → Reasoning Dossier (Session Result · Why not
higher? · Thesis vs Evidence · Calibration · Boundary) → Previous/Next → Queue
drawer overlay. The chart is the largest surface; the Queue overlays without
resizing or displacing it (verified by test + screenshot).

Frozen **mobile** composition preserved: product identity + classification →
Review Set access → selected identity + position → State Gate → chart → dossier →
Previous/Next → Queue bottom sheet. State and Missing Piece are visible with the
chart; the chart begins ≈36% down the viewport and holds ≈38% of its height
(verified). Queue is closed by default; no persistent control overlaps the chart.

Semantic firewall respected — four distinct objects never mixed: (1) Chart State
(one of SKIP/WATCH/CLEAR, dominant), (2) selected-chart reasoning (Missing Piece,
Phase, Chase, Instruction: None), (3) Session Result (indigo, counted grammar,
unchanged across selection), (4) Queue distribution (recognition-scale rows).

## Data contract

Typed contract in `lib/attention-desk-v1/types.ts`, matching the spec shape
(`ReviewChart` carries `ohlc`, `state`, `missingPiece`, `phase`, `chase`,
`instruction: "None"`, reasoning fields; `ReviewSession` holds the charts).
Exactly **10 charts**. Distribution: **8 SKIP · 2 WATCH · 0 CLEAR**. CLEAR is
rare by design — this session earns none. The Session Result headline
(`0 of 10 charts earned CLEAR`), tally, and most-repeated constraint are all
**computed from the fixture array** — nothing is hardcoded. `?scenario=zero`
lands the initial selection on a SKIP (empty-attention) chart; the standard
scenario lands on the WATCH chart. Both are genuine zero-CLEAR sessions.

Vocabulary is restricted to the implemented model in `PRODUCT_TRUTH_AUDIT_v1.md`:
Missing Piece values (`Needs cleaner regime`, `Breakout not confirmed`,
`Needs slope-confirmed structure`, `Too extended from structure`,
`Structure conflict unresolved`, `Momentum not aligned`), Phase values, and Chase
(Low/Medium/High). No invented score bands, no `Participation unresolved`, no new
Phase/State, no predictive language.

## Fixture provenance

Two bounded historical AAPL 1D windows, copied verbatim from the validated spike:
- `aapl-watch-2016q1.json` — 2015-12-01 → 2016-04-14 (93 bars)
- `aapl-zero-2015q3.json` — 2015-05-18 → 2015-09-25 (92 bars)

Source: Plotly Sample Datasets (`finance-charts-apple.csv`, MIT), sha256 recorded
in each fixture's `source` block. Chart labels (Meridian 08, Northfield 03, …) are
explicitly illustrative / controlled fixtures, surfaced with "REAL HISTORICAL
OHLC FIXTURE", "historical fixture, no live connection", and the confirmed-bar
vintage. No later bars are presented as outcome proof.

## Chart implementation

Ported from the validated `shared/chart.js`: candlestick evidence (warm/cool
grey — **no green/red trading semantics**), calm grid, EMA20 (bronze) / EMA50
(indigo) structural means, PRIOR RANGE HIGH (bronze dashed) and ACTIVE RANGE LOW
(indigo dotted) price lines, and a readout overlay labeled "CALIBRATED CONCEPT
READING / NOT CALCULATED BY WEB PROTOTYPE". No entry markers, targets, alerts,
animated ticker, simulated live movement, or random generation. `ResizeObserver`
keeps the chart correct on desktop and mobile. Evidence appears immediately
(Variant A); on selection change only a quiet ~200ms opacity crossfade is used
(no 800ms guided reveal), and it is skipped under `prefers-reduced-motion`. A
visually-hidden text equivalent summarizes each fixture for non-visual users.

## Desktop behavior

State Gate communicates State, why-not-higher (Missing Piece), identity, Phase,
Chase, and Instruction: None at a glance, with the State word dominant and Missing
Piece second. Previous/Next walk the fixed set (disabled at ends) and move all
selected-chart fields together while the Session Result stays fixed. The Queue is
a right drawer, closed by default, overlays without moving the chart, traps focus,
supports Arrow/Home/End row navigation, closes on Escape (focus returns to the
trigger), and on row selection closes and returns focus to the State Gate.

## Mobile behavior

Single-column stack with the chart dominant and State + Missing Piece visible with
it. The Queue becomes a bottom sheet (closed by default, no permanent panel, no
chart obstruction after closing). No horizontal overflow at any tested width.
Touch targets are ≥44×44 (steppers, ledger, disclosures).

## Accessibility behavior

Semantic regions; State Gate is a labelled `region` with a full aria-label;
aria-live polite announcement after each selection; disclosure buttons expose
`aria-expanded`/`aria-controls`; Queue is a focus-trapped `dialog` with a
`listbox`/`option` model and keyboard navigation; visible focus rings; background
made `inert` while the Queue is open; reduced-motion honored; chart carries an
aria-label plus a hidden text summary; no text below 10px.

## Validation results

| Gate | Result |
| --- | --- |
| `npm run typecheck` | **PASS** (clean) |
| `npm run lint` (scoped to new files) | **PASS** — `eslint app/product-lab components/attention-desk-v1 lib/attention-desk-v1` exits 0 |
| `npm run lint` (whole repo) | Pre-existing failures only, from untracked `output/**` prototype JS (`attention-desk-arch3-evidence-v2/shared/lightweight-charts.standalone.production.js`, `attention-desk-concepts-v1/.../app.js`, `attention-desk-shootout-v2/shared/core.js`) — **none are my files** |
| `npm run build` | **PASS** — compiles clean, no warnings; `/product-lab/attention-desk-v1` builds (14.1 kB, server-rendered, absent from sitemap) |
| Proof E2E (`attention-desk-proof.e2e.ts`) | **PASS** — 16 specs × 2 projects (desktop 1440×900 + mobile iPhone 12) = **32 passed** |

E2E coverage: route renders · classification visible · exactly one display-scale
State · State + Missing Piece in first viewport · chart larger than State Gate ·
mobile chart high & dominant · Session Result unchanged on selection · Prev/Next
moves all fields · Queue open/close · Escape closes + focus to trigger · Queue
selection transaction + focus to Gate · mobile bottom sheet · no horizontal
overflow at 1440/1180/900/430/390/360 · touch targets 44px · reduced-motion ·
real canvas / no error state · zero-CLEAR scenario · noindex metadata · doctrine
copy scan (no forbidden pricing/claim leakage; rejection language allowed).

## Screenshots

`output/attention-desk-runtime-proof-v1/screenshots/`
- `desktop-default-1440x1024.png`
- `desktop-queue-open-1440x1024.png`
- `desktop-zero-clear-1440x1024.png`
- `mobile-430-default.png`
- `mobile-430-queue-open.png`
- `mobile-390-zero-clear.png`

## Known limitations

- The overlay math (EMA/ATR/range/location) is computed in-browser for
  illustration only; it does not compute the RC Score or the attention State. The
  readout label makes this explicit.
- Both the standard and zero scenarios draw from the same two bounded fixture
  windows reused across 10 illustrative charts (matching the validated spike);
  they are not 10 distinct symbols.
- No persistence, accounts, or navigation beyond the fixed review set — by design.
- Chart pan/zoom is inherently visual; the hidden text summary is the non-visual
  equivalent.

## Not connected to live markets

This proof is **not connected to any live market, exchange, broker, or
TradingView data feed**. It renders bounded historical fixture data only. It
makes no live-market claim, no real-time claim, and no TradingView synchronization
claim. It is not linked from public navigation, sitemap, pricing, the beta funnel,
or the homepage, and carries `robots: noindex, nofollow`.

## Remaining blockers before production integration

- Real evidence source: wire a bounded, licensed OHLC provider (or the actual
  TradingView-side pipeline) — the current data is fixture-only.
- Verdict source of truth: State / Missing Piece / Phase / Chase must come from
  the real RC engine, not calibrated fixtures.
- Product placement decision (this route is deliberately isolated and unlinked).
- Founder review of copy, motion, and the Queue/Dossier interaction model.

---

ARCHITECTURE_PRESERVED: YES
VARIANT_A_BEHAVIOR: PASS
ISOLATED_NEXTJS_PROOF: PASS
MOBILE_PRODUCT_MOMENT: PASS
ACCESSIBILITY: PASS
READY_FOR_FOUNDER_REVIEW: YES
READY_FOR_PRODUCTION: NO

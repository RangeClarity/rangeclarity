# Build Report

## Scope

Built exactly two interactive treatments inside the frozen ARCH-3 Review Bench:

- `variant-a-real-evidence`: calm, immediate evidence.
- `variant-b-guided-reveal`: restrained evidence-to-reason sequence.

No production route, package file, Pine file, API, payment surface, test file, or existing concept was edited.

## Shared implementation

- TradingView Lightweight Charts v5.2.0 standalone production build.
- Real historical AAPL 1D OHLC fixtures with source, hash and capture timestamp.
- Interactive candlesticks, time/price scales, crosshair, zoom and scroll.
- EMA20/EMA50 context, prior 30-bar range boundaries, location, ATR extension, slope and confirmed date.
- Visible TradingView attribution and bundled license/NOTICE.
- Explicit calibrated-reading disclosure; no Pine-parity claim.
- Frozen Queue, dossier and Session Result semantics.

## Variant comparison

| Property | Variant A | Variant B |
|---|---|---|
| Initial chart | Complete immediately | Candles first |
| Evidence | Immediate | About 190ms |
| State | Immediate | About 430ms |
| Missing Piece | Immediate | About 650ms |
| Complete | Immediate | About 800ms |
| Reduced motion | Immediate | Immediate |
| Best quality | Quiet institutional utility | Stronger explanatory product moment |
| Primary risk | Story can feel static | Motion may feel authored if overused |

## Automated QA

The capture harness renders ten required screenshots and writes `qa-measurements.json`. Final checks cover:

- required desktop/mobile scenarios;
- real nonblank chart canvases;
- no horizontal overflow;
- first-viewport identity, State, story, Missing Piece and evidence;
- mobile geometry thresholds;
- 44px touch targets and 10px minimum visible text;
- disclosure and attribution visibility;
- absence of positive action language;
- Queue overlay stability;
- stable selected-chart transaction;
- keyboard open/close;
- reduced-motion resolution;
- console and page errors.

Final automated verdict: PASS with zero failures.

Variant B observed sequence ranges: evidence 193-204ms, State 432-437ms, reason 654-661ms, complete 803-809ms. Desktop and mobile remain inside the same approximately 800ms envelope. Reduced-motion resolves all stages in under 4ms.

## Screenshot set

Ten captures are present under `output/attention-desk-arch3-evidence-v2/screenshots/`, covering both variants, WATCH, zero-CLEAR, both required mobile widths, and Queue-open states for Variant B.

## Boundaries

- The web prototype does not calculate RC Score or run the Pine engine.
- State, Missing Piece, Phase and Chase are calibrated concept readings.
- The fixtures are historical, bounded and not live.
- No runtime implementation is authorized by this package.

## Status

ARCHITECTURE_PRESERVED: YES

REAL_DATA_EVIDENCE: PASS

MOBILE_PRODUCT_MOMENT: PASS

VISUAL_STORY: PASS

READY_FOR_FOUNDER_SELECTION: YES

READY_FOR_RUNTIME_IMPLEMENTATION: NO

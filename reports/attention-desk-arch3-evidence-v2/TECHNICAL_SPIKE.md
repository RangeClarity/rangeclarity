# Technical Spike

## Decision

Use TradingView Lightweight Charts v5 for this concept pass. It provides a credible interactive chart without changing package files, using an authorized vendored standalone production build. It does not execute RangeClarity Pine logic.

## Options compared

| Option | Evidence quality | Product control | Integration weight | Pine execution | Fit for this sprint |
|---|---|---|---|---|---|
| TradingView Advanced Chart widget | High chart familiarity, hosted symbol data | Low; iframe/widget boundaries limit product choreography | Low | No custom Pine execution in the host prototype | Rejected as primary implementation |
| Lightweight Charts v5 + OHLC fixtures | High for bounded historical evidence; real scales, crosshair, zoom and scroll | High; State Gate and dossier remain first-party UI | Moderate | No | Selected |
| Advanced Charts library + custom JavaScript indicator | Highest charting breadth and custom-indicator surface | High, but licensed library access and a larger integration are required | High | Pine is not directly executable; logic must be reimplemented in JavaScript | Future evaluation only |
| Validated TypeScript/server RC-1 engine | Potentially authoritative RangeClarity parity | Highest | Highest; requires specification, parity fixtures, validation and operational ownership | Pine behavior must be ported and validated | Required path for a future live web product, not this concept |

## Availability finding

Lightweight Charts was not present in the repository dependency tree. No package file was changed. The standalone production build for v5.2.0 was vendored only inside the authorized output directory with its Apache-2.0 license and NOTICE.

The chart keeps TradingView attribution enabled and adds a visible `Charts by TradingView` link below each chart.

## Data implementation

- Source: Plotly sample datasets, `finance-charts-apple.csv`.
- Upstream repository: https://github.com/plotly/datasets
- Source URL: https://raw.githubusercontent.com/plotly/datasets/master/finance-charts-apple.csv
- Bundled source-file SHA-256: `24c7604edfd5afe862ddb9f9535e2fd7351f43711bfc442bca52055e15e37bcd`.
- Capture timestamp: `2026-07-15T19:46:28+03:00`.
- Fixture 1: AAPL 1D, 2015-12-01 through 2016-04-14, 93 bars.
- Fixture 2: AAPL 1D, 2015-05-18 through 2015-09-25, 92 bars.

The windows are historical and bounded. The interface does not claim live pricing and does not reveal later movement as outcome proof.

## Defensible web calculations

The prototype calculates only visible chart evidence from each fixture:

- prior 30-bar high and low;
- current location inside that range;
- 14-bar ATR extension from EMA20;
- EMA20 and EMA50 lines;
- five-bar EMA20 slope direction;
- last confirmed fixture bar.

These values support visual inspection. They are not an RC Score or Pine-derived State.

## Pine boundary

Pine Script is not directly executable inside Lightweight Charts, the TradingView widget, or the host page. This concept does not claim Pine parity. State, Missing Piece, Phase and Chase are labeled `calibrated concept reading - not calculated by the web prototype.`

A future live RangeClarity web engine requires a validated TypeScript/server implementation or another defensible calculation pipeline, with Pine parity fixtures and acceptance thresholds established before launch.

## Primary references

- Lightweight Charts documentation: https://tradingview.github.io/lightweight-charts/docs
- Lightweight Charts repository and license: https://github.com/tradingview/lightweight-charts
- TradingView widgets: https://www.tradingview.com/widget-docs/widgets/charts/advanced-chart/
- Advanced Charts documentation: https://www.tradingview.com/charting-library-docs/latest/

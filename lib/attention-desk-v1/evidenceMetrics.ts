// Structural evidence overlays for the Attention Desk proof chart.
//
// Ported verbatim (behaviour-for-behaviour) from the founder-validated
// ARCH-3 Evidence Vitality v2 spike (output/attention-desk-arch3-evidence-v2/
// shared/chart.js). These are illustrative structural overlays for a bounded
// historical fixture — NOT the RangeClarity scoring engine, and NOT a live
// calculation. The attention State / Missing Piece verdicts are calibrated
// concept readings, not derived from these numbers.

import type { OhlcBar } from "./types";

export type EmaPoint = { time: string; value: number };

export type EvidenceMetrics = {
  last: OhlcBar;
  rangeHigh: number;
  rangeLow: number;
  location: number;
  extension: number;
  slope: "RISING" | "FALLING" | "FLAT";
  ema20: EmaPoint[];
  ema50: EmaPoint[];
};

export function ema(bars: OhlcBar[], length: number): EmaPoint[] {
  const alpha = 2 / (length + 1);
  let value = bars[0]?.close ?? 0;
  return bars.map((bar, index) => {
    value = index === 0 ? bar.close : bar.close * alpha + value * (1 - alpha);
    return { time: bar.time, value: Number(value.toFixed(4)) };
  });
}

export function atr(bars: OhlcBar[], length = 14): number {
  const sample = bars.slice(-length);
  if (!sample.length) return 0;
  const values = sample.map((bar, index) => {
    const previous =
      bars[bars.length - sample.length + index - 1]?.close ?? bar.close;
    return Math.max(
      bar.high - bar.low,
      Math.abs(bar.high - previous),
      Math.abs(bar.low - previous),
    );
  });
  return values.reduce((sum, value) => sum + value, 0) / values.length;
}

export function evidenceMetrics(bars: OhlcBar[]): EvidenceMetrics {
  const last = bars[bars.length - 1];
  const prior = bars.slice(-31, -1);
  const rangeHigh = Math.max(...prior.map((bar) => bar.high));
  const rangeLow = Math.min(...prior.map((bar) => bar.low));
  const ema20 = ema(bars, 20);
  const currentMean = ema20[ema20.length - 1].value;
  const priorMean = ema20[ema20.length - 6]?.value ?? ema20[0].value;
  const atr14 = atr(bars, 14) || 1;
  const location = Math.max(
    0,
    Math.min(100, ((last.close - rangeLow) / (rangeHigh - rangeLow)) * 100),
  );
  const extension = (last.close - currentMean) / atr14;
  return {
    last,
    rangeHigh,
    rangeLow,
    location,
    extension,
    slope:
      currentMean > priorMean
        ? "RISING"
        : currentMean < priorMean
          ? "FALLING"
          : "FLAT",
    ema20,
    ema50: ema(bars, 50),
  };
}

/** Plain-language chart summary for non-visual users. */
export function evidenceText(
  label: string,
  timeframe: string,
  metrics: EvidenceMetrics,
): string {
  const { rangeHigh, rangeLow, location, extension, slope, last } = metrics;
  const extStr = `${extension >= 0 ? "+" : ""}${extension.toFixed(2)} ATR`;
  return (
    `Candlestick evidence for ${label} on the ${timeframe} timeframe, ` +
    `bounded historical fixture. Prior range ${rangeLow.toFixed(2)} to ` +
    `${rangeHigh.toFixed(2)}. Current location ${location.toFixed(0)} percent ` +
    `of that range. Extension ${extStr} from the 20-period mean, which is ` +
    `${slope.toLowerCase()}. Last confirmed bar ${last.time}. ` +
    `No live connection; no signals, targets, or predictions.`
  );
}

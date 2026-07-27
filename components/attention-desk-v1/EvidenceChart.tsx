"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./attentionDesk.module.css";
import type { ReviewChart } from "@/lib/attention-desk-v1/types";
import { evidenceMetrics, evidenceText } from "@/lib/attention-desk-v1/evidenceMetrics";
import type { EvidenceMetrics } from "@/lib/attention-desk-v1/evidenceMetrics";
import {
  loadLightweightCharts,
  type IChartApi,
  type IPriceLine,
  type ISeriesApi,
  type LightweightChartsApi,
} from "./chartApi";

// Palette ported verbatim from the validated ARCH-3 spike chart.js. No
// green/red trading semantics: candles are warm/cool greys, overlays are
// bronze (fast mean) and indigo (slow mean / active range).
const palette = {
  bg: "#07090b",
  text: "#aaa397",
  grid: "rgba(233,221,200,0.065)",
  line: "rgba(233,221,200,0.22)",
  indigo: "rgba(133,136,178,0.78)",
  bronze: "rgba(180,135,85,0.78)",
} as const;

type ReadoutState = {
  rangeLow: number;
  rangeHigh: number;
  location: number;
  extension: number;
  slope: string;
  lastTime: string;
};

function readoutOf(metrics: EvidenceMetrics): ReadoutState {
  return {
    rangeLow: metrics.rangeLow,
    rangeHigh: metrics.rangeHigh,
    location: metrics.location,
    extension: metrics.extension,
    slope: metrics.slope,
    lastTime: metrics.last.time,
  };
}

export default function EvidenceChart({ chart }: { chart: ReviewChart }) {
  const canvasRef = useRef<HTMLDivElement | null>(null);
  const chartRef = useRef<IChartApi | null>(null);
  const candlesRef = useRef<ISeriesApi | null>(null);
  const fastRef = useRef<ISeriesApi | null>(null);
  const slowRef = useRef<ISeriesApi | null>(null);
  const priceLinesRef = useRef<IPriceLine[]>([]);
  const swapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [errorMsg, setErrorMsg] = useState("");
  const [readout, setReadout] = useState<ReadoutState | null>(null);
  const [swapping, setSwapping] = useState(false);
  const [summary, setSummary] = useState("");

  const reducedMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function applyFixture(target: ReviewChart) {
    const candles = candlesRef.current;
    const fast = fastRef.current;
    const slow = slowRef.current;
    const api = chartRef.current;
    if (!candles || !fast || !slow || !api) return;

    const bars = target.ohlc.map(({ time, open, high, low, close }) => ({
      time,
      open,
      high,
      low,
      close,
    }));
    const metrics = evidenceMetrics(target.ohlc);

    candles.setData(bars);
    fast.setData(metrics.ema20);
    slow.setData(metrics.ema50);

    priceLinesRef.current.forEach((line) => candles.removePriceLine(line));
    priceLinesRef.current = [
      candles.createPriceLine({
        price: metrics.rangeHigh,
        title: "PRIOR RANGE HIGH",
        color: "rgba(180,135,85,0.72)",
        lineWidth: 1,
        lineStyle: (window.LightweightCharts as LightweightChartsApi).LineStyle.Dashed,
        axisLabelVisible: true,
      }),
      candles.createPriceLine({
        price: metrics.rangeLow,
        title: "ACTIVE RANGE LOW",
        color: "rgba(133,136,178,0.58)",
        lineWidth: 1,
        lineStyle: (window.LightweightCharts as LightweightChartsApi).LineStyle.Dotted,
        axisLabelVisible: true,
      }),
    ];

    api.timeScale().fitContent();
    setReadout(readoutOf(metrics));
    setSummary(evidenceText(target.label, target.timeframe, metrics));
  }

  // Mount: load library, build chart + series, observe resize, draw first.
  useEffect(() => {
    let disposed = false;
    let observer: ResizeObserver | null = null;
    const root = canvasRef.current;
    if (!root) return;

    loadLightweightCharts()
      .then((LWC) => {
        if (disposed || !canvasRef.current) return;
        const el = canvasRef.current;
        const api = LWC.createChart(el, {
          width: Math.max(el.clientWidth, 320),
          height: Math.max(el.clientHeight, 280),
          layout: {
            background: { type: LWC.ColorType.Solid, color: palette.bg },
            textColor: palette.text,
            fontFamily: '"IBM Plex Mono", "Cascadia Mono", Consolas, monospace',
            fontSize: 11,
            attributionLogo: true,
          },
          grid: {
            vertLines: { color: palette.grid },
            horzLines: { color: palette.grid },
          },
          rightPriceScale: {
            borderColor: palette.line,
            scaleMargins: { top: 0.12, bottom: 0.12 },
          },
          timeScale: {
            borderColor: palette.line,
            rightOffset: 3,
            barSpacing: 7,
            minBarSpacing: 3,
            timeVisible: false,
            secondsVisible: false,
          },
          crosshair: {
            mode: LWC.CrosshairMode.Normal,
            vertLine: { color: "rgba(233,221,200,0.32)", width: 1, style: LWC.LineStyle.Dashed, labelBackgroundColor: "#25282e" },
            horzLine: { color: "rgba(233,221,200,0.26)", width: 1, style: LWC.LineStyle.Dashed, labelBackgroundColor: "#25282e" },
          },
          handleScroll: { mouseWheel: true, pressedMouseMove: true, horzTouchDrag: true, vertTouchDrag: false },
          handleScale: { axisPressedMouseMove: true, mouseWheel: true, pinch: true },
        });

        chartRef.current = api;
        candlesRef.current = api.addSeries(LWC.CandlestickSeries, {
          upColor: "#c2c4c5",
          downColor: "#6f757c",
          borderUpColor: "#d7d8d8",
          borderDownColor: "#858b92",
          wickUpColor: "#b9bcbe",
          wickDownColor: "#747a81",
          priceLineVisible: false,
          lastValueVisible: true,
        });
        fastRef.current = api.addSeries(LWC.LineSeries, {
          color: palette.bronze,
          lineWidth: 1,
          priceLineVisible: false,
          lastValueVisible: false,
          crosshairMarkerVisible: false,
        });
        slowRef.current = api.addSeries(LWC.LineSeries, {
          color: palette.indigo,
          lineWidth: 1,
          priceLineVisible: false,
          lastValueVisible: false,
          crosshairMarkerVisible: false,
        });

        observer = new ResizeObserver(([entry]) => {
          const { width, height } = entry.contentRect;
          if (width > 0 && height > 0) {
            api.applyOptions({ width: Math.floor(width), height: Math.floor(height) });
          }
        });
        observer.observe(el);

        applyFixture(chart);
        setStatus("ready");
      })
      .catch((error: unknown) => {
        if (disposed) return;
        setStatus("error");
        setErrorMsg(error instanceof Error ? error.message : "Chart unavailable");
      });

    return () => {
      disposed = true;
      if (swapTimer.current) clearTimeout(swapTimer.current);
      observer?.disconnect();
      chartRef.current?.remove();
      chartRef.current = null;
      candlesRef.current = null;
      fastRef.current = null;
      slowRef.current = null;
      priceLinesRef.current = [];
    };
    // Mount-only; selection changes handled by the effect below.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Selection change: Variant A — evidence appears immediately, with a quiet
  // ~200ms opacity crossfade only (no guided reveal). Respects reduced motion.
  useEffect(() => {
    if (status !== "ready") return;
    if (swapTimer.current) clearTimeout(swapTimer.current);

    if (reducedMotion) {
      applyFixture(chart);
      return;
    }
    setSwapping(true);
    swapTimer.current = setTimeout(() => {
      applyFixture(chart);
      setSwapping(false);
    }, 150);
    return () => {
      if (swapTimer.current) clearTimeout(swapTimer.current);
    };
    // applyFixture is stable enough; re-run only when the selected chart changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chart.id, status]);

  return (
    <>
      <div
        ref={canvasRef}
        className={`${styles.chartCanvas} ${swapping ? styles.isSwapping : ""}`}
        data-testid="chart-canvas"
        data-chart-ready={status === "ready" ? "true" : "false"}
        aria-label={`Candlestick evidence for ${chart.label}, ${chart.timeframe} timeframe, bounded historical fixture`}
      >
        {status === "error" ? (
          <p className={styles.chartError}>Chart evidence unavailable: {errorMsg}</p>
        ) : null}
        {readout && status === "ready" ? (
          <div className={styles.evidenceReadout} aria-hidden="true">
            <span className={styles.readoutTruth}>
              CALIBRATED CONCEPT READING / NOT CALCULATED BY WEB PROTOTYPE
            </span>
            <span>
              RANGE <b>{readout.rangeLow.toFixed(2)} - {readout.rangeHigh.toFixed(2)}</b>
            </span>
            <span>
              LOCATION <b>{readout.location.toFixed(0)}%</b>
            </span>
            <span>
              EXTENSION <b>{readout.extension >= 0 ? "+" : ""}{readout.extension.toFixed(2)} ATR</b>
            </span>
            <span>
              EMA20 SLOPE <b>{readout.slope}</b>
            </span>
            <span>
              LAST CONFIRMED <b>{readout.lastTime}</b>
            </span>
          </div>
        ) : null}
      </div>
      <p className={styles.visuallyHidden}>{summary}</p>
    </>
  );
}

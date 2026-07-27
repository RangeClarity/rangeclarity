// Minimal typed surface for the vendored TradingView Lightweight Charts v5.2.0
// standalone build, plus a client-only loader. The library is served as a
// static asset (public/product-lab/attention-desk-v1/) and attaches itself to
// window.LightweightCharts — it is NOT an npm dependency, so no package files
// are touched. Licensed under Apache 2.0 (see the co-located LICENSE / NOTICE).

export type ChartTime = string;

export type CandleDatum = {
  time: ChartTime;
  open: number;
  high: number;
  low: number;
  close: number;
};

export type LineDatum = { time: ChartTime; value: number };

export interface IPriceLine {
  applyOptions(options: Record<string, unknown>): void;
}

export interface ISeriesApi {
  setData(data: CandleDatum[] | LineDatum[]): void;
  createPriceLine(options: Record<string, unknown>): IPriceLine;
  removePriceLine(line: IPriceLine): void;
}

export interface ITimeScaleApi {
  fitContent(): void;
}

export interface IChartApi {
  addSeries(definition: unknown, options: Record<string, unknown>): ISeriesApi;
  applyOptions(options: Record<string, unknown>): void;
  timeScale(): ITimeScaleApi;
  remove(): void;
}

export interface LightweightChartsApi {
  createChart(el: HTMLElement, options: Record<string, unknown>): IChartApi;
  CandlestickSeries: unknown;
  LineSeries: unknown;
  ColorType: { Solid: unknown };
  CrosshairMode: { Normal: unknown };
  LineStyle: { Dashed: unknown; Dotted: unknown; Solid: unknown };
  version(): string;
}

declare global {
  interface Window {
    LightweightCharts?: LightweightChartsApi;
  }
}

const ASSET_URL =
  "/product-lab/attention-desk-v1/lightweight-charts.standalone.production.js";

let loadPromise: Promise<LightweightChartsApi> | null = null;

/** Loads the standalone chart library once and resolves the global API. */
export function loadLightweightCharts(): Promise<LightweightChartsApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Lightweight Charts requires a browser"));
  }
  if (window.LightweightCharts) {
    return Promise.resolve(window.LightweightCharts);
  }
  if (loadPromise) return loadPromise;

  loadPromise = new Promise<LightweightChartsApi>((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      `script[data-rc-lwc]`,
    );
    const finish = () => {
      if (window.LightweightCharts) resolve(window.LightweightCharts);
      else reject(new Error("Lightweight Charts did not load"));
    };
    if (existing) {
      existing.addEventListener("load", finish, { once: true });
      existing.addEventListener(
        "error",
        () => reject(new Error("Lightweight Charts failed to load")),
        { once: true },
      );
      if (window.LightweightCharts) resolve(window.LightweightCharts);
      return;
    }
    const script = document.createElement("script");
    script.src = ASSET_URL;
    script.async = true;
    script.dataset.rcLwc = "true";
    script.addEventListener("load", finish, { once: true });
    script.addEventListener(
      "error",
      () => reject(new Error("Lightweight Charts failed to load")),
      { once: true },
    );
    document.head.appendChild(script);
  });

  return loadPromise;
}

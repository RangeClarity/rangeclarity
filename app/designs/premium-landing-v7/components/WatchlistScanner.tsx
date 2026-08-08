"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  SCANNER_ROWS,
  tallies,
  deserving,
  type Timeframe,
  type Verdict,
} from "../data/scanner";
import { HERO, DISCLAIMER } from "../data/copy";
import { rcTrack } from "@/lib/analytics";
import { StateBadge } from "./StateBadge";
import { Sparkline } from "./Sparkline";
import styles from "../premium.module.css";

const TONE: Record<Verdict, "clear" | "watch" | "skip"> = {
  CLEAR: "clear",
  WATCH: "watch",
  SKIP: "skip",
};

/**
 * Watchlist scanner — the hero product demonstration.
 * A single `progress` value (0..1) drives the whole reveal, so the timeline can
 * be advanced by a timer now (auto-run when in view) and bound to scroll in a
 * later phase without changing the render. Reduced-motion jumps to final state.
 */
export function WatchlistScanner({ id }: { id?: string }) {
  const [tf, setTf] = useState<Timeframe>("Daily");
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const startedRef = useRef(false);
  const rafRef = useRef(0);

  const run = useCallback((tfArg: Timeframe) => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setProgress(1);
      rcTrack("hero_scan_complete", { tf: tfArg });
      return;
    }
    rcTrack("hero_scan_start", { tf: tfArg });
    const dur = 2400;
    let start = 0;
    let lastBucket = -1;
    const step = (t: number) => {
      if (!start) start = t;
      const p = Math.min(1, (t - start) / dur);
      setProgress(p);
      const bucket = Math.round(p * SCANNER_ROWS.length);
      if (bucket !== lastBucket) {
        lastBucket = bucket;
        rcTrack("hero_scan_progress", { tf: tfArg, evaluated: String(bucket) });
      }
      if (p < 1) rafRef.current = requestAnimationFrame(step);
      else rcTrack("hero_scan_complete", { tf: tfArg });
    };
    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !startedRef.current) {
            startedRef.current = true;
            run(tf);
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(rafRef.current);
    };
  }, [run, tf]);

  function onTf(next: Timeframe) {
    if (next === tf) return;
    setTf(next);
    setSelected(null);
    setProgress(0);
    startedRef.current = true;
    rcTrack("timeframe_change", { tf: next });
    // let state settle, then re-run with the explicit next timeframe
    requestAnimationFrame(() => run(next));
  }

  const evaluated = Math.round(progress * SCANNER_ROWS.length);
  const done = progress >= 1;
  const t = tallies(tf);

  function selectRow(i: number, v: Verdict) {
    if (i >= evaluated) return;
    setSelected((cur) => (cur === i ? null : i));
    rcTrack("hero_row_select", { symbol: SCANNER_ROWS[i].symbol, verdict: v });
  }

  return (
    <div className={styles.scanner} id={id} ref={rootRef}>
      <div className={styles.scannerHead}>
        <span className={styles.scannerTitle}>Watchlist · 10 charts</span>
        <div
          className={styles.tfToggle}
          role="group"
          aria-label="Timeframe"
        >
          {(["Daily", "Weekly"] as const).map((f) => (
            <button
              key={f}
              type="button"
              className={`${styles.tfBtn} ${tf === f ? styles.tfBtnActive : ""}`}
              aria-pressed={tf === f}
              onClick={() => onTf(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.counts} aria-live="polite">
        <span>
          Evaluated <b>{evaluated}</b>
        </span>
        <span>
          Waiting <b>{SCANNER_ROWS.length - evaluated}</b>
        </span>
        {done ? (
          <>
            <span>
              CLEAR <b>{t.CLEAR}</b>
            </span>
            <span>
              WATCH <b>{t.WATCH}</b>
            </span>
            <span>
              SKIP <b>{t.SKIP}</b>
            </span>
          </>
        ) : null}
      </div>

      <div className={styles.rows}>
        {SCANNER_ROWS.map((r, i) => {
          const isEval = i < evaluated;
          const isScanning = i === evaluated && !done;
          const v = r.verdict[tf];
          const rowCls = [
            styles.row,
            isScanning ? styles.rowScanning : "",
            isEval && v === "SKIP" ? styles.rowSkip : "",
            isEval && v === "WATCH" ? styles.rowWatch : "",
            isEval && v === "CLEAR" ? styles.rowClear : "",
            selected === i ? styles.rowSel : "",
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <button
              key={r.symbol}
              type="button"
              className={rowCls}
              onClick={() => selectRow(i, v)}
              aria-expanded={selected === i}
              aria-label={
                isEval
                  ? `${r.symbol} ${r.name} — ${v}`
                  : `${r.symbol} ${r.name} — awaiting evaluation`
              }
            >
              <span className={styles.rowSym}>{r.symbol}</span>
              <span className={styles.rowName}>{r.name}</span>
              <Sparkline
                points={r.spark[tf]}
                tone={isEval ? TONE[v] : "neutral"}
              />
              {isEval ? (
                <StateBadge verdict={v} />
              ) : (
                <span className={styles.rowNeutralBadge}>— — —</span>
              )}
            </button>
          );
        })}
      </div>

      <p className={styles.resultLine} aria-live="polite">
        {done
          ? `${SCANNER_ROWS.length} charts → ${deserving(tf)} deserve a closer look.`
          : "Scanning your watchlist…"}
      </p>

      {selected !== null && selected < evaluated ? (
        <div className={styles.expand}>
          <StateBadge verdict={SCANNER_ROWS[selected].verdict[tf]} />
          <div className={styles.expandGrid}>
            <div className={styles.expandItem}>
              <b>Current State</b>
              <span>{SCANNER_ROWS[selected].currentState}</span>
            </div>
            <div className={styles.expandItem}>
              <b>Weakest Lens</b>
              <span>{SCANNER_ROWS[selected].weakestLens}</span>
            </div>
            <div className={styles.expandItem}>
              <b>What Changed</b>
              <span>{SCANNER_ROWS[selected].whatChanged}</span>
            </div>
            <div className={styles.expandItem}>
              <b>Next Condition</b>
              <span>{SCANNER_ROWS[selected].nextCondition}</span>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

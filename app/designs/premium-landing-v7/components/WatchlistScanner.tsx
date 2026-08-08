"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  SCANNER_ROWS,
  tallies,
  deserving,
  type Timeframe,
  type Verdict,
} from "../data/scanner";
import { rcTrack } from "@/lib/analytics";
import { StateBadge } from "./StateBadge";
import { Sparkline } from "./Sparkline";
import styles from "../premium.module.css";

const TONE: Record<Verdict, "clear" | "watch" | "skip"> = {
  CLEAR: "clear",
  WATCH: "watch",
  SKIP: "skip",
};

function clamp01(n: number) {
  return n < 0 ? 0 : n > 1 ? 1 : n;
}

/**
 * Watchlist scanner — the hero product demonstration (§8 + §9).
 *
 * Motion is SCROLL-LINKED: a single `progress` (0..1) derived from how far the
 * page has scrolled through a short, fixed "scan range" drives the whole reveal.
 * - State 1 (top): all neutral, waiting 10.
 * - Scanning: the line advances as you scroll; rows get a state only after it passes.
 * - Filtered / Explain: complete near the end of the range; a row can be expanded.
 * Reverse scrolling naturally reverses the scan. Native scroll only — no hijack,
 * no sticky trap. rAF-throttled, passive listener, transforms/opacity only (60fps).
 * prefers-reduced-motion → jump straight to the final state.
 */
export function WatchlistScanner({ id }: { id?: string }) {
  const [tf, setTf] = useState<Timeframe>("Daily");
  const [progress, setProgress] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const tickingRef = useRef(false);
  const firedStart = useRef(false);
  const firedComplete = useRef(false);
  const scrollPRef = useRef(0);
  const nudgeRef = useRef(0); // brief auto-reveal on first view; scroll overrides it

  const apply = useCallback(() => {
    const p = Math.max(scrollPRef.current, nudgeRef.current);
    setProgress(p);
    if (p > 0.02 && !firedStart.current) {
      firedStart.current = true;
      rcTrack("hero_scan_start", { tf });
    }
    if (p >= 1 && !firedComplete.current) {
      firedComplete.current = true;
      rcTrack("hero_scan_complete", { tf });
    }
  }, [tf]);

  const compute = useCallback(() => {
    tickingRef.current = false;
    if (typeof window === "undefined") return;
    const reduce = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) {
      scrollPRef.current = 1;
      nudgeRef.current = 1;
      apply();
      return;
    }
    // scan range: the first ~0.7 viewport of scrolling completes the scan.
    const range = Math.min(window.innerHeight * 0.7, 560);
    scrollPRef.current = clamp01(window.scrollY / range);
    apply();
  }, [apply]);

  useEffect(() => {
    const onScroll = () => {
      if (!tickingRef.current) {
        tickingRef.current = true;
        requestAnimationFrame(compute);
      }
    };
    compute(); // initial state (handles reduced-motion + reload mid-page)
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    // one-time nudge when the scanner first enters view (skipped for reduced-motion)
    const el = rootRef.current;
    let raf = 0;
    let io: IntersectionObserver | null = null;
    if (el) {
      io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (!e.isIntersecting) continue;
            io?.disconnect();
            const reduce = window.matchMedia?.(
              "(prefers-reduced-motion: reduce)",
            ).matches;
            if (reduce) return;
            const dur = 1150;
            const target = 0.28;
            let start = 0;
            const step = (ts: number) => {
              if (!start) start = ts;
              const k = clamp01((ts - start) / dur);
              // easeOutCubic
              nudgeRef.current = target * (1 - Math.pow(1 - k, 3));
              apply();
              if (k < 1) raf = requestAnimationFrame(step);
            };
            raf = requestAnimationFrame(step);
          }
        },
        { threshold: 0.4 },
      );
      io.observe(el);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [compute, apply]);

  const evaluated = Math.round(progress * SCANNER_ROWS.length);
  const done = progress >= 0.999;
  const t = tallies(tf);

  function onTf(next: Timeframe) {
    if (next === tf) return;
    setTf(next);
    setSelected(null);
    rcTrack("timeframe_change", { tf: next });
  }

  function selectRow(i: number, v: Verdict) {
    if (i >= evaluated) return;
    setSelected((cur) => (cur === i ? null : i));
    rcTrack("hero_row_select", { symbol: SCANNER_ROWS[i].symbol, verdict: v });
  }

  return (
    <div className={styles.scanner} id={id} ref={rootRef}>
      <div className={styles.scannerHead}>
        <span className={styles.scannerTitle}>Watchlist · 10 charts</span>
        <div className={styles.tfToggle} role="group" aria-label="Timeframe">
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
                  ? `${r.symbol} ${r.name} — ${v}. Show reason.`
                  : `${r.symbol} ${r.name} — awaiting evaluation`
              }
            >
              <span className={styles.rowSym}>{r.symbol}</span>
              <span className={styles.rowName}>{r.name}</span>
              <Sparkline points={r.spark[tf]} tone={isEval ? TONE[v] : "neutral"} />
              {isEval ? (
                <StateBadge verdict={v} />
              ) : (
                <span className={styles.rowNeutralBadge} aria-hidden="true">
                  — — —
                </span>
              )}
            </button>
          );
        })}
      </div>

      {!done ? (
        <p className={styles.scanHint} aria-hidden="true">
          Scroll to filter
        </p>
      ) : null}

      <p className={styles.resultLine} aria-live="polite">
        {done
          ? `${SCANNER_ROWS.length} charts → ${deserving(tf)} deserve a closer look.`
          : `Scanning… ${evaluated} of ${SCANNER_ROWS.length} evaluated.`}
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

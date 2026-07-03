"use client";

import { useState } from "react";
import styles from "../clarityGate.module.css";
import FoxSeal from "./FoxSeal";

/**
 * The Clarity Gate — the page's theatrical object.
 *
 * Ten grayscale chart fragments queue on one side of a vertical gate.
 * The gate's amber slit beats metronomically (10 beats, one per chart);
 * on each beat the corresponding fragment flashes and dims to
 * "processed", and its verdict lands on the other side. Seven are
 * rejected as SKIP, two earn WATCH, and last of all a single rare
 * CLEAR resolves with one controlled amber stamp. The run plays once,
 * then the gate idles with a slow fox-eye breath.
 *
 * All motion is CSS keyframes (opacity/transform/border only). Base
 * styles are the settled end state, so prefers-reduced-motion users
 * (animations disabled) see the completed scan immediately. Replay
 * remounts the stage to restart the CSS timeline.
 */

type Verdict = "SKIP" | "WATCH" | "CLEAR";

const SLOT = 0.5; // seconds per chart — the metronome interval
const START = 0.6;

const FRAGMENTS: {
  symbol: string;
  tf: string;
  verdict: Verdict;
  reason: string;
  points: string;
}[] = [
  { symbol: "ETHUSD", tf: "1H", verdict: "SKIP", reason: "thin volume", points: "0,16 8,12 16,18 24,9 32,15 40,11 48,17 64,13" },
  { symbol: "SOLUSD", tf: "4H", verdict: "WATCH", reason: "range reclaim", points: "0,18 10,14 18,16 26,8 36,12 46,6 56,10 64,7" },
  { symbol: "AAPL", tf: "1D", verdict: "SKIP", reason: "mid-range", points: "0,12 10,14 20,11 30,15 40,12 50,14 64,12" },
  { symbol: "EURUSD", tf: "15M", verdict: "SKIP", reason: "no structure", points: "0,14 8,10 14,17 22,9 30,16 38,8 46,15 54,10 64,14" },
  { symbol: "BTCUSD", tf: "4H", verdict: "WATCH", reason: "volume returning", points: "0,19 10,15 20,17 28,10 38,13 48,7 58,11 64,8" },
  { symbol: "NVDA", tf: "1D", verdict: "SKIP", reason: "extended", points: "0,20 12,16 22,12 32,9 42,6 52,4 64,3" },
  { symbol: "XAUUSD", tf: "1H", verdict: "SKIP", reason: "chop", points: "0,13 8,16 16,11 24,17 32,12 40,16 48,11 56,15 64,12" },
  { symbol: "GBPJPY", tf: "4H", verdict: "SKIP", reason: "late chase", points: "0,21 12,18 24,13 34,8 44,5 54,7 64,6" },
  { symbol: "TSLA", tf: "1D", verdict: "SKIP", reason: "no level", points: "0,15 10,12 18,16 28,10 38,14 48,9 58,13 64,10" },
  { symbol: "SPX500", tf: "1D", verdict: "CLEAR", reason: "clean structure", points: "0,18 10,16 20,13 30,14 40,10 50,11 64,7" },
];

function verdictClass(v: Verdict) {
  if (v === "CLEAR") return `${styles.verdictRow} ${styles.verdictClear}`;
  if (v === "WATCH") return `${styles.verdictRow} ${styles.verdictWatch}`;
  return styles.verdictRow;
}

function chipClass(v: Verdict) {
  if (v === "CLEAR") return `${styles.chip} ${styles.chipClear}`;
  if (v === "WATCH") return `${styles.chip} ${styles.chipWatch}`;
  return styles.chip;
}

export default function GateStage() {
  const [run, setRun] = useState(0);

  return (
    <div className={styles.stageWrap}>
      <div
        className={styles.stage}
        key={run}
        role="img"
        aria-label="Clarity Gate scan: ten charts enter, seven are rejected as SKIP, two earn WATCH, one rare CLEAR."
      >
        {/* queue side */}
        <div className={styles.queueCol}>
          <span className={styles.railLabel}>queue · 10 charts</span>
          {FRAGMENTS.map((f, i) => (
            <div
              className={styles.fragment}
              style={{ "--d": `${(START + i * SLOT).toFixed(2)}s` } as React.CSSProperties}
              key={f.symbol}
            >
              <svg className={styles.fragChart} viewBox="0 0 64 24" aria-hidden="true">
                <line x1="0" y1="19" x2="64" y2="19" className={styles.fragLevel} />
                <polyline points={f.points} className={styles.fragLine} />
              </svg>
              <span className={styles.fragSym}>
                {f.symbol}
                <em>{f.tf}</em>
              </span>
            </div>
          ))}
        </div>

        {/* the gate */}
        <div className={styles.gateCol} aria-hidden="true">
          <div className={styles.gate}>
            <span className={styles.gateSlit} />
            <FoxSeal className={styles.gateFox} size={40} />
          </div>
          <span className={styles.gateLabel}>clarity gate</span>
        </div>

        {/* verdict side */}
        <div className={styles.verdictCol}>
          <span className={styles.railLabel}>verdicts</span>
          {FRAGMENTS.map((f, i) => (
            <div
              className={verdictClass(f.verdict)}
              style={{ "--d": `${(START + 0.28 + i * SLOT).toFixed(2)}s` } as React.CSSProperties}
              key={f.symbol}
            >
              <span className={chipClass(f.verdict)}>{f.verdict}</span>
              <span className={styles.verdictSym}>{f.symbol}</span>
              <span className={styles.verdictReason}>{f.reason}</span>
            </div>
          ))}
          <div
            className={styles.tally}
            style={{ "--d": `${(START + 0.7 + FRAGMENTS.length * SLOT).toFixed(2)}s` } as React.CSSProperties}
          >
            7 SKIP · 2 WATCH · 1 CLEAR
          </div>
        </div>
      </div>

      <button type="button" className={styles.replay} onClick={() => setRun((r) => r + 1)}>
        <span aria-hidden="true">↻</span> replay scan
      </button>
    </div>
  );
}

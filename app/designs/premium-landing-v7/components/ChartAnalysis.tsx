"use client";

import { useState } from "react";
import { SectionHeading } from "./SectionHeading";
import { StateBadge } from "./StateBadge";
import { rcTrack } from "@/lib/analytics";
import { DISCLAIMER } from "../data/copy";
import type { Timeframe, Verdict } from "../data/scanner";
import styles from "../premium.module.css";

const SPEC: Record<
  Timeframe,
  {
    verdict: Verdict;
    points: number[];
    state: string;
    weakestLens: string;
    whatChanged: string;
    nextCondition: string;
  }
> = {
  Daily: {
    verdict: "WATCH",
    points: [0.42, 0.44, 0.4, 0.46, 0.45, 0.5, 0.48, 0.54, 0.52, 0.58, 0.56, 0.6, 0.59, 0.63, 0.62, 0.66],
    state: "Holding structure after a reclaim; one condition short of clean.",
    weakestLens: "Momentum",
    whatChanged: "Location improved as price reclaimed the zone this session.",
    nextCondition: "A decisive momentum push would move this from WATCH toward CLEAR.",
  },
  Weekly: {
    verdict: "CLEAR",
    points: [0.3, 0.34, 0.33, 0.4, 0.44, 0.48, 0.52, 0.56, 0.6, 0.64, 0.66, 0.7, 0.72, 0.75, 0.78, 0.82],
    state: "Structure is aligned and holding above a reclaimed zone.",
    weakestLens: "Extension",
    whatChanged: "The weekly base resolved higher, aligning structure and location.",
    nextCondition: "Extension is stretched — a pause would resolve the only soft lens.",
  },
};

function linePath(points: number[], w: number, h: number, pad = 6) {
  const n = points.length;
  return points
    .map((v, i) => {
      const x = pad + (i / (n - 1)) * (w - 2 * pad);
      const y = pad + (1 - v) * (h - 2 * pad);
      return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

/** Section 4 — One chart, one reason (interactive Daily/Weekly). */
export function ChartAnalysis() {
  const [tf, setTf] = useState<Timeframe>("Daily");
  const d = SPEC[tf];
  const color =
    d.verdict === "CLEAR"
      ? "var(--clear)"
      : d.verdict === "WATCH"
        ? "var(--watch)"
        : "var(--skip)";

  function onTf(next: Timeframe) {
    if (next === tf) return;
    setTf(next);
    rcTrack("full_analysis_interaction", { tf: next, verdict: SPEC[next].verdict });
  }

  return (
    <section id="one-chart" className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="One chart"
          title="One chart, one reason"
          lead="The same chart can read differently across timeframes. The state always comes with the reason attached."
        />
        <div className={styles.analysisGrid}>
          <div className={styles.analysisChart}>
            <div className={styles.scannerHead}>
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
              <StateBadge verdict={d.verdict} />
            </div>
            <svg viewBox="0 0 560 240" role="img" aria-label={`Illustrative ${tf} chart — ${d.verdict}`}>
              {[48, 96, 144, 192].map((y) => (
                <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="var(--line)" strokeWidth="1" />
              ))}
              <path d={linePath(d.points, 560, 240)} fill="none" stroke={color} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className={styles.caption}>{DISCLAIMER.illustrative}</p>
          </div>

          <div className={styles.analysisMeta}>
            <div className={styles.metaItem}>
              <b>Current State</b>
              <span>{d.state}</span>
            </div>
            <div className={styles.metaItem}>
              <b>Weakest Lens</b>
              <span>{d.weakestLens}</span>
            </div>
            <div className={styles.metaItem}>
              <b>What Changed</b>
              <span>{d.whatChanged}</span>
            </div>
            <div className={styles.metaItem}>
              <b>Next Condition</b>
              <span>{d.nextCondition}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

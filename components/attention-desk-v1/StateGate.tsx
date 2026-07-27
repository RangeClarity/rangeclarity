"use client";

import { forwardRef } from "react";
import styles from "./attentionDesk.module.css";
import type { AttentionState, ReviewChart } from "@/lib/attention-desk-v1/types";
import { STATE_MEANING, STATE_BOUNDARY } from "@/lib/attention-desk-v1/session";

const STATE_ORDER: AttentionState[] = ["CLEAR", "WATCH", "SKIP"];

const stateClass: Record<AttentionState, string> = {
  SKIP: styles["state--skip"],
  WATCH: styles["state--watch"],
  CLEAR: styles["state--clear"],
};

type Props = {
  chart: ReviewChart;
  position: string;
};

/**
 * The State Gate is the load-bearing verdict surface, fused to the chart.
 * State word dominant, Missing Piece second, Phase/Chase/Instruction supporting.
 */
const StateGate = forwardRef<HTMLElement, Props>(function StateGate(
  { chart, position },
  ref,
) {
  const ariaLabel =
    `${chart.label}, ${chart.timeframe}, chart ${position}. ` +
    `State: ${chart.state}. Missing Piece: ${chart.missingPiece}. ${chart.story}`;

  return (
    <section
      ref={ref}
      className={`${styles.stateGate} ${stateClass[chart.state]}`}
      tabIndex={-1}
      role="region"
      aria-label={ariaLabel}
      data-testid="state-gate"
    >
      <div className={styles.gateRail} aria-hidden="true">
        {STATE_ORDER.map((slot) => (
          <span
            key={slot}
            className={`${styles.railSlot} ${slot === chart.state ? styles.isActive : ""}`}
          >
            {slot}
          </span>
        ))}
      </div>

      <div className={styles.gateVerdict}>
        <span className={styles.gateStateLabel}>STATE</span>
        <div className={styles.gateStateValue} data-testid="gate-state">
          {chart.state}
        </div>
        <p className={styles.gateStory}>{chart.story}</p>
        <p className={styles.gateMeaning}>{STATE_MEANING[chart.state]}</p>
        <p className={styles.gateBoundary}>{STATE_BOUNDARY[chart.state]}</p>
      </div>

      <div className={styles.gateReason}>
        <p className={styles.gateIdentity}>
          {chart.label} · {chart.timeframe} · {position}
        </p>
        <p className={styles.gateThread}>
          Why not higher? · Missing Piece:
          <strong data-testid="gate-missing">{chart.missingPiece}</strong>
        </p>
        <p className={styles.gateContext}>
          Phase: <b>{chart.phase}</b> · Chase: <b>{chart.chase}</b> ·{" "}
          <b>Instruction: {chart.instruction}</b>
        </p>
        <p className={styles.gateCalibration}>
          Calibrated concept reading — not calculated by the web prototype.
        </p>
      </div>
    </section>
  );
});

export default StateGate;

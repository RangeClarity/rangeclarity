import { SectionHeading } from "./SectionHeading";
import { StateBadge } from "./StateBadge";
import { InView } from "./InView";
import { DISCLAIMER } from "../data/copy";
import styles from "../premium.module.css";

/** A faithful, code-native reconstruction of the TradingView indicator's read. */
function ReconChart() {
  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Reconstruction of the RangeClarity read on a chart">
      <defs>
        <linearGradient id="zoneFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="rgba(47,125,84,0.14)" />
          <stop offset="100%" stopColor="rgba(47,125,84,0.02)" />
        </linearGradient>
      </defs>
      {/* gridlines */}
      {[60, 120, 180, 240].map((y) => (
        <line key={y} x1="0" y1={y} x2="640" y2={y} stroke="var(--line)" strokeWidth="1" />
      ))}
      {/* reclaimed zone band */}
      <rect x="0" y="150" width="640" height="60" fill="url(#zoneFill)" />
      <line x1="0" y1="150" x2="640" y2="150" stroke="var(--clear)" strokeWidth="1" strokeDasharray="4 4" opacity="0.5" />
      {/* price path (illustrative) */}
      <path
        d="M0 230 L60 224 L120 232 L180 210 L240 214 L300 192 L360 176 L420 168 L480 150 L540 138 L600 120 L640 112"
        fill="none"
        stroke="var(--ink)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* current-read marker */}
      <circle cx="600" cy="120" r="5" fill="var(--clear)" />
      <text x="596" y="104" textAnchor="end" fontFamily="var(--font-mono)" fontSize="12" fill="var(--clear)">
        CLEAR
      </text>
    </svg>
  );
}

/** Section 3 — Real product proof. */
export function ProductProof() {
  return (
    <section id="product-proof" className={styles.section}>
      <InView event="product_proof_view" />
      <div className={styles.container}>
        <SectionHeading
          eyebrow="Proof"
          title="The read that runs in TradingView"
          lead="RangeClarity is a Pine indicator on your own charts. It marks one attention state and names the limiting lens — no score, no prediction."
        />
        <div className={styles.proofGrid}>
          <div className={styles.reconCard}>
            <div className={styles.reconChart}>
              <ReconChart />
            </div>
            <div className={styles.reconReport}>
              <StateBadge verdict="CLEAR" />
              <span className={styles.reconLens}>
                Weakest Lens: <b>Extension</b>
              </span>
            </div>
          </div>
          <div>
            <ul className={styles.proofPoints}>
              <li>One verdict per chart: CLEAR, WATCH, or SKIP.</li>
              <li>The Weakest Lens names the limiting structural condition.</li>
              <li>Real chart context — no overlay of signals or targets.</li>
              <li>Runs on your charts, on your timeframes, inside TradingView.</li>
            </ul>
            <p className={styles.caption}>
              Faithful reconstruction of the RangeClarity TradingView indicator.{" "}
              {DISCLAIMER.illustrative} {DISCLAIMER.runsInTradingView}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

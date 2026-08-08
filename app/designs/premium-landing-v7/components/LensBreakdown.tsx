import { SectionHeading } from "./SectionHeading";
import styles from "../premium.module.css";

type LensState =
  | "Strong"
  | "Acceptable"
  | "Unresolved"
  | "Limiting"
  | "Conflict";

const FILL: Record<LensState, number> = {
  Strong: 92,
  Acceptable: 70,
  Unresolved: 45,
  Limiting: 30,
  Conflict: 20,
};
const COLORVAR: Record<LensState, string> = {
  Strong: "var(--clear)",
  Acceptable: "var(--teal)",
  Unresolved: "var(--watch)",
  Limiting: "var(--orange)",
  Conflict: "#b4442a",
};
const STATECLS: Record<LensState, string> = {
  Strong: "stStrong",
  Acceptable: "stAcceptable",
  Unresolved: "stUnresolved",
  Limiting: "stLimiting",
  Conflict: "stConflict",
};

const LENSES: { name: string; state: LensState }[] = [
  { name: "Structure", state: "Strong" },
  { name: "Momentum", state: "Acceptable" },
  { name: "Location", state: "Strong" },
  { name: "Zone Quality", state: "Acceptable" },
  { name: "Regime", state: "Unresolved" },
  { name: "Extension", state: "Limiting" },
];

/** Section 5 — Why the weakest lens matters. */
export function LensBreakdown() {
  return (
    <section id="weakest-lens" className={`${styles.section} ${styles.alt}`}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="Why it works"
          title="Why the weakest lens matters"
          lead="Several conditions can look fine at once. One unresolved condition can still cap the chart — strengths do not erase a critical weakness. The result is a review state, not a prediction."
        />
        <div className={styles.lensList}>
          {LENSES.map((l) => (
            <div
              key={l.name}
              className={`${styles.lensRow} ${l.state === "Limiting" || l.state === "Conflict" ? styles.lensRowLimiting : ""}`}
            >
              <span className={styles.lensName}>{l.name}</span>
              <span className={styles.lensBar}>
                <i
                  style={{
                    width: `${FILL[l.state]}%`,
                    background: COLORVAR[l.state],
                  }}
                />
              </span>
              <span className={`${styles.lensState} ${styles[STATECLS[l.state]]}`}>
                {l.state}
              </span>
            </div>
          ))}
        </div>
        <p className={styles.lensCallout}>
          Five lenses read acceptable or strong. One is <b>limiting</b>. The
          chart is capped until that lens resolves — so this reads{" "}
          <b>WATCH</b>, not CLEAR. No score is averaged; the weakest structural
          condition governs the state.
        </p>
      </div>
    </section>
  );
}

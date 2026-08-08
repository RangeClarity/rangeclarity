import { SectionHeading } from "./SectionHeading";
import { STEPS } from "../data/copy";
import styles from "../premium.module.css";

/** Section 2 — Clarity over complexity. */
export function ClaritySteps() {
  return (
    <section id="how-it-works" className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="How it works"
          title="Clarity over complexity"
          lead="Three simple steps. Most of the work is deciding what to ignore."
        />
        <div className={styles.steps}>
          {STEPS.map((s) => (
            <div key={s.n} className={styles.step}>
              <span className={styles.stepNum}>{s.n}</span>
              <h3 className={styles.h3}>{s.title}</h3>
              <p className={styles.body}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { SectionHeading } from "./SectionHeading";
import styles from "../premium.module.css";

const STEPS: { n: string; title: string; body: string }[] = [
  { n: "01", title: "Choose a beta package", body: "Standard or Extended — a one-time payment, no subscription." },
  { n: "02", title: "Complete hosted checkout", body: "Checkout is hosted by Lemon Squeezy. No card details touch this site." },
  { n: "03", title: "Submit your TradingView username", body: "Enter your exact TradingView username so access can be matched." },
  { n: "04", title: "A real person grants access", body: "After payment confirmation, access is reviewed and granted manually — typically within 24–48 hours during beta." },
  { n: "05", title: "Follow the setup instructions", body: "Add the indicator to your charts with the step-by-step setup guide." },
  { n: "06", title: "Review your first three charts", body: "Run a stricter first pass and see which charts actually earn attention." },
];

/** Section 7 — From purchase to first chart. */
export function PurchaseJourney() {
  return (
    <section id="journey" className={`${styles.section} ${styles.alt}`}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="Getting started"
          title="From purchase to first chart"
          lead="Access is invite-only and granted by a real person during beta — not instant or automatic."
        />
        <div className={styles.journey}>
          {STEPS.map((s) => (
            <div key={s.n} className={styles.journeyStep}>
              <b>{s.n}</b>
              <h3 className={styles.h3}>{s.title}</h3>
              <p className={styles.body}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

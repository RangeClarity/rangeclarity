import { SectionHeading } from "./SectionHeading";
import styles from "../premium.module.css";

const GROUPS: { title: string; items: string[] }[] = [
  {
    title: "The TradingView product",
    items: [
      "The RangeClarity indicator on your own TradingView charts",
      "A CLEAR / WATCH / SKIP attention state per chart",
      "The Weakest Lens and What Changed context on each read",
      "Daily and Weekly reads",
    ],
  },
  {
    title: "Setup & onboarding",
    items: [
      "Step-by-step TradingView setup guide",
      "Onboarding walkthrough for your first scan",
      "Exact-username access instructions",
    ],
  },
  {
    title: "Beta resources",
    items: [
      "Founder Calibration Notes — how clarity is read during beta",
      "Product updates as the filter is sharpened",
    ],
  },
  {
    title: "Support",
    items: [
      "A direct beta support channel",
      "Feedback intake that shapes the product",
    ],
  },
];

/** Section 6 — What you receive today (real beta deliverables only). */
export function WhatYouReceive() {
  return (
    <section id="receive" className={styles.section}>
      <div className={styles.container}>
        <SectionHeading
          eyebrow="What you receive"
          title="What you receive today"
          lead="Everything below is available in the current beta. No future product is listed as an active benefit."
        />
        <div className={styles.receiveGrid}>
          {GROUPS.map((g) => (
            <div key={g.title} className={styles.receiveCol}>
              <h3 className={styles.h3}>{g.title}</h3>
              <ul>
                {g.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className={styles.roadmapNote}>
          <b>On the roadmap — not included today:</b> broader timeframe coverage
          and additional structural lenses are future concepts, not active beta
          deliverables. There is no scanner app, dashboard, or alerts product in
          this beta.
        </p>
      </div>
    </section>
  );
}

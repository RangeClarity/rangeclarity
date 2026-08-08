import type { Metadata } from "next";
import { fontVars } from "./fonts";
import { PremiumHeader } from "./components/PremiumHeader";
import { Hero } from "./components/Hero";
import styles from "./premium.module.css";

/* ============================================================
   /designs/premium-landing-v7
   RangeClarity premium public landing page (feat/premium-landing-v7).
   Internal design route (noindex). When promoted, app/page.tsx re-exports
   the default and declares its own indexable metadata.
   Sections 2–8 are built in Phase 4; anchor stubs keep nav resolvable.
   ============================================================ */

export const metadata: Metadata = {
  title: "RangeClarity — Find what truly deserves your attention",
  description:
    "Most charts do not deserve attention today. RangeClarity filters your TradingView watchlist into CLEAR, WATCH, and SKIP — then explains what changed and which lens is limiting. No signals. No predictions. Just structure.",
  robots: { index: false },
};

function Stub({ id, label }: { id: string; label: string }) {
  return (
    <section id={id} className={styles.sectionTight}>
      <div className={styles.container}>
        <p className={styles.eyebrow}>{label}</p>
        <h2 className={styles.h2}>In build — Phase 4</h2>
        <p className={styles.lead}>This section is under construction in this sprint.</p>
      </div>
    </section>
  );
}

export default function PremiumLandingV7() {
  return (
    <div className={`${fontVars} ${styles.page}`}>
      <PremiumHeader />
      <main>
        <Hero />
        <div className={styles.peek} aria-hidden="true">
          Clarity over complexity
          <svg
            className={styles.peekArrow}
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M6 9l6 6 6-6"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <Stub id="how-it-works" label="How it works" />
        <Stub id="product-proof" label="Proof" />
        <Stub id="weakest-lens" label="Why it works" />
        <Stub id="pricing" label="Pricing" />
        <Stub id="faq" label="FAQ" />
      </main>
    </div>
  );
}

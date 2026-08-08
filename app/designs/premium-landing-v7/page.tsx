import type { Metadata } from "next";
import { fontVars } from "./fonts";
import { PremiumHeader } from "./components/PremiumHeader";
import { Hero } from "./components/Hero";
import { ClaritySteps } from "./components/ClaritySteps";
import { ProductProof } from "./components/ProductProof";
import { ChartAnalysis } from "./components/ChartAnalysis";
import { LensBreakdown } from "./components/LensBreakdown";
import { WhatYouReceive } from "./components/WhatYouReceive";
import { PurchaseJourney } from "./components/PurchaseJourney";
import { Pricing } from "./components/Pricing";
import { FAQ } from "./components/FAQ";
import { FinalCTA } from "./components/FinalCTA";
import { PremiumFooter } from "./components/PremiumFooter";
import { InView } from "./components/InView";
import styles from "./premium.module.css";

/* ============================================================
   /designs/premium-landing-v7 — RangeClarity premium landing page.
   Internal design route (noindex). When promoted, app/page.tsx re-exports
   the default and declares its own indexable metadata.
   Narrative: ≤8 major sections, one coherent light visual world (§10).
   ============================================================ */

export const metadata: Metadata = {
  title: "RangeClarity — Find what truly deserves your attention",
  description:
    "Most charts do not deserve attention today. RangeClarity filters your TradingView watchlist into CLEAR, WATCH, and SKIP — then explains what changed and which lens is limiting. No signals. No predictions. Just structure.",
  robots: { index: false },
};

export default function PremiumLandingV7() {
  return (
    <div className={`${fontVars} ${styles.page}`}>
      <InView event="page_view" />
      <PremiumHeader />
      <main>
        <Hero />
        <div className={styles.peek} aria-hidden="true">
          Clarity over complexity
          <svg className={styles.peekArrow} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <ClaritySteps />
        <ProductProof />
        <ChartAnalysis />
        <LensBreakdown />
        <WhatYouReceive />
        <PurchaseJourney />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>
      <PremiumFooter />
    </div>
  );
}

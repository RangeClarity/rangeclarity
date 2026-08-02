import type { Metadata } from "next";
import styles from "./theGate.module.css";
import { fontClasses } from "./fonts";
import Analytics from "./components/Analytics";
import SiteHeader from "./components/SiteHeader";
import HeroSection from "./components/HeroSection";
import { FAQSection, HowItWorksSection, LowerBandSection, SiteFooter } from "./components/Sections";

/**
 * /designs/rangeclarity-the-gate-v1
 * Approved-mockup homepage (2026-08-02): "Most charts do not deserve your
 * attention today." — chart-triage hero with interactive product demo.
 *
 * Route metadata stays noindex (internal design route). app/page.tsx mounts
 * ONLY the default component and defines its own indexable metadata,
 * matching the clarity-gate convention.
 */
export const metadata: Metadata = {
  title: "RangeClarity — The Gate v1 (design route)",
  description:
    "Chart triage for TradingView. A stricter first pass through your watchlist: SKIP, WATCH, or CLEAR with the reason attached.",
  robots: { index: false },
};

export default function TheGateV1Page() {
  return (
    <main className={`${styles.page} ${fontClasses}`}>
      <Analytics />
      <SiteHeader />
      <HeroSection />
      <HowItWorksSection />
      <LowerBandSection />
      <FAQSection />
      <SiteFooter />
    </main>
  );
}

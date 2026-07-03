import type { Metadata } from "next";
import BetaShell from "../_components/BetaShell";
import styles from "../beta.module.css";

export const metadata: Metadata = {
  title: "RangeClarity — Beta FAQ",
  description: "Frequently asked questions about the RangeClarity private beta.",
  robots: { index: false },
};

const FAQS: { q: string; a: string }[] = [
  { q: "Is RangeClarity financial advice?", a: "No. RangeClarity is an educational market-structure visualization tool. It does not give advice, recommendations, or buy/sell signals. You make your own decisions." },
  { q: "Does it predict price or guarantee results?", a: "No. It does not predict direction, claim win rates, or promise outcomes. It reads the structure already on the chart — range, bias, support and resistance, and clarity." },
  { q: "What are the plans?", a: "Free Preview ($0) — preview notes, product updates, and limited sample Report Card previews, with no live TradingView access. Standard Beta ($29.90) — TradingView beta access after review, the setup guide, the 10-Chart Attention Journal, and SKIP / WATCH / CLEAR orientation. Extended Beta ($49.90) — everything in Standard plus the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes." },
  { q: "What does the Extended ($49.90) plan give me?", a: "Everything in Standard plus the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes. Founder Calibration Notes are product calibration notes, not market commentary, trade ideas, charts to follow, entries, exits, targets, predictions, or trading advice. It does not give better trades, better performance, signals, or any profit advantage — the difference is calibration depth, not market edge." },
  { q: "How do I get access?", a: "Register with your TradingView username. Paid plans complete a secure checkout hosted by Lemon Squeezy; after payment confirmation a founder grants invite-only access by hand, then helps you onboard. It is manual on purpose during the private beta." },
  { q: "What do I need to use it?", a: "A TradingView account (the free tier is fine to start) and the username you register with." },
  { q: "How does payment work right now?", a: "Payment is completed through a secure checkout hosted by Lemon Squeezy — it opens right after you register. TradingView access is granted manually after payment confirmation; nothing is automated on the access side during beta." },
  { q: "I paid — what happens next?", a: "In order: 1) your request is received, 2) you complete the hosted Lemon Squeezy checkout, 3) a founder confirms the payment, 4) we review your TradingView username and grant invite-only access manually (usually within 24-48 hours), 5) you receive setup and access instructions, 6) you onboard and share feedback." },
  { q: "Is there a Discord?", a: "Paid beta members may receive access to the private RangeClarity Beta Desk after payment confirmation and manual review. It is used for onboarding, setup help, product feedback, and calibration examples. It is not a signal room, trading community, market-call channel, or place for trade ideas." },
  { q: "Does Free Preview include Discord access?", a: "No. Free Preview includes preview notes, product updates, and limited sample Report Card previews. Private Beta Desk access is for paid beta members after payment confirmation and review." },
  { q: "What is the first use case?", a: "RangeClarity is built first for Daily/Weekly chart structure review — reading bias, support/resistance, range position, and clarity across your watchlist." },
  { q: "Can I leave the beta?", a: "Yes, anytime. Access is invite-only and managed by hand, so we can add or remove it on request. Refunds revoke access." },
];

export default function BetaFaq() {
  return (
    <BetaShell>
      <section className={styles.hero} style={{ paddingBottom: "0.6rem" }}>
        <span className={styles.eyebrow}>FAQ</span>
        <h1 className={styles.h1} style={{ maxWidth: "16ch" }}>
          Questions, <span className={styles.accent}>answered</span>.
        </h1>
      </section>
      <section className={styles.section} style={{ borderTop: "none", paddingTop: "0.5rem" }}>
        <div className={styles.faqList}>
          {FAQS.map((f) => (
            <details className={styles.faq} key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
        <div className={styles.disclaimer}>
          <strong>Disclaimer.</strong> RangeClarity is a market-structure visualization tool for educational
          purposes only. It does not provide buy/sell signals, price predictions, win-rate claims, or financial
          advice. Markets carry risk; decisions and outcomes are your own.
        </div>
      </section>
    </BetaShell>
  );
}

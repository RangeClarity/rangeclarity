import type { Metadata } from "next";
import Link from "next/link";
import styles from "../beta.module.css";
import FreeAccessForm from "./FreeAccessForm";

/** Minimal geometric fox seal — matches the /beta access-desk mark. */
function FoxSeal({ size = 22 }: { size?: number }) {
  return (
    <svg className={styles.sealGlyph} width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <path d="M32 11 L15 4 L8 21 L14 35 L32 57 L50 35 L56 21 L49 4 Z" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="miter" />
      <path d="M22 32 L32 45 L42 32" stroke="currentColor" strokeWidth="2.4" />
      <path d="M23 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="var(--accent, #e8a13d)" />
      <path d="M41 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="var(--accent, #e8a13d)" />
    </svg>
  );
}

export const metadata: Metadata = {
  title: "RangeClarity — Free Preview",
  description:
    "Free Preview includes preview notes, limited sample Report Card previews, and product updates. Lead capture only — no live TradingView access, invite-only indicator access, checkout, trial, or Private Beta Desk.",
  robots: { index: false },
};

export default function FreeAccessPage() {
  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            <FoxSeal />RangeClarity <small>Beta</small>
          </Link>
          <nav className={styles.headerNav}>
            <Link href="/beta">Beta home</Link>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        <section className={styles.section} style={{ borderTop: "none" }}>
          <span className={styles.eyebrow}>Free Preview</span>
          <h2 className={styles.h2}>
            See the <span style={{ color: "var(--accent)" }}>Free Preview</span>
          </h2>
          <p className={styles.lead}>
            Free Preview includes preview notes, limited sample Report Card previews, and product
            updates. It is lead capture only: no live TradingView access, invite-only indicator
            access, checkout, trial, or Private Beta Desk. It is not live chart access.
          </p>
          <div className={styles.formWrap}>
            <FreeAccessForm />
          </div>
          <p className={styles.payNote} style={{ marginTop: "0.9rem" }}>
            Want live triage on your own charts? <Link href="/beta" style={{ color: "var(--accent)" }}>Get Beta Access &rarr;</Link>
          </p>
          <p className={styles.payNote} style={{ marginTop: "0.9rem" }}>
            Follow RangeClarity on X for product updates, release notes, and build notes:{" "}
            <a href="https://x.com/GetRangeClarity" target="_blank" rel="noopener noreferrer" style={{ color: "var(--accent)" }}>
              x.com/GetRangeClarity &rarr;
            </a>
            <br />Free Preview does not include private Beta Desk access &mdash; that&rsquo;s a paid-beta
            benefit granted after payment confirmation and review.
          </p>
          <p className={styles.payNote} style={{ marginTop: "0.9rem" }}>
            RangeClarity is an educational market-structure visualization tool. No financial advice,
            no buy/sell signals, no predictions, no guaranteed results.
          </p>
        </section>
      </main>
    </div>
  );
}

import { ROUTES, X_URL } from "../config";
import styles from "../premium.module.css";

/** Footer — real routes only. */
export function PremiumFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.footerInner}>
          <a className={styles.brand} href="#top" aria-label="RangeClarity home">
            <span className={styles.brandDot} aria-hidden="true" />
            Range<em>Clarity</em>
          </a>
          <nav className={styles.footerLinks} aria-label="Footer">
            <a href={ROUTES.setup}>TradingView Setup</a>
            <a href={ROUTES.faq}>FAQ</a>
            <a href={ROUTES.support}>Support</a>
            <a href={ROUTES.privacy}>Privacy</a>
            <a href={ROUTES.terms}>Terms</a>
            <a href={X_URL} rel="noopener noreferrer" target="_blank">
              X / Updates
            </a>
          </nav>
        </div>
        <p className={styles.footerNote}>
          RangeClarity is an educational market-structure tool for TradingView.
          It provides attention context — CLEAR, WATCH, and SKIP — never signals,
          predictions, targets, or trade recommendations. Markets carry risk;
          decisions and outcomes are your own.
        </p>
      </div>
    </footer>
  );
}

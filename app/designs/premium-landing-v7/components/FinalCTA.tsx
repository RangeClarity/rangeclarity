import { FINAL, DISCLAIMER } from "../data/copy";
import { CTA } from "../config";
import { CtaLink } from "./CtaLink";
import styles from "../premium.module.css";

/** Final CTA band. */
export function FinalCTA() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.finalCta}>
          <h2 className={styles.display}>{FINAL.headline}</h2>
          <div className={styles.heroActions} style={{ justifyContent: "center" }}>
            <CtaLink
              href={CTA.betaHref}
              variant="primary"
              event="hero_beta_cta"
              eventProps={{ source: "final" }}
            >
              {CTA.betaLabel}
            </CtaLink>
            <CtaLink href={CTA.freeHref} variant="secondary" event="free_preview_click">
              {CTA.freeLabel}
            </CtaLink>
          </div>
          <p className={styles.caption} style={{ marginTop: "var(--s-5)" }}>
            {DISCLAIMER.runsInTradingView} No signals, no predictions, no trade calls.
          </p>
        </div>
      </div>
    </section>
  );
}

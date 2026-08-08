import { HERO, DISCLAIMER } from "../data/copy";
import { CTA } from "../config";
import { CtaLink } from "./CtaLink";
import { WatchlistScanner } from "./WatchlistScanner";
import styles from "../premium.module.css";

export function Hero() {
  return (
    <section
      className={styles.hero}
      id="top"
      aria-label="RangeClarity — find what deserves your attention"
    >
      <div className={styles.heroWash} aria-hidden="true" />
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroCol}>
          <span className={styles.heroTrust}>{HERO.trust}</span>
          <h1 className={styles.display}>{HERO.headline}</h1>
          <p className={styles.heroSub}>{HERO.sub}</p>
          <div className={styles.heroActions}>
            <CtaLink href={CTA.demoHref} variant="secondary" event="hero_demo_cta">
              {CTA.demoLabel}
            </CtaLink>
            <CtaLink
              href={CTA.betaHref}
              variant="primary"
              event="hero_beta_cta"
              eventProps={{ source: "hero" }}
            >
              {CTA.betaLabel}
            </CtaLink>
          </div>
          <p className={styles.heroFoot}>
            {DISCLAIMER.illustrative} {DISCLAIMER.runsInTradingView}
          </p>
        </div>

        <WatchlistScanner id="hero-scanner" />
      </div>
    </section>
  );
}

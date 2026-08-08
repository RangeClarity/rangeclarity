"use client";

import { useEffect, useState } from "react";
import { NAV, CTA } from "../config";
import { CtaLink } from "./CtaLink";
import styles from "../premium.module.css";

export function PremiumHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`${styles.header} ${scrolled ? styles.headerScrolled : ""}`}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <a className={styles.brand} href="#top" aria-label="RangeClarity home">
          <span className={styles.brandDot} aria-hidden="true" />
          Range<em>Clarity</em>
        </a>

        <nav className={styles.navDesktop} aria-label="Primary">
          {NAV.map((n) => (
            <CtaLink key={n.href} href={n.href} variant="nav">
              {n.label}
            </CtaLink>
          ))}
        </nav>

        <div className={styles.headerCtas}>
          <CtaLink
            href={CTA.betaHref}
            variant="primary"
            event="hero_beta_cta"
            eventProps={{ source: "header" }}
          >
            {CTA.betaLabel}
          </CtaLink>
          <button
            type="button"
            className={styles.menuBtn}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              {open ? (
                <path d="M5 5l14 14M19 5L5 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div
        className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}
        onClick={() => setOpen(false)}
      >
        {NAV.map((n) => (
          <CtaLink key={n.href} href={n.href} variant="nav">
            {n.label}
          </CtaLink>
        ))}
        <CtaLink
          href={CTA.betaHref}
          variant="primary"
          event="hero_beta_cta"
          eventProps={{ source: "mobile-menu" }}
        >
          {CTA.betaLabel}
        </CtaLink>
      </div>
    </header>
  );
}

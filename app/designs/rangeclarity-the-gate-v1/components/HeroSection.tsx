"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "../theGate.module.css";
import { HERO, LINKS, PRIMARY_CTA_LABEL, SECONDARY_CTA_LABEL } from "../data";
import HeroProductDemo from "./HeroProductDemo";
import { IconPlay, MICRO_ICON } from "./icons";

export default function HeroSection() {
  const [walkthroughOpen, setWalkthroughOpen] = useState(false);

  return (
    <div className={styles.heroWrap}>
      <div className={styles.gridTexture} aria-hidden="true" />
      <div className={`${styles.container}`}>
        <div className={styles.heroBand}>
        <div className={styles.hero}>
        <div className={styles.heroCopy}>
          <span className={styles.heroEyebrow}>{HERO.eyebrow}</span>
          <h1 className={styles.h1}>
            {HERO.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p className={styles.heroLead}>{HERO.lead}</p>
          <div className={styles.ctaRow}>
            <Link className={`${styles.btn} ${styles.btnPrimary} ${styles.btnMd}`} href={LINKS.primaryCta} data-analytics="hero_primary_cta">
              {PRIMARY_CTA_LABEL}
            </Link>
            <button
              type="button"
              className={`${styles.btn} ${styles.btnGhost} ${styles.btnMd}`}
              onClick={() => setWalkthroughOpen(true)} data-analytics="hero_demo_cta"
            >
              <IconPlay size={15} className={styles.secondaryPlay} />
              {SECONDARY_CTA_LABEL}
            </button>
          </div>
          <div className={styles.microRow}>
            {HERO.micro.map((m) => {
              const Icon = MICRO_ICON[m.icon as keyof typeof MICRO_ICON];
              return (
                <div key={m.lines.join(" ")} className={styles.microItem}>
                  <Icon size={14} className={styles.microIcon} />
                  <span className={styles.microText}>
                    {m.lines.map((l) => (
                      <span key={l}>{l}</span>
                    ))}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <HeroProductDemo walkthroughOpen={walkthroughOpen} onWalkthroughClose={() => setWalkthroughOpen(false)} />
        </div>
        </div>
      </div>
    </div>
  );
}

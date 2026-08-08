import { SectionHeading } from "./SectionHeading";
import { CtaLink } from "./CtaLink";
import { InView } from "./InView";
import { PLANS } from "../config";
import type { RcEvent } from "@/lib/analytics";
import styles from "../premium.module.css";

const CTA_EVENT: Record<string, RcEvent> = {
  free_preview: "free_preview_click",
  beta_29: "core_cta",
  pro_beta_49: "extended_cta",
};

/** Section 8a — Pricing (real plans from lib/payments/plans.ts). */
export function Pricing() {
  return (
    <section id="pricing" className={`${styles.section} ${styles.alt}`}>
      <InView event="pricing_view" />
      <div className={styles.container}>
        <SectionHeading
          center
          eyebrow="Pricing"
          title="One-time beta access"
          lead="No subscription. No trial. Access is invite-only and granted manually during beta."
        />
        <div className={styles.pricing}>
          {PLANS.map((p) => {
            const featured = p.id === "beta_29";
            return (
              <div
                key={p.id}
                className={`${styles.planCard} ${featured ? styles.planFeatured : ""}`}
              >
                {featured ? <span className={styles.planTag}>Most chosen</span> : null}
                <span className={styles.planLabel}>{p.label}</span>
                <div className={styles.planPrice}>
                  {p.price}{" "}
                  {p.paid ? <small>one-time</small> : <small>preview</small>}
                </div>
                <p className={styles.planBlurb}>{p.blurb}</p>
                <CtaLink
                  href={p.betaHref}
                  variant={featured ? "primary" : "secondary"}
                  event={CTA_EVENT[p.id]}
                  eventProps={{ plan: p.id }}
                >
                  {p.paid ? "Get Beta Access" : "See Free Preview"}
                </CtaLink>
              </div>
            );
          })}
        </div>
        <p className={styles.billNote}>
          Checkout is hosted by Lemon Squeezy. TradingView access is granted
          manually after payment confirmation — typically within 24–48 hours
          during beta.
        </p>
      </div>
    </section>
  );
}

import Link from "next/link";
import FoxSeal from "@/app/_components/FoxSeal";
import styles from "../theGate.module.css";
import {
  EXAMPLES,
  FALSE_CONFIDENCE,
  FAQS,
  FOOTER_LEGAL,
  FOOTER_TRUST,
  HOW_QUOTE,
  HOW_STEPS,
  MEMBERS,
  PRICING,
  type GateState,
} from "../data";
import { MiniCandles } from "./ProductChart";
import { IconArrow, IconCheck, IconChevron, IconX, MICRO_ICON, TRUST_ICON } from "./icons";

const STATE_COLOR: Record<GateState, string> = {
  SKIP: "#CD5F52",
  WATCH: "#E8A13D",
  CLEAR: "#4CA06C",
};

/* ----------------------------- how it works ----------------------------- */

export function HowItWorksSection() {
  return (
    <section id="how" className={styles.section} aria-labelledby="how-title">
      <div className={styles.container}>
        <div className={styles.howBand}>
          <span className={styles.bandEyebrow} id="how-title">
            How It Works
          </span>
          <div className={styles.howGrid}>
            <ol className={styles.steps}>
              {HOW_STEPS.map((s, idx) => {
                const Icon = MICRO_ICON[s.icon as keyof typeof MICRO_ICON];
                return (
                  <li key={s.n} className={styles.step}>
                    <span className={styles.stepIcon}>
                      <Icon size={19} />
                    </span>
                    <div>
                      <h3 className={styles.stepTitle}>
                        <span className={styles.stepNum}>{s.n}</span>
                        {s.title}
                      </h3>
                      <p className={styles.stepBody}>{s.body}</p>
                    </div>
                    {idx < HOW_STEPS.length - 1 ? (
                      <IconArrow size={16} className={styles.stepArrow} />
                    ) : null}
                  </li>
                );
              })}
            </ol>
            <aside className={styles.howQuote}>
              <FoxSeal size={20} className={styles.howQuoteSeal} />
              <p className={styles.howQuoteLead}>{HOW_QUOTE.lead}</p>
              <p className={styles.howQuoteBody}>{HOW_QUOTE.body}</p>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- lower band: 3 columns + integrated pricing ---------------- */

function ShieldGraphic() {
  return (
    <svg
      className={styles.shieldSvg}
      width="100"
      height="112"
      viewBox="0 0 150 168"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M75 8 138 30v46c0 40-25.5 63.5-63 76-37.5-12.5-63-36-63-76V30Z"
        stroke="#E8A13D"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="rgba(232,161,61,0.05)"
      />
      <path
        d="M75 20 126 38v38c0 32.5-20.5 51.5-51 62-30.5-10.5-51-29.5-51-62V38Z"
        stroke="rgba(232,161,61,0.35)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M44 102 62 72l12 14 14-26 16 20"
        stroke="#F2F1EC"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M100 84l6-12 6 12"
        stroke="#E8A13D"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <ellipse cx="75" cy="152" rx="44" ry="6" fill="rgba(232,161,61,0.09)" />
      <ellipse cx="75" cy="152" rx="26" ry="3.4" fill="rgba(232,161,61,0.12)" />
    </svg>
  );
}

function PricingColumn() {
  return (
    <div className={`${styles.midCol} ${styles.pricingCol}`} id="pricing">
      <div className={styles.planDuo}>
        {PRICING.plans.map((plan) => (
          <article key={plan.id} className={`${styles.plan} ${plan.popular ? styles.planPopular : ""}`}>
            {plan.popular ? <span className={styles.popularTag}>Most Popular</span> : null}
            <h3 className={styles.planKicker}>{plan.kicker}</h3>
            <ul className={styles.planFeatures}>
              {plan.features.map((f) => (
                <li key={f}>
                  <IconCheck size={12} className={styles.checkIcon} />
                  {f}
                </li>
              ))}
            </ul>
            <p className={styles.planPrice}>
              <span className={styles.priceNum}>{plan.price}</span>
              <span className={styles.priceCadence}>{plan.cadence}</span>
            </p>
            <Link className={`${styles.btn} ${styles.btnPrimary} ${styles.btnXs}`} href={plan.href} data-analytics={`pricing_cta_${plan.id}`}>
              {plan.cta}
            </Link>
            <span className={styles.planMicro}>{plan.micro}</span>
          </article>
        ))}
      </div>
      <p className={styles.pricingNote}>
        {PRICING.accessNote}
        <br />
        {PRICING.freeNote.pre} <Link href={PRICING.freeNote.href}>{PRICING.freeNote.label}</Link>{" "}
        {PRICING.freeNote.post}
      </p>
    </div>
  );
}

export function LowerBandSection() {
  return (
    <section className={styles.section} aria-label="Why RangeClarity, membership, examples and pricing">
      <div className={styles.container}>
        <div className={styles.midBand}>
          <div className={styles.midCol}>
            <span className={styles.midEyebrow}>
              Why Most Indicators Create
              <br />
              False Confidence
            </span>
            <ul className={styles.xList}>
              {FALSE_CONFIDENCE.items.map((item) => (
                <li key={item}>
                  <IconX size={14} className={styles.xIcon} />
                  {item}
                </li>
              ))}
            </ul>
            <p className={styles.midConclusion}>
              <span className={styles.midConclusionA}>{FALSE_CONFIDENCE.conclusionA}</span>
              <span className={styles.midConclusionB}>{FALSE_CONFIDENCE.conclusionB}</span>
            </p>
          </div>

          <div className={styles.midCol}>
            <span className={styles.midEyebrow}>{MEMBERS.eyebrow}</span>
            <div className={styles.membersCol}>
              <ul className={styles.checkList}>
                {MEMBERS.items.map((item) => (
                  <li key={item.text}>
                    <IconCheck size={12} className={styles.checkIcon} />
                    <span className={styles.memberText}>
                      {item.text}
                      {item.tag ? <span className={styles.soonTag}>{item.tag}</span> : null}
                    </span>
                  </li>
                ))}
              </ul>
              <div className={styles.shieldWrap}>
                <ShieldGraphic />
              </div>
            </div>
          </div>

          <div className={styles.midCol}>
            <span className={styles.midEyebrow}>{EXAMPLES.eyebrow}</span>
            <p className={styles.examplesLead}>{EXAMPLES.lead}</p>
            <div className={styles.exampleGrid}>
              {EXAMPLES.cards.map((c) => (
                <div key={c.state} className={styles.exampleCard}>
                  <span className={styles.exampleState} style={{ color: STATE_COLOR[c.state] }}>
                    {c.state}
                  </span>
                  <span className={styles.exampleChart}>
                    <MiniCandles seed={c.seed} character={c.character} color={STATE_COLOR[c.state]} />
                  </span>
                  <p className={styles.exampleCaption}>
                    {c.caption.map((line, i) => (
                      <span key={line}>
                        {line}
                        {i < c.caption.length - 1 ? <br /> : null}
                      </span>
                    ))}
                  </p>
                </div>
              ))}
            </div>
            <Link className={styles.moreLink} href={EXAMPLES.moreHref}>
              {EXAMPLES.moreLabel} <IconArrow size={13} />
            </Link>
          </div>

          <PricingColumn />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------- FAQ ---------------------------------- */

export function FAQSection() {
  return (
    <section id="faq" className={styles.section} aria-labelledby="faq-title">
      <div className={`${styles.container} ${styles.faqWrap}`}>
        <div className={styles.faqHead}>
          <span className={styles.sectionEyebrow} id="faq-title" style={{ marginBottom: 8 }}>
            FAQ
          </span>
        </div>
        <div className={styles.faqList}>
          {FAQS.map((item) => (
            <details key={item.q} className={styles.faq}>
              <summary>
                {item.q}
                <IconChevron size={15} className={styles.faqChevron} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- footer --------------------------------- */

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.trustBand}>
          {FOOTER_TRUST.map((t) => {
            const Icon = TRUST_ICON[t.icon as keyof typeof TRUST_ICON];
            return (
              <span key={t.text} className={styles.trustItem}>
                <Icon size={15} className={styles.trustIcon} />
                {t.text}
              </span>
            );
          })}
        </div>
        <div className={styles.legalRow}>
          <span className={styles.legalBrand}>
            <FoxSeal size={18} />
            RangeClarity
          </span>
          <span className={styles.legalNote}>Attention context only · Not financial advice</span>
          <nav className={styles.legalLinks} aria-label="Legal">
            {FOOTER_LEGAL.map((l) => (
              <Link key={l.href} href={l.href}>
                {l.label}
              </Link>
            ))}
            <a href="https://x.com/GetRangeClarity" rel="noopener noreferrer" target="_blank">
              X / Twitter
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import FoxSeal from "./components/FoxSeal";
import styles from "./clarityGate.module.css";

export const metadata: Metadata = {
  title: "RangeClarity — Clarity Gate v1 (design prototype)",
  description:
    "Prototype: a TradingView attention filter with one state and the reason attached. RC Score is permission, not prediction.",
  robots: { index: false },
};

const PAID_ACCESS_NOTE =
  "Paid TradingView access is granted manually after payment confirmation and review, typically within 24–48 hours during beta.";

const FAQS = [
  {
    question: "What is RangeClarity?",
    answer:
      "A TradingView clarity layer that filters current chart structure into SKIP, WATCH, or CLEAR with the reason attached.",
  },
  {
    question: "What do the three states mean, and why can a session have no CLEAR?",
    answer:
      "SKIP has not earned deeper attention; WATCH retains a named unresolved piece; CLEAR passed a strict attention threshold. CLEAR is rare, and a valid session may contain none. No state is an instruction.",
  },
  {
    question: "What is in Free Preview?",
    answer:
      "Preview notes, sample Report Cards, product updates, and lead capture only. It has no live TradingView access, invite-only indicator access, checkout, trial, or Private Beta Desk.",
  },
  {
    question: "What differs between Standard and Extended?",
    answer:
      "Standard is the complete core beta. Extended adds the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.",
  },
  {
    question: "When is TradingView access granted?",
    answer:
      "After payment confirmation and manual review, typically within 24–48 hours during beta.",
  },
  {
    question: "What is the Private Beta Desk?",
    answer:
      "A paid-only, manually invited, Discord-backed onboarding, setup, product-feedback, and calibration space with no public invite.",
  },
  {
    question: "Are roadmap concepts included?",
    answer:
      "No. Only the TradingView Clarity Layer and Beta Access Pack milestone is available in paid beta. Concept scope and timing may change.",
  },
  {
    question: "Does RangeClarity provide financial advice?",
    answer:
      "No. RangeClarity provides attention context, not signals, targets, predictions, entries, exits, or financial advice.",
  },
] as const;

const STATES = [
  {
    name: "SKIP",
    body: "The current structure has not earned deeper attention.",
    boundary: "It does not predict that price cannot move.",
    tone: styles.skip,
  },
  {
    name: "WATCH",
    body: "Some clarity is present; a named piece remains unresolved.",
    boundary: "It is not a prompt to prepare for action.",
    tone: styles.watch,
  },
  {
    name: "CLEAR",
    body: "The current structure passed a strict attention threshold.",
    boundary: "It is rare and is not an instruction.",
    tone: styles.clear,
  },
] as const;

const MANUAL_STEPS = [
  {
    title: "Username + intake",
    copy: "Submit your access request with the exact TradingView username and requested beta context.",
  },
  {
    title: "Hosted checkout",
    copy: "For a paid plan, complete payment through the existing Lemon Squeezy hosted checkout.",
  },
  {
    title: "Payment confirmation + review",
    copy: "Payment is confirmed and the access request is reviewed.",
  },
  {
    title: "Manual access + materials",
    copy: "TradingView beta access and the paid materials are delivered after review.",
  },
] as const;

const ROADMAP = [
  {
    title: "TradingView Clarity Layer + Beta Access Pack",
    status: "AVAILABLE IN PAID BETA",
    current: true,
  },
  { title: "Report Card Viewer", status: "CONCEPT — NOT INCLUDED NOW", current: false },
  { title: "10-Chart Review Sessions", status: "CONCEPT — NOT INCLUDED NOW", current: false },
  { title: "Calibration Library", status: "CONCEPT — NOT INCLUDED NOW", current: false },
  { title: "Personal Triage Workflow", status: "CONCEPT — NOT INCLUDED NOW", current: false },
] as const;

const SCAN_STATES = ["skip", "watch", "skip", "skip", "clear", "skip", "watch", "skip", "skip", "skip"] as const;

export default function ClarityGatePrototype() {
  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link className={styles.brand} href="/" aria-label="RangeClarity home">
            <FoxSeal className={styles.brandSeal} size={28} />
            <span>RangeClarity</span>
          </Link>
          <nav className={styles.navLinks} aria-label="Primary navigation">
            <a href="#proof">Proof</a>
            <a href="#access">Access</a>
            <a href="#faq">FAQ</a>
            <Link className={styles.navCta} href="/beta?plan=beta_29">
              Get Beta Access
            </Link>
          </nav>
        </div>
      </header>

      {/* 1. Pain Gate hero */}
      <section className={`${styles.container} ${styles.hero}`} aria-labelledby="hero-title">
        <div className={styles.heroGrid}>
          <div className={styles.heroCopy}>
            <p className={styles.eyebrow}>TRADINGVIEW ATTENTION FILTER</p>
            <h1 className={styles.h1} id="hero-title">
              Stop wasting focus on noisy charts.
            </h1>
            <p className={styles.heroLead}>
              RangeClarity is a TradingView clarity layer that filters chart structure into one
              attention state — SKIP, WATCH, or CLEAR — with the reason attached.
            </p>
            <p className={styles.proofLine}>One chart. One attention state. One reason.</p>
            <div className={styles.stateChips} aria-label="Attention states">
              <span className={`${styles.stateChip} ${styles.skip}`}>SKIP</span>
              <span className={`${styles.stateChip} ${styles.watch}`}>WATCH</span>
              <span className={`${styles.stateChip} ${styles.clear}`}>CLEAR</span>
            </div>
            <div className={styles.ctaRow}>
              <Link className={`${styles.btn} ${styles.btnPrimary}`} href="/beta?plan=beta_29">
                Get Beta Access
              </Link>
              <Link className={`${styles.btn} ${styles.btnSecondary}`} href="/beta/free-access">
                See Free Preview
              </Link>
            </div>
            <p className={styles.accessNote}>{PAID_ACCESS_NOTE}</p>
          </div>

          <div
            className={styles.heroProof}
            role="img"
            aria-label="Conceptual review sequence showing neutral TradingView chart context passing through a structure filter into a WATCH attention state with Participation unresolved and no instruction"
          >
            <div className={styles.proofCaption}>
              <span>CONCEPTUAL REVIEW SEQUENCE · ILLUSTRATIVE PRODUCT VIEW</span>
              <span>ATTENTION CONTEXT ONLY · NOT AN INSTRUCTION.</span>
            </div>
            <div className={styles.proofFlow}>
              <div className={styles.chartModule}>
                <div className={styles.moduleHead}>
                  <strong>CURRENT TRADINGVIEW CHART CONTEXT</strong>
                  <span>REVIEW INPUT</span>
                </div>
                <svg className={styles.neutralChart} viewBox="0 0 330 214" aria-hidden="true">
                  <g className={styles.chartGrid}>
                    <path d="M0 42H330M0 85H330M0 128H330M0 171H330" />
                    <path d="M55 0V214M110 0V214M165 0V214M220 0V214M275 0V214" />
                  </g>
                  <g className={styles.structureLines}>
                    <path d="M24 76L306 60" />
                    <path d="M24 155L306 168" />
                  </g>
                  <g className={styles.candles}>
                    <path d="M34 112V172M29 125H39V158H29Z" />
                    <path d="M62 74V160M57 90H67V135H57Z" />
                    <path d="M90 104V168M85 119H95V151H85Z" />
                    <path d="M118 55V154M113 69H123V131H113Z" />
                    <path d="M146 88V164M141 107H151V145H141Z" />
                    <path d="M174 38V143M169 58H179V121H169Z" />
                    <path d="M202 80V169M197 97H207V146H197Z" />
                    <path d="M230 94V180M225 111H235V157H225Z" />
                    <path d="M258 64V161M253 81H263V139H253Z" />
                    <path d="M286 72V151M281 89H291V127H281Z" />
                  </g>
                </svg>
              </div>

              <div className={styles.filterModule} aria-label="STRUCTURE FILTER">
                <div className={styles.filterCore}>
                  <FoxSeal className={styles.filterSeal} size={38} />
                </div>
                <span>STRUCTURE FILTER</span>
              </div>

              <article className={styles.verdictCard}>
                <div className={styles.verdictTop}>
                  <div>
                    <span className={styles.proofLabel}>ATTENTION STATE</span>
                    <strong className={styles.verdictState}>WATCH</strong>
                  </div>
                  <span className={styles.rcMark}>RC</span>
                </div>
                <div className={styles.missingPiece}>
                  <span className={styles.proofLabel}>MISSING PIECE</span>
                  <strong>Participation unresolved</strong>
                  <p>Current chart structure has not earned a CLEAR attention state.</p>
                </div>
                <dl className={styles.metricGrid}>
                  <div>
                    <dt>PHASE</dt>
                    <dd>Neutral context</dd>
                  </div>
                  <div>
                    <dt>CHASE CONTEXT</dt>
                    <dd>Extended from balance</dd>
                  </div>
                  <div className={styles.instructionMetric}>
                    <dt>INSTRUCTION</dt>
                    <dd>None</dd>
                  </div>
                </dl>
              </article>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Illustrative refusal proof */}
      <section className={`${styles.section} ${styles.sectionWarm}`} id="proof" aria-labelledby="scan-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>REFUSAL BEHAVIOR</p>
              <h2 className={styles.h2} id="scan-title">
                Ten charts in. Most attention filtered out.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              This illustrative session shows how equal screen space does not mean equal attention.
              A valid session may produce no CLEAR at all.
            </p>
          </div>
          <div className={styles.scanBoard}>
            <div className={styles.proofCaption}>
              <span>ILLUSTRATIVE SESSION — NOT AN EXPECTED FREQUENCY</span>
              <span>ATTENTION STATE. NOT AN INSTRUCTION.</span>
            </div>
            <div
              className={styles.scanGrid}
              role="img"
              aria-label="Illustrative ten-chart session with seven SKIP, two WATCH, and one CLEAR"
            >
              {SCAN_STATES.map((state, index) => (
                <span
                  className={`${styles.scanTile} ${styles[state]}`}
                  key={`${state}-${index}`}
                  aria-hidden="true"
                />
              ))}
            </div>
            <div className={styles.scanResults}>
              <div className={styles.counts} aria-label="Illustrative session counts">
                <span className={styles.skip}>SKIP × 7</span>
                <span className={styles.watch}>WATCH × 2</span>
                <span className={styles.clear}>CLEAR × 1</span>
              </div>
              <div className={styles.zeroClear}>
                <strong>ZERO CLEAR — VALID SESSION</strong>
                <span>Illustrative alternate: SKIP × 8 / WATCH × 2 / CLEAR × 0</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Reasoned verdict and state boundaries */}
      <section className={styles.section} aria-labelledby="report-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>REPORT CARD</p>
              <h2 className={styles.h2} id="report-title">
                Not just a score. A verdict with a reason.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              See the attention state, what is holding clarity back, and the current structural
              context in one compact Report Card.
            </p>
          </div>
          <div className={styles.reportLayout}>
            <article className={styles.reportCard}>
              <div className={styles.reportTop}>
                <div>
                  <span className={styles.proofLabel}>ATTENTION STATE</span>
                  <strong>WATCH</strong>
                </div>
                <p>Current chart structure has not earned a CLEAR attention state.</p>
              </div>
              <div className={styles.reportReason}>
                <span className={styles.proofLabel}>MISSING PIECE</span>
                <h3>Participation unresolved</h3>
                <p>
                  Some clarity is present, while one named component remains unresolved. This is
                  attention context, not preparation for action.
                </p>
              </div>
              <dl className={styles.reportMetrics}>
                <div>
                  <dt>PHASE</dt>
                  <dd>Neutral context</dd>
                </div>
                <div>
                  <dt>CHASE CONTEXT</dt>
                  <dd>Extended from balance</dd>
                </div>
                <div className={styles.instructionMetric}>
                  <dt>INSTRUCTION</dt>
                  <dd>None</dd>
                </div>
              </dl>
            </article>

            <div className={styles.stateBoundary}>
              <div className={styles.boundaryIntro}>
                <h3>Three attention states. No commands.</h3>
                <p>
                  Each state describes whether the current structure deserves more attention. None
                  predicts what price does next.
                </p>
              </div>
              <div className={styles.stateList}>
                {STATES.map((state) => (
                  <article className={`${styles.stateCard} ${state.tone}`} key={state.name}>
                    <strong>{state.name}</strong>
                    <p>{state.body}</p>
                    <span>{state.boundary}</span>
                  </article>
                ))}
              </div>
            </div>
          </div>
          <div className={styles.trustLines} aria-label="Product trust boundaries">
            <p>RC Score is permission for closer review, not prediction or action.</p>
            <p>CLEAR is rare by design. Some sessions produce none.</p>
            <p>No signals. No targets. No predictions.</p>
          </div>
        </div>
      </section>

      {/* 4. Current paid beta */}
      <section className={`${styles.section} ${styles.sectionLifted}`} aria-labelledby="pack-title">
        <div className={styles.container}>
          <div className={styles.statusStrip}>
            <span>Beta Access Pack · available now after manual review</span>
            <strong>Standard is complete</strong>
          </div>
          <div className={styles.sectionHead}>
            <div>
              <h2 className={styles.h2} id="pack-title">
                A working TradingView beta, packaged for your first 10-chart review.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Standard is the complete core beta. Extended adds calibration materials and deeper
              service, never different product logic or a better outcome.
            </p>
          </div>
          <div className={styles.packGrid}>
            <article className={`${styles.packItem} ${styles.packAccess}`}>
              <span>01</span>
              <h3>TradingView Clarity Layer + setup guide</h3>
            </article>
            <article className={`${styles.packItem} ${styles.packJournal}`}>
              <span>02</span>
              <h3>10-Chart Attention Journal</h3>
            </article>
            <article className={`${styles.packItem} ${styles.packOrientation}`}>
              <span>03</span>
              <h3>State orientation</h3>
            </article>
            <article className={`${styles.packItem} ${styles.packDesk}`}>
              <span>04</span>
              <h3>Private Beta Desk after review</h3>
            </article>
            <aside className={styles.extendedDepth}>
              <span>Extended depth</span>
              <p>
                Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review,
                deeper setup guidance, and earlier product iteration notes.
              </p>
            </aside>
          </div>
        </div>
      </section>

      {/* 5. Manual access and Private Beta Desk */}
      <section className={styles.section} aria-labelledby="manual-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>MANUAL ACCESS</p>
              <h2 className={styles.h2} id="manual-title">
                Manual TradingView access, typically within 24–48 hours.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              After Lemon Squeezy checkout, payment confirmation, and review, RangeClarity grants
              TradingView access by hand and delivers the paid materials.
            </p>
          </div>
          <div className={styles.manualLayout}>
            <ol className={styles.manualRail}>
              {MANUAL_STEPS.map((step, index) => (
                <li key={step.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <h3>{step.title}</h3>
                  <p>{step.copy}</p>
                </li>
              ))}
            </ol>
            <aside className={styles.deskCard}>
              <span className={styles.deskLabel}>PAID-ONLY · MANUALLY INVITED AFTER REVIEW</span>
              <h3>Private Beta Desk</h3>
              <p>
                A Discord-backed onboarding, setup, product-feedback, and calibration space. It has
                no public invite.
              </p>
              <strong>Access timing: typically within 24–48 hours during beta.</strong>
            </aside>
          </div>
        </div>
      </section>

      {/* 6. Access paths */}
      <section className={`${styles.section} ${styles.sectionWarm}`} id="access" aria-labelledby="access-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>ACCESS PATHS</p>
              <h2 className={styles.h2} id="access-title">
                Preview the framework—or use the beta on your own TradingView charts.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Paid checkout is hosted by Lemon Squeezy. TradingView access follows payment
              confirmation and manual review.
            </p>
          </div>
          <div className={styles.pricingGrid}>
            <article className={styles.priceCard}>
              <div className={styles.priceHead}>
                <h3>Free Preview</h3>
              </div>
              <p className={styles.price}>$0</p>
              <p className={styles.priceSummary}>
                Preview notes, sample Report Cards, and product updates. Lead capture only.
              </p>
              <p className={styles.offerBoundary}>
                No live TradingView access. No invite-only indicator access. No Private Beta Desk.
                No checkout. No trial.
              </p>
              <Link className={`${styles.btn} ${styles.btnSecondary} ${styles.priceCta}`} href="/beta/free-access">
                See Free Preview
              </Link>
            </article>

            <article className={`${styles.priceCard} ${styles.standardCard}`}>
              <div className={styles.priceHead}>
                <h3>Standard Beta</h3>
                <span>STANDARD IS COMPLETE</span>
              </div>
              <p className={styles.price}>$29.90</p>
              <p className={styles.priceSummary}>The complete core paid beta.</p>
              <ul className={styles.offerList}>
                <li>TradingView beta access after payment confirmation and review</li>
                <li>Setup guide</li>
                <li>Beta Access Pack</li>
                <li>10-Chart Attention Journal</li>
                <li>State orientation</li>
                <li>Private Beta Desk after review</li>
              </ul>
              <p className={styles.offerBoundary}>
                Extended materials are not required for complete core beta use.
              </p>
              <Link className={`${styles.btn} ${styles.btnPrimary} ${styles.priceCta}`} href="/beta?plan=beta_29">
                Get Beta Access
              </Link>
            </article>

            <article className={`${styles.priceCard} ${styles.extendedCard}`}>
              <div className={styles.priceHead}>
                <h3>Extended Beta</h3>
                <span>SERVICE + CALIBRATION DEPTH</span>
              </div>
              <p className={styles.price}>$49.90</p>
              <p className={styles.priceSummary}>
                Everything in Standard, plus deeper service and calibration materials.
              </p>
              <ul className={styles.offerList}>
                <li>Sample Report Card Pack</li>
                <li>Founder Calibration Notes</li>
                <li>Priority beta feedback review</li>
                <li>Deeper setup guidance</li>
                <li>Earlier product iteration notes</li>
              </ul>
              <p className={styles.offerBoundary}>
                No different product logic, market access, personalized market analysis, or outcome
                advantage.
              </p>
              <Link className={`${styles.btn} ${styles.btnSecondary} ${styles.priceCta}`} href="/beta?plan=pro_beta_49">
                Get Beta Access
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* 7. Current product and future direction */}
      <section className={styles.section} aria-labelledby="roadmap-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>CURRENT PRODUCT / FUTURE DIRECTION</p>
              <h2 className={styles.h2} id="roadmap-title">
                The TradingView layer is the first part of a broader attention workflow.
              </h2>
            </div>
            <p className={styles.sectionLead}>
              Only Milestone 1 is available in the current paid beta. Everything after it is a
              concept, not a current entitlement.
            </p>
          </div>
          <ol className={styles.roadmap}>
            {ROADMAP.map((node, index) => (
              <li className={node.current ? styles.currentNode : undefined} key={node.title}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{node.title}</h3>
                <p>{node.status}</p>
              </li>
            ))}
          </ol>
          <p className={styles.roadmapNote}>Concept scope and timing may change.</p>
        </div>
      </section>

      {/* 8. Consolidated FAQ */}
      <section className={`${styles.section} ${styles.sectionLifted}`} id="faq" aria-labelledby="faq-title">
        <div className={styles.container}>
          <div className={styles.sectionHead}>
            <div>
              <p className={styles.eyebrow}>FAQ</p>
              <h2 className={styles.h2} id="faq-title">
                Know the boundary before you enter.
              </h2>
            </div>
          </div>
          <div className={styles.faqGrid}>
            {FAQS.map((item) => (
              <details className={styles.faq} key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Final CTA and compact footer boundary */}
      <section className={styles.finalSection} aria-labelledby="final-title">
        <div className={styles.container}>
          <div className={styles.finalCta}>
            <p className={styles.eyebrow}>ONE MORE STRICT FIRST PASS</p>
            <h2 className={styles.h2} id="final-title">
              Give the next chart a stricter first pass.
            </h2>
            <p className={styles.finalLead}>
              See one attention state and the reason attached—then keep the decision for yourself.
            </p>
            <div className={styles.ctaRow}>
              <Link className={`${styles.btn} ${styles.btnPrimary}`} href="/beta?plan=beta_29">
                Get Beta Access
              </Link>
              <Link className={`${styles.btn} ${styles.btnSecondary}`} href="/beta/free-access">
                See Free Preview
              </Link>
            </div>
            <p className={styles.accessNote}>{PAID_ACCESS_NOTE}</p>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <div className={styles.footerBrand}>
            <FoxSeal size={24} />
            <span>RangeClarity</span>
          </div>
          <p>Attention context only · Not financial advice</p>
          <nav className={styles.footerLinks} aria-label="Legal navigation">
            <Link href="/beta/disclaimer">Disclaimer</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
          </nav>
        </div>
      </footer>
    </main>
  );
}

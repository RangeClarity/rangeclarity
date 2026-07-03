import type { Metadata } from "next";
import Link from "next/link";
import styles from "./clarityGate.module.css";
import FoxSeal from "./components/FoxSeal";
import GateStage from "./components/GateStage";

/* ============================================================
   Clarity Gate v1 — design prototype (NOT mounted at "/").
   Direction 2 (Clarity Gate / Attention Filter) seasoned with
   Direction 1 (Nocturnal Market Intelligence).

   The homepage is the machine: ten charts go in, most are
   rejected, a few earn WATCH, CLEAR is rare. Single amber
   fox-eye accent; no teal identity; no trade-action language.
   Internal-only route: /designs/* is gated by
   RC_INTERNAL_PAGES_ENABLED === "true" (404 otherwise).
   ============================================================ */

export const metadata: Metadata = {
  title: "RangeClarity — Clarity Gate v1 (design prototype)",
  description:
    "Prototype: the clarity machine. Ten charts go in, most are rejected, CLEAR is rare. RC Score is permission, not prediction.",
  robots: { index: false },
};

const FAQS: { q: string; a: string }[] = [
  {
    q: "Does RangeClarity give signals?",
    a: "No. RangeClarity does not tell you what to buy, sell, hold, or trade. It helps decide whether a chart deserves attention before deeper review — with the reason attached. No signals. No targets. No trade calls.",
  },
  {
    q: "What is RC Score?",
    a: "A read of how structurally clear a chart is right now. RC Score is permission to inspect, not prediction: a high score means the chart has earned a closer look, not that anything will happen next. High scores are rare by design.",
  },
  {
    q: "What do SKIP, WATCH, and CLEAR mean?",
    a: "Attention states. SKIP: the chart has not earned focus, and you see why. WATCH: one condition away — the Missing Piece names it. CLEAR: rare, structurally clean. States describe attention, never action. SKIP does not mean price cannot move. CLEAR does not mean buy.",
  },
  {
    q: "Why is CLEAR rare?",
    a: "Because false confidence is the enemy. If too many charts are CLEAR, the filter is too generous. Some scans produce no CLEAR charts — that is the point.",
  },
  {
    q: "What if a SKIP chart moves later?",
    a: "SKIP is an attention decision, not a prediction about future price. The product is built to reject weak attention, not to forecast.",
  },
  {
    q: "What if a CLEAR chart fails?",
    a: "CLEAR means the chart deserves closer review. It does not mean a trade should be taken or that a future move is likely.",
  },
  {
    q: "What are Founder Calibration Notes?",
    a: "Product notes that explain how RangeClarity interprets chart clarity during beta: how SKIP, WATCH, and CLEAR are read, what the product treats as noise, and how the attention filter is being sharpened. They are not market commentary or trading advice.",
  },
  {
    q: "How do I get access?",
    a: "Register with your exact TradingView username, complete the checkout hosted by Lemon Squeezy, and after payment confirmation a real person reviews and grants invite-only access manually — typically within 24–48 hours during beta. Access is not instant or automatic.",
  },
  {
    q: "What does Free Preview include?",
    a: "Preview notes, product updates, limited sample Report Card previews, and beta availability updates. It is preview and lead capture only — no live TradingView access, no invite-only indicator access, no checkout, no trial.",
  },
  {
    q: "Is this financial advice?",
    a: "No. RangeClarity is an educational market-structure tool. It makes no performance promises. Markets carry risk; decisions and outcomes are your own.",
  },
];

export default function ClarityGatePrototype() {
  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link className={styles.brand} href="/">
            <FoxSeal className={styles.brandSeal} size={26} />
            RangeClarity
          </Link>
          <nav className={styles.navLinks} aria-label="Primary navigation">
            <a href="#gate">The gate</a>
            <a href="#how">How it works</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a className={styles.navCta} href="/beta?plan=beta_29">
              Get Beta Access
            </a>
          </nav>
        </div>
      </header>

      {/* 1 — Gate hero */}
      <section className={`${styles.container} ${styles.hero}`} id="gate">
        <div className={styles.heroGrid}>
          <div>
            <span className={styles.eyebrow}>Chart triage · attention filter</span>
            <h1 className={styles.h1}>Most charts do not deserve attention today.</h1>
            <p className={styles.heroLead}>
              Attention is the scarce resource. RangeClarity filters for structure before you
              spend focus — and answers one question: does this chart deserve attention?
            </p>
            <div className={styles.ctaRow}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="/beta?plan=beta_29">
                Get Beta Access
              </a>
              <a className={styles.btn} href="/beta/free-access">
                See Free Preview
              </a>
            </div>
            <p className={styles.microNote}>
              Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after
              payment confirmation and review.
            </p>
          </div>
          <div>
            <GateStage />
            <p className={styles.microNote}>
              Example labels are illustrative product UI, not market commentary or trading
              recommendations.
            </p>
          </div>
        </div>
      </section>

      {/* 2 — Report Card proof */}
      <section className={`${styles.container} ${styles.section}`} id="output">
        <span className={styles.eyebrow}>The machine&rsquo;s output</span>
        <h2 className={styles.h2}>One verdict. Four lines.</h2>
        <p className={styles.lead}>
          Whatever passes the gate resolves into the same Report Card — a classification with the
          reason attached, never an instruction.
        </p>
        <div className={styles.proofGrid}>
          <div className={styles.card}>
            <div className={styles.cardHead}>
              <span>Gate output · BTCUSD · 4H</span>
              <span className={styles.watchTag}>WATCH</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardKey}>State</span>
              <span className={`${styles.cardVal} ${styles.cardValWatch}`}>WATCH</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardKey}>Missing Piece</span>
              <span className={styles.cardVal}>Volatility shock unresolved</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardKey}>Phase</span>
              <span className={styles.cardVal}>Base reclaim</span>
            </div>
            <div className={styles.cardRow}>
              <span className={styles.cardKey}>Chase</span>
              <span className={styles.cardVal}>Contained</span>
            </div>
            <FoxSeal className={styles.cardStamp} size={30} />
          </div>
          <div className={styles.defList}>
            <div className={styles.defItem}>
              <span className={styles.defKey}>State</span>
              <p>SKIP / WATCH / CLEAR — the attention verdict for this chart right now.</p>
            </div>
            <div className={styles.defItem}>
              <span className={styles.defKey}>Missing Piece</span>
              <p>The structural blocker preventing higher clarity.</p>
            </div>
            <div className={styles.defItem}>
              <span className={styles.defKey}>Phase</span>
              <p>The structural phase the chart is currently moving through.</p>
            </div>
            <div className={styles.defItem}>
              <span className={styles.defKey}>Chase</span>
              <p>Whether the move is already stretched, or still clean enough to study.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3 — 10-chart recap */}
      <section className={`${styles.container} ${styles.section}`} id="ten">
        <span className={styles.eyebrow}>The 10-chart scan</span>
        <h2 className={styles.h2}>Ten in. Seven rejected. Two watched. One clear.</h2>
        <p className={styles.lead}>
          Most charts are noise. The gate says so, with the reason attached — its value is that it
          says no, often. CLEAR is rare by design, and some scans produce none.
        </p>
        <div className={styles.distBar} role="img" aria-label="Distribution of one scan: seven SKIP, two WATCH, one CLEAR">
          {Array.from({ length: 7 }).map((_, i) => (
            <span className={styles.distCell} key={`s${i}`} />
          ))}
          <span className={`${styles.distCell} ${styles.distWatch}`} />
          <span className={`${styles.distCell} ${styles.distWatch}`} />
          <span className={`${styles.distCell} ${styles.distClear}`} />
        </div>
        <p className={styles.distLegend}>7 skip · 2 watch · 1 clear</p>
        <p className={styles.microNote}>
          Illustrative chart-state examples only. Not trading recommendations.
        </p>
      </section>

      {/* 4 — Noise vs triage */}
      <section className={`${styles.container} ${styles.section}`}>
        <span className={styles.eyebrow}>Noise vs triage</span>
        <h2 className={styles.h2}>Most tools add. The gate subtracts.</h2>
        <div className={styles.compareGrid}>
          <div className={styles.comparePanel}>
            <span className={styles.compareTitle}>The noisy scanner</span>
            <ul className={styles.noiseList}>
              <li>forty alerts before lunch</li>
              <li>every candle treated as urgent</li>
              <li>confidence you never asked for</li>
              <li>no reason attached to anything</li>
            </ul>
          </div>
          <div className={`${styles.comparePanel} ${styles.comparePanelUs}`}>
            <span className={styles.compareTitle}>RangeClarity</span>
            <ul className={styles.clarityList}>
              <li>One verdict per chart.</li>
              <li>A reason attached, every time.</li>
              <li>Silence when nothing matters.</li>
              <li>Context, never commands.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 5 — How it works */}
      <section className={`${styles.container} ${styles.section}`} id="how">
        <span className={styles.eyebrow}>How it works</span>
        <h2 className={styles.h2}>Three steps. No noise.</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <span className={styles.stepNum}>01</span>
            <h3>Open a TradingView chart</h3>
            <p>
              Add RangeClarity to any chart. It reads structure, phase, and participation in one
              pass.
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>02</span>
            <h3>Get the read</h3>
            <p>
              One Report Card: State, Missing Piece, Phase, and Chase. Nothing extra to interpret.
            </p>
          </div>
          <div className={styles.step}>
            <span className={styles.stepNum}>03</span>
            <h3>Decide with context</h3>
            <p>
              You keep the decision. RangeClarity only tells you whether the chart has earned your
              attention.
            </p>
          </div>
        </div>
      </section>

      {/* 6 — No-Signals Manifesto */}
      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.manifesto}>
          <span className={styles.eyebrow}>The no-signals doctrine</span>
          <ul className={styles.manifestoChips}>
            <li>No signals</li>
            <li>No targets</li>
            <li>No predictions</li>
          </ul>
          <p className={styles.manifestoLine}>
            RC Score is <em>permission</em>, not <s>prediction</s>.
          </p>
          <p className={styles.manifestoSub}>CLEAR is rare by design.</p>
        </div>
      </section>

      {/* 6.5 — Beta materials: static, non-advisory artifact previews */}
      <section className={`${styles.container} ${styles.section}`} id="materials">
        <span className={styles.eyebrow}>Beta materials</span>
        <h2 className={styles.h2}>Concrete artifacts. Zero market calls.</h2>
        <p className={styles.lead}>
          The beta ships with working materials, not commentary. Generic examples below — no real
          tickers, no outcomes, no trade direction.
        </p>
        <div className={styles.artifactGrid}>
          <div className={styles.artifact}>
            <span className={styles.artifactKicker}>Standard · 10-Chart Attention Journal</span>
            <p className={styles.artifactIntro}>
              Run a stricter first pass: record SKIP / WATCH / CLEAR before deeper review.
            </p>
            <div className={styles.journal}>
              <div className={`${styles.journalRow} ${styles.journalHead}`}>
                <span>Chart</span>
                <span>State</span>
                <span>Missing Piece</span>
              </div>
              <div className={styles.journalRow}>
                <span>Chart 01</span>
                <span className={styles.jSkip}>SKIP</span>
                <span>structure unresolved</span>
              </div>
              <div className={styles.journalRow}>
                <span>Chart 02</span>
                <span className={styles.jWatch}>WATCH</span>
                <span>participation missing</span>
              </div>
              <div className={styles.journalRow}>
                <span>Chart 03</span>
                <span className={styles.jSkip}>SKIP</span>
                <span>stretched, late</span>
              </div>
            </div>
            <p className={styles.artifactNote}>
              Columns: Chart · RC State · Score band · Missing Piece · Phase · Chase · Attention
              Decision · Notes.
            </p>
          </div>

          <div className={styles.artifact}>
            <span className={styles.artifactKicker}>Extended · Sample Report Card Pack</span>
            <p className={styles.artifactIntro}>
              Sample Report Cards show why a chart was labeled SKIP, WATCH, or CLEAR.
            </p>
            <div className={styles.journal}>
              <div className={`${styles.journalRow} ${styles.journalHead}`}>
                <span>Example Chart A</span>
                <span className={styles.jWatch}>WATCH</span>
                <span />
              </div>
              <div className={styles.sampleLine}><b>Missing Piece</b> Structure forming, not confirmed</div>
              <div className={styles.sampleLine}><b>Phase</b> Early / unresolved</div>
              <div className={styles.sampleLine}><b>Chase</b> Elevated</div>
              <div className={styles.sampleLine}><b>Interpretation</b> Deserves monitoring, not action.</div>
            </div>
            <p className={styles.artifactNote}>
              CLEAR means worth a closer look, not worth a trade.
            </p>
          </div>

          <div className={styles.artifact}>
            <span className={styles.artifactKicker}>Extended · Founder Calibration Notes</span>
            <p className={styles.artifactIntro}>
              How RangeClarity interprets chart clarity during beta — how SKIP, WATCH, and CLEAR
              are read, what the product treats as noise, and how the attention filter is being
              sharpened.
            </p>
            <blockquote className={styles.calibQuote}>
              &ldquo;WATCH means the chart may deserve a place on your radar, but RangeClarity is
              not confirming a trade. The missing piece matters more than the score.&rdquo;
            </blockquote>
            <p className={styles.artifactNote}>
              Product calibration notes — not market commentary, trade ideas, charts to follow, or
              trading advice.
            </p>
          </div>
        </div>
      </section>

      {/* 7 — Pricing + manual access strip */}
      <section className={`${styles.container} ${styles.section}`} id="pricing">
        <span className={styles.eyebrow}>Beta access</span>
        <h2 className={styles.h2}>Priced plainly.</h2>
        <div className={styles.priceGrid}>
          <div className={styles.priceCard}>
            <span className={styles.planName}>Free Preview</span>
            <div className={styles.price}>
              <span className={styles.priceAmount}>$0</span>
              <span className={styles.priceCadence}>preview only</span>
            </div>
            <p className={styles.priceBlurb}>A feel for the read. Not live chart access.</p>
            <ul className={styles.featList}>
              <li>Preview notes &amp; product updates</li>
              <li>Limited sample Report Card previews</li>
              <li>Beta availability updates</li>
              <li className={styles.featOff}>No live TradingView access</li>
            </ul>
            <a className={`${styles.btn} ${styles.priceCta}`} href="/beta/free-access">
              See Free Preview
            </a>
          </div>

          <div className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
            <span className={styles.planName}>Standard Beta</span>
            <div className={styles.price}>
              <span className={styles.priceAmount}>$29.90</span>
              <span className={styles.priceCadence}>beta</span>
            </div>
            <p className={styles.priceBlurb}>
              A stricter first pass through your charts, activated manually.
            </p>
            <ul className={styles.featList}>
              <li>TradingView beta access after review</li>
              <li>Setup guide</li>
              <li>10-Chart Attention Journal</li>
              <li>SKIP / WATCH / CLEAR orientation</li>
              <li>Hosted Lemon Squeezy checkout</li>
            </ul>
            <a
              className={`${styles.btn} ${styles.btnPrimary} ${styles.priceCta}`}
              href="/beta?plan=beta_29"
            >
              Get Beta Access
            </a>
          </div>

          <div className={styles.priceCard}>
            <span className={styles.planName}>Extended Beta</span>
            <div className={styles.price}>
              <span className={styles.priceAmount}>$49.90</span>
              <span className={styles.priceCadence}>beta</span>
            </div>
            <p className={styles.priceBlurb}>The product calibration layer around RangeClarity.</p>
            <ul className={styles.featList}>
              <li>Everything in Standard Beta</li>
              <li>Sample Report Card Pack</li>
              <li>Founder Calibration Notes</li>
              <li>Priority beta feedback review</li>
              <li>Deeper setup guidance</li>
              <li>Earlier product iteration notes</li>
            </ul>
            <a className={`${styles.btn} ${styles.priceCta}`} href="/beta?plan=pro_beta_49">
              Get Extended Beta
            </a>
          </div>
        </div>
        <p className={styles.accessStrip}>
          Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after
          payment confirmation and review. Free Preview does not include live chart access.
        </p>
      </section>

      {/* 8 — FAQ */}
      <section className={`${styles.container} ${styles.section}`} id="faq">
        <span className={styles.eyebrow}>FAQ</span>
        <h2 className={styles.h2}>Plain answers.</h2>
        <div className={styles.faqList}>
          {FAQS.map((f) => (
            <details className={styles.faq} key={f.q}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 9 — Final CTA */}
      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.finalCta}>
          <FoxSeal className={styles.finalSeal} size={40} />
          <h2 className={styles.h2}>Spend attention like it&rsquo;s scarce.</h2>
          <div className={styles.ctaRow}>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href="/beta?plan=beta_29">
              Get Beta Access
            </a>
            <a className={styles.btn} href="/beta/free-access">
              See Free Preview
            </a>
          </div>
          <p className={styles.microNote}>
            Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after
            payment confirmation and review.
          </p>
        </div>
      </section>

      <footer className={`${styles.container} ${styles.footer}`}>
        <div className={styles.footerRow}>
          <div>© {new Date().getFullYear()} RangeClarity · Simple chart. Complex engine.</div>
          <div className={styles.footerLinks}>
            <Link href="/beta/faq">FAQ</Link>
            <Link href="/beta/disclaimer">Disclaimer</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/beta/feedback">Feedback</Link>
          </div>
        </div>
        <p className={styles.footNote}>
          RangeClarity is an educational market-structure tool.
          It does not provide financial, investment, or trading advice, and it makes no performance
          promises. Markets carry risk; decisions and outcomes are your own. RangeClarity runs on
          TradingView and is not affiliated with or endorsed by TradingView.
        </p>
      </footer>
    </main>
  );
}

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

const X_URL = "https://x.com/GetRangeClarity";

/** Simple X glyph — two clean strokes in the house line style. */
function XGlyph({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 4 L20 20 M20 4 L4 20" stroke="currentColor" strokeWidth="2.4" strokeLinecap="square" />
    </svg>
  );
}

/** Beta Desk glyph — quiet console mark with fox-eye dots. No brand mimicry. */
function DeskGlyph({ size = 18, eyeColor }: { size?: number; eyeColor?: string }) {
  const eyes = eyeColor ?? "var(--gAmber, #E8A13D)";
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 21 h8" stroke="currentColor" strokeWidth="2" />
      <path d="M8.6 10.4 l1.8 1.8 -1.8 1.8 -1.8 -1.8 Z" fill={eyes} />
      <path d="M15.4 10.4 l1.8 1.8 -1.8 1.8 -1.8 -1.8 Z" fill={eyes} />
    </svg>
  );
}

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

      {/* 2 — Anatomy of a RangeClarity verdict */}
      <section className={`${styles.container} ${styles.section}`} id="output">
        <span className={styles.eyebrow}>Anatomy of a verdict</span>
        <h2 className={styles.h2}>Every verdict comes with a reason.</h2>
        <p className={styles.lead}>
          RangeClarity does not stop at SKIP / WATCH / CLEAR. Every output includes the blocker,
          the phase, and whether the move is already too stretched to study.
        </p>
        <div className={styles.anatStage}>
          {/* left — the product output, numbered */}
          <div className={`${styles.card} ${styles.anatCard}`}>
            <div className={styles.cardHead}>
              <span>RangeClarity Report Card</span>
              <span className={styles.watchTag}>WATCH</span>
            </div>
            <div className={styles.anatRow}>
              <span className={styles.anatNum}>01</span>
              <span className={styles.cardKey}>State</span>
              <span className={`${styles.cardVal} ${styles.cardValWatch}`}>WATCH</span>
            </div>
            <div className={styles.anatRow}>
              <span className={styles.anatNum}>02</span>
              <span className={styles.cardKey}>Missing Piece</span>
              <span className={styles.cardVal}>Participation unresolved</span>
            </div>
            <div className={styles.anatRow}>
              <span className={styles.anatNum}>03</span>
              <span className={styles.cardKey}>Phase</span>
              <span className={styles.cardVal}>Base reclaim</span>
            </div>
            <div className={styles.anatRow}>
              <span className={styles.anatNum}>04</span>
              <span className={styles.cardKey}>Chase</span>
              <span className={styles.cardVal}>Elevated</span>
            </div>
            <FoxSeal className={styles.cardStamp} size={30} />
          </div>

          {/* right — why each line matters */}
          <div className={styles.anatCallouts}>
            <div className={styles.anatCallout}>
              <span className={styles.anatNum}>01</span>
              <div>
                <span className={styles.anatCalloutTitle}>State</span>
                <p>The attention verdict. Should this chart even stay on your screen?</p>
              </div>
            </div>
            <div className={styles.anatCallout}>
              <span className={styles.anatNum}>02</span>
              <div>
                <span className={styles.anatCalloutTitle}>Missing Piece</span>
                <p>The blocker. Why clarity is not higher yet.</p>
              </div>
            </div>
            <div className={styles.anatCallout}>
              <span className={styles.anatNum}>03</span>
              <div>
                <span className={styles.anatCalloutTitle}>Phase</span>
                <p>The structure context. Where the chart is in its current development.</p>
              </div>
            </div>
            <div className={styles.anatCallout}>
              <span className={styles.anatNum}>04</span>
              <div>
                <span className={styles.anatCalloutTitle}>Chase</span>
                <p>The timing warning. Is the move already stretched?</p>
              </div>
            </div>
          </div>
        </div>
        <p className={styles.calloutBar}>
          No instruction. No entry. No target. Just the reason behind the verdict.
        </p>
      </section>

      {/* 3 — 10-chart recap */}
      <section className={`${styles.container} ${styles.section}`} id="ten">
        <span className={styles.eyebrow}>The 10-chart scan</span>
        <h2 className={styles.h2}>Ten in. Seven rejected. Two watched. One clear.</h2>
        <p className={styles.lead}>
          RangeClarity rejects weak attention first. CLEAR is rare by design &mdash; and some
          scans produce none.
        </p>
        <div
          className={styles.scanGroups}
          role="img"
          aria-label="One scan result, grouped: seven SKIP rejected, two WATCH under review, one rare CLEAR"
        >
          <div className={styles.scanGroup}>
            <div className={styles.scanGroupHead}>
              <b>SKIP &times; 7</b>
              <span>Rejected</span>
            </div>
            <div className={styles.scanPills}>
              {Array.from({ length: 7 }).map((_, i) => (
                <span className={styles.pillSkip} key={`s${i}`}>SKIP</span>
              ))}
            </div>
            <p className={styles.scanGroupCaption}>Rejected before focus is spent.</p>
          </div>

          <div className={`${styles.scanGroup} ${styles.scanGroupWatch}`}>
            <div className={styles.scanGroupHead}>
              <b>WATCH &times; 2</b>
              <span>Under review</span>
            </div>
            <div className={styles.scanPills}>
              <span className={styles.pillWatch}>WATCH</span>
              <span className={styles.pillWatch}>WATCH</span>
            </div>
            <p className={styles.scanGroupCaption}>Structure forming, missing piece attached.</p>
          </div>

          <div className={`${styles.scanGroup} ${styles.scanGroupClear}`}>
            <div className={styles.scanGroupHead}>
              <b>CLEAR &times; 1</b>
              <span>Rare</span>
            </div>
            <div className={styles.scanPills}>
              <span className={styles.pillClear}>CLEAR</span>
            </div>
            <p className={styles.scanGroupCaption}>Rare attention pass, not an instruction.</p>
          </div>
        </div>
        <p className={styles.microNote}>
          Illustrative chart-state examples only. Not trading recommendations.
        </p>
      </section>

      {/* 4 — Noise vs triage: noise → compression → clarity.
          Deliberately distinct from the hero (no queue, no beat, no verdict list). */}
      <section className={`${styles.container} ${styles.section}`}>
        <span className={styles.eyebrow}>Noise vs triage</span>
        <h2 className={styles.h2}>Most tools add. The gate subtracts.</h2>
        <p className={styles.lead}>
          RangeClarity removes chart noise until only the attention decision remains.
        </p>
        <div className={styles.compareStage}>
          {/* left — the noisy chart */}
          <div className={styles.noisyPanel}>
            <span className={styles.compareTitle}>The noisy chart</span>
            <div className={styles.noisyChart} aria-hidden="true">
              <svg viewBox="0 0 220 150" preserveAspectRatio="none" className={styles.noisySvg}>
                {/* subtle grid */}
                <g className={styles.nGrid}>
                  <line x1="0" y1="28" x2="220" y2="28" />
                  <line x1="0" y1="56" x2="220" y2="56" />
                  <line x1="0" y1="84" x2="220" y2="84" />
                  <line x1="44" y1="0" x2="44" y2="108" />
                  <line x1="88" y1="0" x2="88" y2="108" />
                  <line x1="132" y1="0" x2="132" y2="108" />
                  <line x1="176" y1="0" x2="176" y2="108" />
                </g>
                {/* muted shaded zone with dashed range edges */}
                <rect x="0" y="34" width="220" height="24" className={styles.nZone} />
                <line x1="0" y1="34" x2="220" y2="34" className={styles.nLevel} />
                <line x1="0" y1="58" x2="220" y2="58" className={styles.nLevel} />
                {/* one main price path */}
                <polyline
                  points="0,74 20,66 36,78 54,58 72,68 92,48 110,60 128,44 148,54 166,40 188,50 220,42"
                  className={styles.nMain}
                />
                {/* semi-transparent overlay lines */}
                <polyline points="0,84 28,78 56,86 86,72 116,80 148,66 182,74 220,64" className={styles.nLineB} />
                <polyline points="0,60 34,66 68,52 102,62 138,46 174,56 220,38" className={styles.nLineB} />
                <polyline points="0,50 44,58 92,42 140,52 220,30" className={styles.nLineC} />
                {/* oscillator strip */}
                <line x1="0" y1="112" x2="220" y2="112" className={styles.nOscSep} />
                <line x1="0" y1="131" x2="220" y2="131" className={styles.nOscMid} />
                <polyline
                  points="0,136 18,124 34,140 52,120 70,132 90,118 108,138 128,124 146,134 164,120 184,136 202,126 220,132"
                  className={styles.nOsc}
                />
              </svg>
              <span className={styles.nChip} style={{ left: "3%", top: "6%" }}>RSI</span>
              <span className={styles.nChip} style={{ left: "27%", top: "12%", transform: "rotate(-2deg)" }}>MACD</span>
              <span className={styles.nChip} style={{ left: "58%", top: "5%" }}>VWAP</span>
              <span className={styles.nChip} style={{ left: "82%", top: "14%", transform: "rotate(2deg)" }}>Alert</span>
              <span className={styles.nChip} style={{ left: "8%", top: "36%", transform: "rotate(1deg)" }}>Trendline</span>
              <span className={styles.nChip} style={{ left: "46%", top: "30%" }}>Pattern?</span>
              <span className={styles.nChip} style={{ left: "66%", top: "42%", transform: "rotate(-3deg)" }}>Volume Spike</span>
              <span className={styles.nChip} style={{ left: "16%", top: "58%", transform: "rotate(-1deg)" }}>Breakout?</span>
              <span className={styles.nChip} style={{ left: "52%", top: "62%" }}>Reversal?</span>
              <span className={styles.nChip} style={{ left: "79%", top: "58%", transform: "rotate(2deg)" }}>Maybe</span>
            </div>
            <div className={styles.noisyAlerts} aria-hidden="true">
              <span>&bull; alert: crossover detected (again)</span>
              <span>&bull; alert: pattern maybe forming</span>
            </div>
            <p className={styles.metricRow} aria-label="12 overlays, 4 alerts, 0 decision">
              <b>12</b> overlays <i>&middot;</i> <b>4</b> alerts <i>&middot;</i> <b>0</b> decision
            </p>
            <p className={styles.noisyCaption}>
              More overlays. More alerts. More maybes.
              <em>No reason attached.</em>
            </p>
          </div>

          {/* middle — the filter core */}
          <div className={styles.filterCore} aria-label="RangeClarity filter: structure, location, chase risk">
            <span className={styles.filterTitle}>RangeClarity filter</span>
            <svg viewBox="0 0 48 24" className={styles.filterConverge} aria-hidden="true">
              <path d="M3 3 L24 22" />
              <path d="M14 2 L24 22" />
              <path d="M34 2 L24 22" />
              <path d="M45 4 L24 22" />
            </svg>
            <span className={styles.filterLine} aria-hidden="true" />
            <ul className={styles.filterChecks}>
              <li>Structure</li>
              <li>Location</li>
              <li>Chase risk</li>
            </ul>
            <p className={styles.filterNote}>
              <b>Structure first.</b>
              Weak pieces cap the score.
              <br />
              Permission, not prediction.
            </p>
          </div>

          {/* right — one attention output */}
          <div className={styles.outputCard}>
            <span className={styles.compareTitle}>One attention output</span>
            <div className={styles.outRows}>
              <div className={styles.outRow}><span>State</span><b className={styles.outWatch}>WATCH</b></div>
              <div className={styles.outRow}><span>Missing Piece</span><b>Participation</b></div>
              <div className={`${styles.outRow} ${styles.outRowWide}`}><span>Reason</span><b>Structure forming, not confirmed.</b></div>
              <div className={styles.outRow}><span>Chase</span><b>Elevated</b></div>
              <div className={styles.outRow}><span>Instruction</span><b>None</b></div>
            </div>
            <div className={styles.outStates} aria-hidden="true">
              <span className={styles.stSkip}>SKIP</span>
              <span className={styles.stWatch}>WATCH</span>
              <span className={styles.stClear}>CLEAR</span>
            </div>
            <p className={`${styles.metricRow} ${styles.metricRowOut}`} aria-label="1 verdict, 1 reason, 0 commands">
              <b>1</b> verdict <i>&middot;</i> <b>1</b> reason <i>&middot;</i> <b>0</b> commands
            </p>
            <p className={styles.outFoot}>Context, never commands.</p>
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

      {/* 6.5 — The Beta Access Pack: premium deliverable cards */}
      <section className={`${styles.container} ${styles.section}`} id="materials">
        <span className={styles.eyebrow}>The Beta Access Pack</span>
        <h2 className={styles.h2}>What you receive after beta access.</h2>
        <p className={styles.lead}>
          Built to help you understand the attention filter — not to give signals, calls, or
          trade ideas.
        </p>
        <div className={styles.artifactGrid}>
          <div className={styles.artifact}>
            <span className={styles.artifactKicker}>Standard</span>
            <h3 className={styles.artifactTitle}>10-Chart Attention Journal</h3>
            <p className={styles.artifactIntro}>
              A simple practice sheet for reviewing charts through SKIP / WATCH / CLEAR before
              taking them seriously.
            </p>
            <ul className={styles.packList}>
              <li>Reject weak structure faster</li>
              <li>Track what made a chart unclear</li>
              <li>Build discipline around attention, not action</li>
            </ul>
          </div>

          <div className={styles.artifact}>
            <span className={styles.artifactKicker}>Extended</span>
            <h3 className={styles.artifactTitle}>Sample Report Card Pack</h3>
            <p className={styles.artifactIntro}>
              Example RangeClarity readings that show why a chart was labeled SKIP, WATCH, or
              CLEAR.
            </p>
            <ul className={styles.packList}>
              <li>Missing Piece</li>
              <li>Phase</li>
              <li>Chase risk</li>
              <li>Interpretation notes</li>
            </ul>
          </div>

          <div className={styles.artifact}>
            <span className={styles.artifactKicker}>Extended</span>
            <h3 className={styles.artifactTitle}>Founder Calibration Notes</h3>
            <p className={styles.artifactIntro}>
              Short notes explaining how RangeClarity interprets clarity during beta.
            </p>
            <ul className={styles.packList}>
              <li>What the product treats as noise</li>
              <li>Why CLEAR stays rare</li>
              <li>How the attention filter is being sharpened</li>
            </ul>
          </div>
        </div>
        <p className={styles.calloutBar}>
          Product calibration only. No signals, market calls, entries, exits, targets, or
          financial advice.
        </p>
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
              <li className={styles.featOff}>No Private Beta Desk access</li>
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
              <li className={styles.deskFeat}>
                <span className={styles.deskIco}><DeskGlyph size={15} eyeColor="#8d87c9" /></span>
                Private Beta Desk access after review
              </li>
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
              <li className={styles.deskFeat}>
                <span className={styles.deskIco}><DeskGlyph size={15} eyeColor="#8d87c9" /></span>
                Private Beta Desk access + priority feedback review
              </li>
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

      {/* Connect — compact, secondary to the beta CTA */}
      <section className={`${styles.container} ${styles.section}`}>
        <span className={styles.eyebrow}>Connect</span>
        <div className={styles.connectGrid}>
          <a
            className={styles.connectCard}
            href={X_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span className={styles.connectIcon}><XGlyph /></span>
            <span>
              <span className={styles.connectTitle}>Follow the build on X</span>
              <span className={styles.connectCopy}>
                Product updates, release notes, and RangeClarity thinking.
              </span>
            </span>
          </a>
          <div className={styles.connectCard}>
            <span className={styles.connectIcon}><DeskGlyph /></span>
            <span>
              <span className={styles.connectTitle}>Private Beta Desk</span>
              <span className={styles.connectCopy}>
                Paid beta members may receive access after payment confirmation and manual
                review. Used for onboarding, setup help, product feedback, and calibration
                examples.
              </span>
              <span className={styles.connectNote}>
                Not a signal room. No market calls. No trade ideas.
              </span>
            </span>
          </div>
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

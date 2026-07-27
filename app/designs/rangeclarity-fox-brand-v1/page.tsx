import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./foxBrandHero.module.css";

/* ============================================================
   RangeClarity homepage — final redesign execution.
   Direction E (attention-test master structure: hero leads with
   "Most charts do not deserve attention today." + 10-chart scan)
   under Direction A (Terminal Authority: dry 1px #1E2330 borders,
   radius 0-4px, mono HUD labels, no glow).
   Business truth: Standard Beta $29.90 / Extended Beta $49.90,
   hosted Lemon Squeezy checkout, manual TradingView access after
   payment confirmation and review. Free Preview = preview only.
   Teal = conversion. Amber = WATCH state only. No Pro Limiter in
   hero. Served at "/" via the app/page.tsx re-export.
   ============================================================ */

export const metadata: Metadata = {
  title: "RangeClarity — Chart triage for TradingView",
  description:
    "Most charts do not deserve attention today. RangeClarity is a chart-triage layer for TradingView — one verdict per chart, with the reason attached. Attention context, never trade instructions.",
};

/* Hero scan sample: 7 SKIP · 2 WATCH · 1 CLEAR — CLEAR stays rare and
   resolves last (the clarity moment). Delays drive the CSS stagger;
   reduced-motion users see the resolved state immediately. */
type ScanState = "SKIP" | "WATCH" | "CLEAR";
const SCAN: { symbol: string; tf: string; state: ScanState; delay: number }[] = [
  { symbol: "ETHUSD", tf: "1H", state: "SKIP", delay: 0.45 },
  { symbol: "SOLUSD", tf: "4H", state: "WATCH", delay: 0.61 },
  { symbol: "AAPL", tf: "1D", state: "SKIP", delay: 0.77 },
  { symbol: "EURUSD", tf: "15M", state: "SKIP", delay: 0.93 },
  { symbol: "BTCUSD", tf: "4H", state: "WATCH", delay: 1.09 },
  { symbol: "NVDA", tf: "1D", state: "SKIP", delay: 1.25 },
  { symbol: "SPX500", tf: "1D", state: "CLEAR", delay: 2.35 },
  { symbol: "GBPJPY", tf: "4H", state: "SKIP", delay: 1.41 },
  { symbol: "TSLA", tf: "1D", state: "SKIP", delay: 1.57 },
  { symbol: "DOGEUSD", tf: "1H", state: "SKIP", delay: 1.73 },
];

const TEST_CHARTS: { symbol: string; tf: string; state: string; reason: string; watch?: boolean }[] = [
  { symbol: "ETHUSD", tf: "1H", state: "SKIP", reason: "thin volume" },
  { symbol: "SOLUSD", tf: "4H", state: "WATCH", reason: "range reclaim", watch: true },
  { symbol: "AAPL", tf: "1D", state: "SKIP", reason: "mid-range" },
  { symbol: "EURUSD", tf: "15M", state: "SKIP", reason: "no structure" },
  { symbol: "BTCUSD", tf: "4H", state: "WATCH", reason: "volume returning", watch: true },
  { symbol: "NVDA", tf: "1D", state: "SKIP", reason: "extended" },
  { symbol: "XAUUSD", tf: "1H", state: "SKIP", reason: "chop" },
  { symbol: "GBPJPY", tf: "4H", state: "SKIP", reason: "late chase" },
  { symbol: "TSLA", tf: "1D", state: "SKIP", reason: "no level" },
  { symbol: "DOGEUSD", tf: "1H", state: "SKIP", reason: "noise" },
];

const FAQS: { q: string; a: React.ReactNode }[] = [
  {
    q: "Is this a signal service?",
    a: "No. RangeClarity never issues buy or sell signals, alerts to act on, or trade calls. It reads the structure already on a chart and tells you whether that chart deserves attention — with the reason attached.",
  },
  {
    q: "Does it tell me when to buy or sell?",
    a: "Never. It gives attention context — no entries, no exits, no targets, no predictions. Every decision stays yours.",
  },
  {
    q: "What is RC Score?",
    a: "A read of how structurally clear a chart is right now. It is permission, not prediction — a high score means the chart has earned a closer look, not that anything will happen next. High scores are rare by design.",
  },
  {
    q: "What do SKIP, WATCH, and CLEAR mean?",
    a: "Attention states. SKIP: the chart has not earned focus, and you see why. WATCH: one condition away — the Missing Piece names it. CLEAR: rare, structurally clean. States describe attention, never action.",
  },
  {
    q: "What happens after payment?",
    a: "In order: you register with your exact TradingView username, complete the hosted Lemon Squeezy checkout, the payment is confirmed, TradingView access is reviewed and granted manually (typically within 24–48 hours during beta), and your setup instructions arrive by email.",
  },
  {
    q: "Is TradingView access instant?",
    a: "No. Access is granted manually after payment confirmation and review. Manual review is intentional during beta — it keeps activation deliberate and accountable.",
  },
  {
    q: "How do I submit my TradingView username?",
    a: "It is part of beta registration. Spelling and capitalisation matter: invite-only access is granted to that exact username.",
  },
  {
    q: "What does beta include?",
    a: "Standard Beta ($29.90) is core access to the invite-only RangeClarity indicator on TradingView. Extended Beta ($49.90) adds priority beta feedback, deeper setup guidance, and earlier iteration notes.",
  },
  {
    q: "What does Free Preview include?",
    a: "A feel for the read: docs and sample Report Cards, plus product updates. It is preview and lead capture only — no live TradingView access, no invite-only indicator access.",
  },
  {
    q: "Is this financial advice?",
    a: "No. RangeClarity is an educational market-structure tool. It does not provide financial, investment, or trading advice, and it makes no performance promises. Markets carry risk; outcomes are your own.",
  },
  {
    q: "How do I give feedback?",
    a: (
      <>
        Through the beta feedback page — <Link href="/beta/feedback">share feedback here</Link>.
        The beta exists to collect it.
      </>
    ),
  },
];

function ReportCard({ verdict = false }: { verdict?: boolean }) {
  return (
    <div className={verdict ? `${styles.card} ${styles.verdictCard}` : styles.card}>
      <div className={styles.cardHead}>
        <span>{verdict ? "Scan output · BTCUSD · 4H" : "RangeClarity · Report Card"}</span>
        <span className={styles.watchChip}>WATCH</span>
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
        <span className={styles.cardVal}>Breakout Watch</span>
      </div>
      <div className={styles.cardRow}>
        <span className={styles.cardKey}>Chase</span>
        <span className={styles.cardVal}>Medium</span>
      </div>
    </div>
  );
}

export default function RangeClarityHomePage() {
  return (
    <main className={styles.page}>
      <header className={styles.nav}>
        <div className={styles.navInner}>
          <Link className={styles.brand} href="/" aria-label="RangeClarity home">
            <Image
              className={styles.brandBadge}
              src="/brand/fox-badge.png"
              alt=""
              aria-hidden="true"
              width={28}
              height={28}
            />
            RangeClarity
          </Link>
          <nav className={styles.navLinks} aria-label="Primary navigation">
            <a href="#test">The test</a>
            <a href="#access">Access</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <a className={styles.navCta} href="/beta?plan=beta_29">
              <span className={styles.kbd} aria-hidden="true">
                CMD+B
              </span>
              Get Beta Access
            </a>
          </nav>
        </div>
      </header>

      {/* Hero — Direction E: the attention scan leads */}
      <section className={`${styles.container} ${styles.hero}`}>
        <div className={styles.heroGrid}>
          <div>
            <span className={styles.statusPill}>RC Score · permission, not prediction</span>
            <h1 className={styles.h1}>Most charts do not deserve attention today.</h1>
            <p className={styles.heroLead}>
              RangeClarity filters charts by structure, shows what is missing, and helps decide
              what deserves attention — without calling trades.
            </p>
            <div className={styles.ctaRow}>
              <a className={`${styles.btn} ${styles.btnPrimary}`} href="/beta?plan=beta_29">
                <span className={styles.kbd} aria-hidden="true">
                  CMD+B
                </span>
                Get Beta Access
              </a>
              <a className={styles.btn} href="/beta/free-access">
                <span className={styles.kbdGhost} aria-hidden="true">
                  PREVIEW
                </span>
                See Free Preview
              </a>
            </div>
            <p className={styles.microNote}>
              Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after
              payment confirmation and review.
            </p>
          </div>

          <div className={styles.heroRight}>
            <div className={styles.scanPanel}>
              <span className={styles.scanBeam} aria-hidden="true" />
              <div className={styles.scanHead}>
                <b>Attention scan · 10 charts</b>
                <span>7 SKIP · 2 WATCH · 1 CLEAR</span>
              </div>
              <div className={styles.scanGrid}>
                {SCAN.map((c) => (
                  <div
                    className={
                      c.state === "CLEAR" ? `${styles.scanItem} ${styles.scanItemClear}` : styles.scanItem
                    }
                    style={{ "--d": `${c.delay}s` } as React.CSSProperties}
                    key={c.symbol}
                  >
                    <div>
                      <span className={styles.scanSym}>{c.symbol}</span>
                      <span className={styles.scanStatus}>
                        <span className={styles.scanPending} aria-hidden="true">
                          ···
                        </span>
                        <span
                          className={
                            c.state === "WATCH"
                              ? `${styles.scanState} ${styles.scanStateWatch}`
                              : c.state === "CLEAR"
                                ? `${styles.scanState} ${styles.scanStateClear}`
                                : styles.scanState
                          }
                        >
                          {c.state}
                        </span>
                      </span>
                    </div>
                    <span className={styles.scanTf}>{c.tf}</span>
                  </div>
                ))}
              </div>
              <div className={styles.scanFoot}>
                <span>noise rejected · 7 of 10</span>
                <span className={styles.scanSeal}>
                  <Image src="/brand/fox-badge.png" alt="" aria-hidden="true" width={16} height={16} />
                  RC structure engine
                </span>
              </div>
            </div>
            <div className={styles.verdictRise}>
              <ReportCard verdict />
            </div>
          </div>
        </div>
      </section>

      {/* Product proof — the Report Card */}
      <section className={`${styles.container} ${styles.section}`} id="read">
        <span className={styles.eyebrow}>Product proof — the Report Card</span>
        <h2 className={styles.h2}>One read. Four lines.</h2>
        <p className={styles.lead}>
          The chart either earns attention or it does not. RangeClarity gives the reason attached
          — not a call, a classification.
        </p>
        <div className={styles.proofGrid}>
          <ReportCard />
          <div className={styles.defList}>
            <div className={styles.defItem}>
              <span className={styles.defKey}>State</span>
              <p>SKIP / WATCH / CLEAR — the verdict for this chart right now.</p>
            </div>
            <div className={styles.defItem}>
              <span className={styles.defKey}>Missing Piece</span>
              <p>The structural blocker preventing higher clarity.</p>
            </div>
            <div className={styles.defItem}>
              <span className={styles.defKey}>Phase</span>
              <p>The current structural phase the chart is moving through.</p>
            </div>
            <div className={styles.defItem}>
              <span className={styles.defKey}>Chase</span>
              <p>Whether the chart is too extended, or still clean enough to study.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 10-chart attention test */}
      <section className={`${styles.container} ${styles.section}`} id="test">
        <span className={styles.eyebrow}>The 10-chart attention test</span>
        <h2 className={styles.h2}>Ten charts. One scan. Most do not earn a second look.</h2>
        <p className={styles.lead}>
          RangeClarity says so — with the reason attached. Its value is that it says no, often.
        </p>
        <div className={styles.testGrid}>
          {TEST_CHARTS.map((c) => (
            <div className={styles.testCard} key={c.symbol}>
              <div className={styles.testTop}>
                <span className={styles.testSymbol}>{c.symbol}</span>
                <span className={styles.testTf}>{c.tf}</span>
              </div>
              <span
                className={c.watch ? `${styles.testState} ${styles.testStateWatch}` : styles.testState}
              >
                {c.state}
              </span>
              <span className={styles.testReason}>{c.reason}</span>
            </div>
          ))}
        </div>
        <p className={styles.microNote}>
          Illustrative chart-state examples only. Not trading recommendations.
        </p>
      </section>

      {/* Noise vs clarity */}
      <section className={`${styles.container} ${styles.section}`}>
        <span className={styles.eyebrow}>Noise vs clarity</span>
        <h2 className={styles.h2}>More indicators. Less judgment. Or one verdict, with a reason.</h2>
        <div className={styles.compareGrid}>
          <div className={styles.comparePanel}>
            <span className={styles.compareTitle}>The usual scanner</span>
            <ul className={styles.noiseList}>
              <li>40 alerts before lunch</li>
              <li>BUY · SELL · BUY · SELL</li>
              <li>every candle treated as urgent</li>
              <li>confidence you never asked for</li>
              <li>no reason attached to anything</li>
              <li>more indicators, less judgment</li>
            </ul>
          </div>
          <div className={`${styles.comparePanel} ${styles.comparePanelUs}`}>
            <span className={styles.compareTitle}>RangeClarity</span>
            <ul className={styles.clarityList}>
              <li>One verdict per chart.</li>
              <li>A reason attached, every time.</li>
              <li>Silence when nothing matters.</li>
              <li>Context, never commands.</li>
              <li>Structure before attention.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* No-signals doctrine */}
      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.doctrine}>
          <span className={styles.eyebrow}>The no-signals doctrine</span>
          <ul className={styles.doctrineChips}>
            <li>No entries</li>
            <li>No exits</li>
            <li>No targets</li>
            <li>No predictions</li>
            <li>No win-rate claims</li>
            <li>No profit promises</li>
          </ul>
          <p className={styles.doctrineLine}>
            RC Score is <em>permission</em>, not <s>prediction</s>.
          </p>
        </div>
      </section>

      {/* Access pipeline */}
      <section className={`${styles.container} ${styles.section}`} id="access">
        <span className={styles.eyebrow}>How access works</span>
        <h2 className={styles.h2}>Manual access, by design.</h2>
        <p className={styles.lead}>
          Access is not instant. Manual review is intentional during beta — it keeps activation
          deliberate and accountable.
        </p>
        <div className={styles.accessList}>
          {[
            "Choose beta tier.",
            "Submit exact TradingView username.",
            "Complete hosted Lemon Squeezy checkout.",
            "Payment is confirmed.",
            "TradingView access is reviewed and granted manually.",
            "Setup instructions are sent.",
          ].map((step, i) => (
            <div className={styles.accessRow} key={step}>
              <span className={styles.accessNum}>{String(i + 1).padStart(2, "0")}</span>
              <p>{step}</p>
            </div>
          ))}
        </div>
        <p className={styles.calloutBar}>
          Checkout is hosted by Lemon Squeezy. TradingView access is granted manually after
          payment confirmation and review — typically within 24–48 hours during beta.
        </p>
      </section>

      {/* Pricing */}
      <section className={`${styles.container} ${styles.section}`} id="pricing">
        <span className={styles.eyebrow}>Paid beta offer</span>
        <h2 className={styles.h2}>Beta access, priced plainly.</h2>
        <div className={styles.priceGrid}>
          <div className={styles.priceCard}>
            <div className={styles.planHead}>
              <span className={styles.planName}>Free Preview</span>
            </div>
            <div className={styles.price}>
              <span className={styles.priceAmount}>$0</span>
              <span className={styles.priceCadence}>preview only</span>
            </div>
            <p className={styles.priceBlurb}>See the product and follow updates.</p>
            <ul className={styles.featList}>
              <li>Preview &amp; product updates</li>
              <li className={styles.featOff}>No live TradingView access</li>
              <li className={styles.featOff}>No invite-only indicator access</li>
            </ul>
            <a className={`${styles.btn} ${styles.priceCta}`} href="/beta/free-access">
              <span className={styles.kbdGhost} aria-hidden="true">
                PREVIEW
              </span>
              See Free Preview
            </a>
          </div>

          <div className={`${styles.priceCard} ${styles.priceCardFeatured}`}>
            <div className={styles.planHead}>
              <span className={styles.planName}>Standard Beta</span>
              <span className={styles.planBadge}>Core</span>
            </div>
            <div className={styles.price}>
              <span className={styles.priceAmount}>$29.90</span>
              <span className={styles.priceCadence}>beta</span>
            </div>
            <p className={styles.priceBlurb}>Core RC-1 beta, activated manually.</p>
            <ul className={styles.featList}>
              <li>Core RC-1 beta access</li>
              <li>Hosted Lemon Squeezy checkout</li>
              <li>Manual TradingView access after review</li>
            </ul>
            <a
              className={`${styles.btn} ${styles.btnPrimary} ${styles.priceCta}`}
              href="/beta?plan=beta_29"
            >
              <span className={styles.kbd} aria-hidden="true">
                CMD+B
              </span>
              Get Beta Access
            </a>
          </div>

          <div className={styles.priceCard}>
            <div className={styles.planHead}>
              <span className={styles.planName}>Extended Beta</span>
            </div>
            <div className={styles.price}>
              <span className={styles.priceAmount}>$49.90</span>
              <span className={styles.priceCadence}>beta</span>
            </div>
            <p className={styles.priceBlurb}>Everything in Standard, plus depth.</p>
            <ul className={styles.featList}>
              <li>Everything in Standard Beta</li>
              <li>Priority beta feedback</li>
              <li>Deeper setup guidance</li>
              <li>Earlier iteration notes</li>
            </ul>
            <a className={`${styles.btn} ${styles.priceCta}`} href="/beta?plan=pro_beta_49">
              Get Extended Beta
            </a>
          </div>
        </div>
        <p className={styles.calloutBar}>
          Free Preview does not include live TradingView access. Checkout is hosted by Lemon
          Squeezy; TradingView access is granted manually after payment confirmation and review.
        </p>
      </section>

      {/* Founder-led beta */}
      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.founderGrid}>
          <div>
            <span className={styles.eyebrow}>Founder-led beta</span>
            <h2 className={styles.h2}>Access is intentionally manual — for now.</h2>
            <p className={styles.lead}>
              During beta, access is intentionally manual. Early users help shape dashboard
              clarity, wording, and setup flow before wider release.
            </p>
            <p className={styles.microNote}>Feedback links open after the first beta cohort.</p>
          </div>
          <div className={styles.founderPanel}>
            <div className={styles.founderHead}>
              Founder note
              <span>beta · cohort 01</span>
            </div>
            <blockquote>
              &ldquo;I review every activation by hand right now. It is slower on purpose — it
              keeps the tool honest while the doctrine is still being shaped.&rdquo;
            </blockquote>
            <p className={styles.founderSig}>— Founder, RangeClarity</p>
          </div>
        </div>
      </section>

      {/* FAQ */}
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

      {/* Final CTA */}
      <section className={`${styles.container} ${styles.section}`}>
        <div className={styles.finalCta}>
          <span className={styles.eyebrow}>Private beta</span>
          <h2 className={styles.h2}>Ready to filter charts with more discipline?</h2>
          <div className={styles.ctaRow}>
            <a className={`${styles.btn} ${styles.btnPrimary}`} href="/beta?plan=beta_29">
              <span className={styles.kbd} aria-hidden="true">
                CMD+B
              </span>
              Get Beta Access
            </a>
            <a className={styles.btn} href="/beta/free-access">
              <span className={styles.kbdGhost} aria-hidden="true">
                PREVIEW
              </span>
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
          RangeClarity is an educational market-structure tool. It does not provide financial,
          investment, or trading advice, and it does not generate buy or sell signals, predictions,
          or performance promises. Markets carry risk; decisions and outcomes are your own.
          RangeClarity runs on TradingView and is not affiliated with or endorsed by TradingView.
        </p>
      </footer>
    </main>
  );
}

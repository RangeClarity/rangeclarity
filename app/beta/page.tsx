import type { Metadata } from "next";
import Link from "next/link";
import styles from "./beta.module.css";
import BetaSignupForm from "./BetaSignupForm";
import { PLAN_CONFIG, normalizePlan } from "@/lib/payments";
import { TRADINGVIEW_AFFILIATE_URL } from "@/lib/affiliate";

/* ============================================================
   /beta — the RangeClarity access desk.
   Nocturnal Market Intelligence / Clarity Gate world: near-black
   base, single amber fox-eye accent (via beta.module.css tokens),
   geometric fox seal (no illustrated fox), manual-access truth
   everywhere. Paid access = hosted Lemon Squeezy checkout →
   payment confirmation → manual review → TradingView grant.
   Free Preview = preview/updates lead capture only, no live
   TradingView access, no invite-only indicator access.
   ============================================================ */

export const metadata: Metadata = {
  title: "RangeClarity — Beta Access, Manually Granted",
  description:
    "RangeClarity is an invite-only TradingView clarity layer. Paid beta access is granted manually after hosted Lemon Squeezy checkout, payment confirmation, and review. Free Preview is preview only.",
  openGraph: {
    title: "RangeClarity — Beta Access, Manually Granted",
    description:
      "Choose your access path. Paid beta access is granted manually after payment confirmation and review. Free Preview is preview only — no live TradingView access.",
    url: "/beta",
    siteName: "RangeClarity",
    type: "website",
  },
};

/** Beta Desk glyph — quiet console mark, muted indigo. Not the Discord logo. */
function DeskGlyph({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="13" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 21 h8" stroke="currentColor" strokeWidth="2" />
      <path d="M8.6 10.4 l1.8 1.8 -1.8 1.8 -1.8 -1.8 Z" fill="currentColor" />
      <path d="M15.4 10.4 l1.8 1.8 -1.8 1.8 -1.8 -1.8 Z" fill="currentColor" />
    </svg>
  );
}

/** Minimal geometric fox seal — intelligence mark, not mascot. */
function FoxSeal({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M32 11 L15 4 L8 21 L14 35 L32 57 L50 35 L56 21 L49 4 Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="miter"
      />
      <path d="M22 32 L32 45 L42 32" stroke="currentColor" strokeWidth="2.4" />
      <path d="M23 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="var(--accent, #e8a13d)" />
      <path d="M41 21.8 l3.4 3.4 -3.4 3.4 -3.4 -3.4 Z" fill="var(--accent, #e8a13d)" />
    </svg>
  );
}

export default async function BetaAccessDesk({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const sp = await searchParams;
  const initialPlan = normalizePlan(sp.plan);
  const planList = (["free_preview", "beta_29", "pro_beta_49"] as const).map((id) => ({
    id,
    label: PLAN_CONFIG[id].label,
    price: PLAN_CONFIG[id].price,
    paid: PLAN_CONFIG[id].paid,
  }));
  const selectedCfg = PLAN_CONFIG[initialPlan];

  return (
    <div className={styles.wrap}>
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href="/" className={styles.brand}>
            <FoxSeal className={styles.sealGlyph} size={22} />
            RangeClarity <small>Beta</small>
          </Link>
          <nav className={styles.headerNav}>
            <a href="#paths">Access paths</a>
            <a href="#how">How it works</a>
            <a href="#faq">FAQ</a>
            <a href="#join" className={`${styles.btn} ${styles.btnPrimary}`}>Get Beta Access</a>
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {/* 1 — Access hero */}
        <section className={styles.hero} style={{ paddingBottom: "1.6rem" }}>
          <span className={styles.eyebrow}>Access desk &middot; manual grant</span>
          <h1 className={styles.h1} style={{ maxWidth: "16ch" }}>
            Beta access, <span className={styles.accent}>manually granted</span>.
          </h1>
          <p className={styles.heroSub} style={{ maxWidth: "56ch" }}>
            RangeClarity is an invite-only TradingView clarity layer. Paid beta access is granted
            manually after hosted Lemon Squeezy checkout, payment confirmation, and review. No
            instant access &mdash; a real person reviews every activation.
          </p>
          <div className={styles.ctaRow}>
            <a href="#join" className={`${styles.btn} ${styles.btnPrimary}`}>Get Beta Access</a>
            <a href="#paths" className={styles.btn}>Compare access paths</a>
          </div>
          <p className={styles.ctaNote}>
            Checkout is hosted by Lemon Squeezy &middot; TradingView access is granted manually
            after payment confirmation and review &middot; Free Preview is preview only.
          </p>
        </section>

        {/* 2 — Access path cards */}
        <section className={styles.section} id="paths">
          <span className={styles.eyebrow}>Compare paths</span>
          <h2 className={styles.h2}>What each path <span style={{ color: "var(--accent)" }}>includes</span></h2>
          <div className={styles.passGrid}>
            <div className={styles.pass}>
              <div className={styles.passHead}>
                <span className={styles.passName}>Free Preview</span>
              </div>
              <div className={styles.passPrice}>
                <span className={styles.passAmount}>$0</span>
                <span className={styles.passCadence}>preview only</span>
              </div>
              <p className={styles.passBlurb}>A feel for the read. Not live chart access.</p>
              <ul className={styles.passList}>
                <li>Preview notes</li>
                <li>Limited sample Report Card previews</li>
                <li>Product updates</li>
                <li>Lead capture only</li>
                <li className={styles.passOff}>No live TradingView access</li>
                <li className={styles.passOff}>No invite-only indicator access</li>
                <li className={styles.passOff}>No Private Beta Desk access</li>
                <li className={styles.passOff}>No checkout, no trial</li>
              </ul>
              <a href="/beta/free-access" className={`${styles.btn} ${styles.passCta}`}>
                See Free Preview
              </a>
            </div>

            <div className={`${styles.pass} ${styles.passFeatured}`}>
              <div className={styles.passHead}>
                <span className={styles.passName}>Standard Beta</span>
                <span className={styles.passTag}>Core</span>
              </div>
              <div className={styles.passPrice}>
                <span className={styles.passAmount}>$29.90</span>
                <span className={styles.passCadence}>beta</span>
              </div>
              <p className={styles.passBlurb}>
                Core beta access for traders who want a cleaner way to decide which charts
                deserve attention.
              </p>
              <ul className={styles.passList}>
                <li>TradingView beta access after payment confirmation and review</li>
                <li>Setup guide</li>
                <li>Beta Access Pack</li>
                <li>10-Chart Attention Journal</li>
                <li>SKIP / WATCH / CLEAR state orientation</li>
                <li className={styles.passDesk}>
                  <span className={styles.passDeskIco}><DeskGlyph /></span>
                  Private Beta Desk access after review
                </li>
              </ul>
              <a href="/beta?plan=beta_29#join" className={`${styles.btn} ${styles.btnPrimary} ${styles.passCta}`}>
                Get Standard Beta
              </a>
            </div>

            <div className={styles.pass}>
              <div className={styles.passHead}>
                <span className={styles.passName}>Extended Beta</span>
              </div>
              <div className={styles.passPrice}>
                <span className={styles.passAmount}>$49.90</span>
                <span className={styles.passCadence}>beta</span>
              </div>
              <p className={styles.passBlurb}>
                For beta users who want the product calibration layer around RangeClarity.
              </p>
              <ul className={styles.passList}>
                <li>Everything in Standard Beta</li>
                <li>Sample Report Card Pack</li>
                <li>Founder Calibration Notes</li>
                <li className={styles.passDesk}>
                  <span className={styles.passDeskIco}><DeskGlyph /></span>
                  Private Beta Desk access + priority feedback review
                </li>
                <li>Deeper setup guidance</li>
                <li>Earlier product iteration notes</li>
              </ul>
              <a href="/beta?plan=pro_beta_49#join" className={`${styles.btn} ${styles.passCta}`}>
                Get Extended Beta
              </a>
            </div>
          </div>
          <p className={styles.deskStrip}>
            Free Preview does not include live TradingView access. Paid TradingView access is
            granted manually only after Lemon Squeezy payment confirmation and review.
          </p>
          <p className={styles.deskStrip}>
            Founder Calibration Notes are product notes. They do not include market commentary,
            trade ideas, charts to follow, entries, exits, targets, or predictions.
          </p>
        </section>

        {/* 3 — How access works: 4-step manual pipeline */}
        <section className={styles.section} id="how">
          <span className={styles.eyebrow}>How access works</span>
          <h2 className={styles.h2}>Manual access, <span style={{ color: "var(--accent)" }}>by design</span></h2>
          <p className={styles.lead}>
            Access is not instant. Manual review is intentional during beta &mdash; it keeps
            activation deliberate and accountable.
          </p>
          <div className={styles.steps4}>
            <div className={styles.step}><div className={styles.stepNum}>01</div><h3>Username + intake</h3><p>Submit your access request with the exact TradingView username and requested beta context.</p></div>
            <div className={styles.step}><div className={styles.stepNum}>02</div><h3>Hosted checkout</h3><p>For a paid plan, complete payment through the existing Lemon Squeezy hosted checkout. Free Preview skips it.</p></div>
            <div className={styles.step}><div className={styles.stepNum}>03</div><h3>Payment confirmation + review</h3><p>Payment is confirmed and the access request is reviewed.</p></div>
            <div className={styles.step}><div className={styles.stepNum}>04</div><h3>Manual access + materials</h3><p>TradingView beta access is granted manually and the paid materials are delivered after review.</p></div>
          </div>
          <div className={styles.pay} style={{ marginTop: "1.6rem" }}>
            <div className={styles.payHead}>
              <div className={styles.kicker}>What you get after payment</div>
              <span className={`${styles.tag} ${styles.tagOk}`}>Manual review</span>
            </div>
            <p className={styles.payNote}>
              TradingView access is granted manually after payment confirmation and review,
              typically within 24&ndash;48 hours during beta.{" "}
              <b style={{ color: "var(--fg)" }}>Access is not instant or automatic.</b>
            </p>
            <ul className={styles.ul}>
              <li className={styles.payNote}>1. Payment confirmation and access review.</li>
              <li className={styles.payNote}>2. Manual TradingView grant to your exact username.</li>
              <li className={styles.payNote}>3. Access and setup instructions by email.</li>
              <li className={styles.payNote}>4. Standard materials &mdash; setup guide, Beta Access Pack, 10-Chart Attention Journal, and state orientation.</li>
              <li className={styles.payNote}>5. Private Beta Desk access after review.</li>
              <li className={styles.payNote}>6. Extended adds the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.</li>
            </ul>
          </div>
          <div className={styles.pay} style={{ marginTop: "1rem" }}>
            <div className={styles.payHead}>
              <div className={styles.kicker}>Private Beta Desk</div>
              <span className={`${styles.tag} ${styles.tagOk}`}>Paid beta</span>
            </div>
            <p className={styles.payNote}>
              Paid beta members receive access to the private RangeClarity Beta Desk after payment
              confirmation and manual review. Invitations are issued manually. It is used for
              onboarding, setup help, product feedback, and calibration examples. It has no public
              invite.
            </p>
            <p className={styles.payNote} style={{ fontFamily: "var(--mono)", fontSize: "0.68rem", letterSpacing: "0.1em", textTransform: "uppercase" }}>
              Not a signal room &middot; No market calls &middot; No trade ideas &middot; No charts to follow
            </p>
          </div>
        </section>

        {/* 4 — Intake form + access panel */}
        <section className={styles.section} id="join">
          <span className={styles.eyebrow}>Access intake</span>
          <h2 className={styles.h2}>Request your <span style={{ color: "var(--accent)" }}>access</span></h2>
          <p className={styles.lead}>
            You selected <b style={{ color: "var(--fg)" }}>{selectedCfg.label} ({selectedCfg.price})</b>.
            You can switch paths in the form &mdash; what each path includes is{" "}
            <a href="#paths" style={{ color: "var(--accent)" }}>compared above</a>.
          </p>
          <div className={styles.formWrap}>
            <BetaSignupForm initialPlan={initialPlan} plans={planList} />
            <div className={styles.pay}>
              <div className={styles.payHead}>
                <div className={styles.kicker}>Access desk</div>
                <span className={`${styles.tag} ${styles.tagOk}`}>Manual review</span>
              </div>
              <h3 style={{ marginTop: "0.5rem", fontSize: "1rem", fontWeight: 650 }}>
                Hosted checkout, human grant
              </h3>
              <p className={styles.payNote}>
                Paid plans ($29.90 / $49.90) open a secure checkout hosted by Lemon Squeezy right
                after you register. Payment confirmation is reviewed by a founder.
              </p>
              <p className={styles.payNote}>
                TradingView access is granted manually after payment confirmation and review,
                typically within 24&ndash;48 hours during beta. You&rsquo;ll receive setup and access
                instructions by email. The Free Preview skips checkout entirely and does not
                include live chart access.
              </p>
              <p className={styles.payNote} style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
                <FoxSeal size={18} className={styles.sealGlyph} /> Reviewed by hand. Typical access
                timing is 24&ndash;48 hours during beta.
              </p>
            </div>
          </div>
        </section>

        {/* 5 — New to TradingView */}
        <section className={styles.section} id="resources">
          <span className={styles.eyebrow}>TradingView</span>
          <h2 className={styles.h2}>New to <span style={{ color: "var(--accent)" }}>TradingView</span>?</h2>
          <p className={styles.lead}>
            RangeClarity lives inside TradingView as an invite-only indicator. You need a
            TradingView account to use it &mdash; the free tier is enough to start.
          </p>
          <div className={styles.resGrid}>
            <div className={styles.card}><div className={styles.kicker}>Step 1</div><h3>Create an account</h3>
              <p>A free TradingView account works to start.</p></div>
            <div className={styles.card}><div className={styles.kicker}>Step 2</div><h3>Copy your exact username</h3>
              <p>Spelling and capitalisation matter &mdash; paid access is granted to that exact username.</p></div>
            <div className={styles.card}><div className={styles.kicker}>Step 3</div><h3>Add the indicator</h3>
              <p>Once granted, RangeClarity appears under Indicators &rarr; Invite-only scripts.</p></div>
          </div>
          <p className={styles.deskStrip}>
            <a href={TRADINGVIEW_AFFILIATE_URL} target="_blank" rel="noopener noreferrer sponsored" style={{ color: "var(--accent)" }}>
              Open TradingView &rarr;
            </a>
            &nbsp;This may be an affiliate link. RangeClarity is not affiliated with or endorsed by
            TradingView. <Link href="/tradingview-setup" style={{ color: "var(--fg-dim)" }}>Full setup guide</Link>
          </p>
        </section>

        {/* 6 — FAQ */}
        <section className={styles.section} id="faq">
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.h2}>Plain <span style={{ color: "var(--accent)" }}>answers</span></h2>
          <div className={styles.faqList}>
            <details className={styles.faq}><summary>Do I get instant access?</summary>
              <p>No. Paid TradingView access is granted manually after Lemon Squeezy payment confirmation and review, typically within 24&ndash;48 hours during beta. Manual review is intentional: it keeps activation deliberate and accountable.</p></details>
            <details className={styles.faq}><summary>Does the Free Preview include the indicator?</summary>
              <p>No. Free Preview includes preview notes, limited sample Report Card previews, and product updates. It is lead capture only: no live TradingView access, invite-only indicator access, checkout, trial, or Private Beta Desk.</p></details>
            <details className={styles.faq}><summary>What happens after payment?</summary>
              <p>In order: you submit your TradingView username and intake, complete the hosted Lemon Squeezy checkout, payment is confirmed and the request is reviewed, then TradingView access is granted manually and the paid materials are delivered.</p></details>
            <details className={styles.faq}><summary>Why manual access?</summary>
              <p>Because false confidence is the enemy. During beta, a real person reviews every activation &mdash; it keeps setup quality high, keeps the access list honest, and keeps the feedback loop tight.</p></details>
            <details className={styles.faq}><summary>What is the difference between Standard and Extended?</summary>
              <p>Standard Beta ($29.90) is the complete core beta: TradingView beta access after payment confirmation and review, the setup guide, Beta Access Pack, 10-Chart Attention Journal, state orientation, and Private Beta Desk after review. Extended Beta ($49.90) includes everything in Standard plus the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes. The product logic is the same; the difference is service and calibration depth, not a market edge or outcome advantage.</p></details>
            <details className={styles.faq}><summary>What are Founder Calibration Notes?</summary>
              <p>Founder Calibration Notes explain how RangeClarity interprets chart clarity during beta: how SKIP, WATCH, and CLEAR are read, what the product treats as noise, and how the attention filter is being sharpened. These are product calibration notes, not market commentary, trade ideas, charts to follow, or trading advice.</p></details>
            <details className={styles.faq}><summary>Does RangeClarity give signals?</summary>
              <p>No. No signals, no targets, no predictions. RangeClarity reads market structure and answers one question &mdash; does this chart deserve attention? RC Score is permission, not prediction. Decisions stay yours.</p></details>
            <details className={styles.faq}><summary>Is this financial advice?</summary>
              <p>No. RangeClarity is an educational market-structure tool. It makes no performance promises. Markets carry risk; decisions and outcomes are your own.</p></details>
          </div>
          <div className={styles.disclaimer}>
            <strong>Disclaimer.</strong> RangeClarity is provided for educational and informational
            purposes only and is not financial, investment, or trading advice. It does not generate
            signals, predict prices, or guarantee any result. Markets carry risk; decisions and
            outcomes are your own. This is a private beta &mdash; features and access may change.
          </div>
        </section>

        <footer className={styles.footer}>
          <div className={styles.footerRow}>
            <div>&copy; {new Date().getFullYear()} RangeClarity &middot; Simple chart. Complex engine.</div>
            <div className={styles.footerLinks}>
              <Link href="/terms">Terms</Link>
              <Link href="/privacy">Privacy</Link>
              <Link href="/beta/disclaimer">Disclaimer</Link>
              <Link href="/beta/feedback">Feedback</Link>
              <a href="https://x.com/GetRangeClarity" target="_blank" rel="noopener noreferrer">X ↗</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

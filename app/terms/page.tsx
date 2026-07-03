import type { Metadata } from "next";
import Link from "next/link";
import FoxSeal from "@/app/_components/FoxSeal";

export const metadata: Metadata = {
  title: "Terms of Use | RangeClarity",
  description:
    "Terms of use for RangeClarity — an educational TradingView market-structure clarity product with a manually granted paid beta.",
};

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="container">
        <Link className="legal-nav" href="/">
          <FoxSeal size={20} />
          RangeClarity
        </Link>

        <article className="legal-content">
          <p className="section-eyebrow">Terms</p>
          <h1>Terms of Use</h1>
          <p className="legal-updated">Last updated July 2, 2026.</p>

          <p>
            These terms cover the RangeClarity website, the Free Preview, and the
            private paid beta of the RangeClarity TradingView indicator.
          </p>

          <h2>What RangeClarity Is</h2>
          <p>
            RangeClarity is an educational market-structure clarity product that runs
            inside TradingView as an invite-only indicator. It describes chart
            structure and attention context. It does not provide financial advice,
            investment recommendations, trade signals, price predictions, or any
            promise of results or performance. Decisions and outcomes are yours.
          </p>

          <h2>Beta Access and Payments</h2>
          <p>
            The paid beta has two tiers: Standard Beta ($29.90) and Extended Beta
            ($49.90). Checkout is hosted by Lemon Squeezy, which acts as the payment
            processor. TradingView access is granted manually after payment
            confirmation and review — there is no instant or automatic access. Access
            is granted to the exact TradingView username you register and may be
            revoked on refund or at the end of the beta window. This is a private
            beta: features, availability, and access processes may change.
          </p>

          <h2>Free Preview</h2>
          <p>
            The Free Preview provides preview notes, sample Report Cards, and product
            updates only. It does not include live TradingView access or invite-only
            indicator access, and it involves no payment. Joining the Free Preview
            does not guarantee access to any future product, feature, price, or
            timeline.
          </p>

          <h2>Your Responsibility</h2>
          <p>
            Trading and investing involve risk, including loss of capital. You are
            responsible for your own research, risk management, and decisions. Do not
            rely on RangeClarity as the sole basis for any financial decision.
          </p>

          <h2>Acceptable Use</h2>
          <p>
            Do not misuse the site or the indicator, interfere with their operation,
            submit false information, share invite-only access, or attempt to access
            systems that are not public.
          </p>

          <h2>Contact</h2>
          <p>
            Questions, refund requests, and access changes can be sent to{" "}
            <a href="mailto:hello@rangeclarity.com">hello@rangeclarity.com</a>.
          </p>
        </article>
      </div>
    </main>
  );
}

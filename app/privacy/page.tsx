import type { Metadata } from "next";
import Link from "next/link";
import FoxSeal from "@/app/_components/FoxSeal";

export const metadata: Metadata = {
  title: "Privacy Policy | RangeClarity",
  description:
    "How RangeClarity handles signup, Free Preview, and paid-beta information. Checkout is hosted by Lemon Squeezy.",
};

export default function PrivacyPage() {
  return (
    <main className="legal-page">
      <div className="container">
        <Link className="legal-nav" href="/">
          <FoxSeal size={20} />
          RangeClarity
        </Link>

        <article className="legal-content">
          <p className="section-eyebrow">Privacy</p>
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated July 2, 2026.</p>

          <p>
            This policy explains the information collected by the RangeClarity
            website, the Free Preview, and the private paid beta.
          </p>

          <h2>Information We Collect</h2>
          <p>
            When you sign up for the beta or the Free Preview we collect the details
            you submit: your email address, name (if provided), your TradingView
            username, your selected plan, any note you include, the signup time, and
            a simple source label. The TradingView username is used to grant paid
            invite-only access manually; the Free Preview does not include live
            TradingView access, and free signups are used for preview content and
            product updates only.
          </p>

          <h2>Payments</h2>
          <p>
            Paid beta checkout is hosted by Lemon Squeezy, which processes your
            payment under its own terms and privacy policy. RangeClarity does not
            directly collect or store full payment card details; we receive order
            and payment-status information needed to confirm your payment and grant
            access manually.
          </p>

          <h2>How We Use It</h2>
          <ul>
            <li>To run the private beta: review signups, confirm payments, and grant TradingView access manually.</li>
            <li>To send preview content, product updates, and beta communications.</li>
            <li>To respond if you contact us directly.</li>
          </ul>

          <h2>Sharing</h2>
          <p>
            We do not sell your information. Service providers — such as hosted
            email delivery, data storage, and Lemon Squeezy for payments — may
            process information only to support RangeClarity operations.
          </p>

          <h2>Retention and Deletion</h2>
          <p>
            You can ask to be removed from beta or preview lists, or request
            deletion of your signup details, by emailing{" "}
            <a href="mailto:hello@rangeclarity.com">hello@rangeclarity.com</a>.
            Order records required for payment and accounting purposes may be
            retained as required.
          </p>

          <h2>Financial Disclaimer</h2>
          <p>
            RangeClarity is an educational market-structure tool. It does not
            provide financial advice, investment recommendations, trade signals, or
            guarantees of performance.
          </p>
        </article>
      </div>
    </main>
  );
}

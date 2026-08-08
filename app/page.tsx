import type { Metadata } from "next";

/**
 * Live homepage — mounts the approved Premium Landing V7 design.
 * Only the default component is re-exported: the design route's own metadata
 * carries robots noindex (it is an internal /designs prototype route), so the
 * homepage must define its own indexable metadata here.
 */
export const metadata: Metadata = {
  title: "RangeClarity — Find what truly deserves your attention",
  description:
    "Most charts do not deserve attention today. RangeClarity filters your TradingView watchlist into CLEAR, WATCH, and SKIP — then explains what changed and which lens is limiting. No signals. No predictions. Just structure.",
  openGraph: {
    title: "RangeClarity — Find what truly deserves your attention",
    description:
      "Filter your TradingView watchlist into CLEAR, WATCH, and SKIP — with the reason attached.",
    url: "/",
    siteName: "RangeClarity",
    type: "website",
  },
};

export { default } from "./designs/premium-landing-v7/page";

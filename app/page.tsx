import type { Metadata } from "next";

/**
 * Live homepage — mounts the approved Clarity Gate design.
 * IMPORTANT: only the default component is re-exported. The design route's
 * own metadata carries robots noindex (it is an internal prototype route);
 * the homepage must stay indexable, so metadata is defined here instead.
 */
export const metadata: Metadata = {
  title: "RangeClarity — Chart triage for TradingView",
  description:
    "Most charts do not deserve attention today. RangeClarity is a chart-triage layer for TradingView — one verdict per chart, with the reason attached. Attention context, never trade instructions.",
  openGraph: {
    title: "RangeClarity — Chart triage for TradingView",
    description:
      "Most charts do not deserve attention today. One verdict per chart, with the reason attached.",
    url: "/",
    siteName: "RangeClarity",
    type: "website",
  },
};

export { default } from "./designs/rangeclarity-clarity-gate-v1/page";

import type { Metadata } from "next";

/**
 * Live homepage — mounts the approved The Gate v1 design (2026-08 mockup).
 * IMPORTANT: only the default component is re-exported. The design route's
 * own metadata carries robots noindex (it is an internal prototype route);
 * the homepage must stay indexable, so metadata is defined here instead.
 */
export const metadata: Metadata = {
  title: "RangeClarity — Chart triage for TradingView",
  description:
    "Most charts do not deserve your attention today. RangeClarity gives traders a stricter first pass through their watchlist — SKIP, WATCH, or CLEAR with the reason attached. Attention context, never trade instructions.",
  openGraph: {
    title: "RangeClarity — Chart triage for TradingView",
    description:
      "Most charts do not deserve your attention today. A stricter first pass through your watchlist — one verdict per chart, with the reason attached.",
    url: "/",
    siteName: "RangeClarity",
    type: "website",
  },
};

export { default } from "./designs/rangeclarity-the-gate-v1/page";

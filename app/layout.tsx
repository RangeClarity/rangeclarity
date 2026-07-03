import type { Metadata } from "next";
import "./globals.css";

const description =
  "Most charts do not deserve attention today. RangeClarity is a chart-triage layer for TradingView — one verdict per chart, with the reason attached. Attention context, never trade instructions.";

export const metadata: Metadata = {
  metadataBase: new URL("https://rangeclarity.com"),
  title: "RangeClarity — Chart triage for TradingView",
  description,
  applicationName: "RangeClarity",
  keywords: [
    "chart triage",
    "TradingView indicator",
    "market structure",
    "chart context",
    "support and resistance",
    "range",
  ],
  openGraph: {
    title: "RangeClarity — Chart triage for TradingView",
    description,
    url: "/",
    siteName: "RangeClarity",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "RangeClarity — Chart triage for TradingView",
    description,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

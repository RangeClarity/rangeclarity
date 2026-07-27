import type { Metadata } from "next";
import AttentionDesk from "@/components/attention-desk-v1/AttentionDesk";
import type { Scenario } from "@/lib/attention-desk-v1/session";

// Isolated internal product proof. Not linked from public navigation, sitemap,
// pricing, the beta funnel, or the homepage. Not a live market connection.
export const metadata: Metadata = {
  title: "RangeClarity Attention Desk — Product Proof (internal, noindex)",
  description:
    "Isolated internal product proof of the RangeClarity Attention Desk (ARCH-3 Review Bench). Bounded historical fixtures only — not connected to live markets, not part of the current beta.",
  robots: { index: false, follow: false, nocache: true },
};

export default async function AttentionDeskProofPage({
  searchParams,
}: {
  searchParams: Promise<{ scenario?: string }>;
}) {
  const params = await searchParams;
  const scenario: Scenario = params.scenario === "zero" ? "zero" : "standard";
  return <AttentionDesk scenario={scenario} />;
}

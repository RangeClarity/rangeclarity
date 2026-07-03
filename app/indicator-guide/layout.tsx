import { notFound } from "next/navigation";

// Legacy internal guide (old visual language, superseded by the live funnel).
// Hidden from public/production unless RC_INTERNAL_PAGES_ENABLED === "true" —
// same gate convention as /designs, /ops, and /command-center. The page keeps
// its own robots noindex as belt-and-braces; robots.txt also disallows it.
export const dynamic = "force-dynamic";

export default function IndicatorGuideLayout({ children }: { children: React.ReactNode }) {
  if (process.env.RC_INTERNAL_PAGES_ENABLED !== "true") notFound();
  return <>{children}</>;
}

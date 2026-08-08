import { PLAN_CONFIG, DEFAULT_PLAN, type PlanConfig } from "@/lib/payments/plans";

/**
 * premium-landing-v7 — central sources of truth.
 * Commercial data (labels, prices, checkout links) is DERIVED from
 * lib/payments/plans.ts. Never hardcode a price or plan label in a component.
 */

export type PublicPlan = {
  id: PlanConfig["id"];
  label: string;
  price: string;
  paid: boolean;
  blurb: string;
  /** where the CTA sends the visitor (beta intake with plan preselected). */
  betaHref: string;
};

function betaHref(id: PlanConfig["id"]): string {
  return id === "free_preview" ? "/beta/free-access" : `/beta?plan=${id}`;
}

export const PLANS: PublicPlan[] = (
  ["free_preview", "beta_29", "pro_beta_49"] as const
).map((id) => {
  const p = PLAN_CONFIG[id];
  return {
    id: p.id,
    label: p.label,
    price: p.price,
    paid: p.paid,
    blurb: p.blurb,
    betaHref: betaHref(id),
  };
});

export const PLAN_BY_ID = Object.fromEntries(
  PLANS.map((p) => [p.id, p]),
) as Record<PublicPlan["id"], PublicPlan>;

export const CORE = PLAN_BY_ID.beta_29;
export const EXTENDED = PLAN_BY_ID.pro_beta_49;
export const FREE = PLAN_BY_ID.free_preview;

/** Primary CTA — beta intake with the default (Standard) plan preselected. */
export const CTA = {
  betaLabel: "Get Beta Access",
  betaHref: betaHref(DEFAULT_PLAN),
  demoLabel: "See the filter work",
  demoHref: "#hero-scanner",
  freeLabel: "See Free Preview",
  freeHref: "/beta/free-access",
} as const;

/** Header navigation — in-page anchors + one real product route. */
export const NAV = [
  { label: "How It Works", href: "#how-it-works" },
  { label: "Why It Works", href: "#weakest-lens" },
  { label: "Proof", href: "#product-proof" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

/** Real product/legal/support routes (verified present on the baseline). */
export const ROUTES = {
  beta: "/beta",
  freeAccess: "/beta/free-access",
  setup: "/tradingview-setup",
  onboarding: "/beta/onboarding",
  faq: "/beta/faq",
  support: "/beta/feedback",
  privacy: "/privacy",
  terms: "/terms",
  indicatorGuide: "/indicator-guide",
} as const;

export const X_URL = "https://x.com/GetRangeClarity";

/**
 * UTM preservation: given the current location's query string, return the
 * subset of tracking params to append to an internal navigation. Pure — the
 * caller (a client component) supplies the search string.
 */
const UTM_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
  "gclid",
];

export function utmSuffix(search: string): string {
  if (!search) return "";
  const params = new URLSearchParams(search);
  const keep = new URLSearchParams();
  for (const k of UTM_KEYS) {
    const v = params.get(k);
    if (v) keep.set(k, v);
  }
  const s = keep.toString();
  return s ? s : "";
}

/**
 * Merge a base href with preserved UTM params. Handles hrefs that already
 * carry a query (e.g. /beta?plan=beta_29) and in-page anchors (untouched).
 */
export function withUtm(href: string, search: string): string {
  if (href.startsWith("#") || !search) return href;
  const suffix = utmSuffix(search);
  if (!suffix) return href;
  return href.includes("?") ? `${href}&${suffix}` : `${href}?${suffix}`;
}

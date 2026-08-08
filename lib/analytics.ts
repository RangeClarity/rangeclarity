/**
 * RangeClarity funnel analytics — privacy-friendly events.
 *
 * NEVER pass PII or payment data here: no email, no TradingView username, no tokens,
 * no card / payment details. Only the fixed event names below plus low-cardinality,
 * non-sensitive props (e.g. a plan id like "beta_29", or a page "source").
 *
 * The @vercel/analytics dependency is intentionally NOT used for now (it was undeclared in
 * package.json and broke the Vercel build). rcTrack is a browser-safe wrapper: if Vercel Web
 * Analytics is present on the page (window.va) it forwards the event; otherwise it is a no-op.
 * It never throws and never breaks the product flow.
 *
 * Provenance: ported for feat/premium-landing-v7 from the production/commercial branch
 * lib/analytics.ts (rcTrack). The premium-landing-v7 (§11) events are additive.
 */
export type RcEvent =
  // legacy / existing funnel
  | "join_beta_click"
  | "signup_started"
  | "signup_completed"
  | "tradingview_referral_click"
  | "access_granted_click"
  // commercial-launch funnel additions
  | "hero_cta_click"
  | "pricing_cta_click"
  | "free_preview_click"
  | "checkout_start"
  | "checkout_complete"
  | "demo_play"
  | "demo_complete"
  // premium-landing-v7 (§11) — scanner + narrative funnel
  | "page_view"
  | "hero_scan_start"
  | "hero_scan_progress"
  | "hero_scan_complete"
  | "hero_row_select"
  | "timeframe_change"
  | "hero_demo_cta"
  | "hero_beta_cta"
  | "product_proof_view"
  | "full_analysis_interaction"
  | "pricing_view"
  | "core_cta"
  | "extended_cta"
  | "beta_page_view"
  | "checkout_handoff"
  | "faq_open";

export function rcTrack(event: RcEvent, props?: Record<string, string>): void {
  try {
    if (typeof window === "undefined") return;
    const va = (
      window as unknown as {
        va?: (
          name: "event",
          payload: { name: string; data?: Record<string, string> },
        ) => void;
      }
    ).va;
    va?.("event", { name: event, data: props });
  } catch {
    // Analytics must never break the product flow.
  }
}

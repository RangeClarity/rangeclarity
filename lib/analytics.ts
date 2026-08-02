/**
 * RangeClarity funnel analytics — privacy-friendly events.
 *
 * NEVER pass PII or payment data here: no email, no TradingView username, no tokens,
 * no card / payment details. Only the fixed event names below plus low-cardinality,
 * non-sensitive props (e.g. a plan id like "beta_29", or a page "source").
 *
 * Two cooperating layers (2026-08 soft-launch sprint):
 *  1. rcTrack — original wrapper kept byte-compatible for existing consumers
 *     (TradingViewCTA, BetaSignupForm, GrantConsole). Forwards to Vercel Web
 *     Analytics (window.va) when present, AND mirrors into the first-party
 *     sender below so funnel events reach /api/track when enabled.
 *  2. track — extended homepage/soft-launch taxonomy posting to /api/track.
 *     Hard no-op unless NEXT_PUBLIC_RC_ANALYTICS_ENABLED === "true".
 *
 * Privacy rules (enforced here and in app/api/track/route.ts):
 *  - no PII, no free text, no user market selections as behavioral data
 *    (demo fixture ids are static marketing values — approved in
 *    design/rangeclarity-final-v1/ANALYTICS_IMPLEMENTATION_FINAL.md)
 *  - anonymous per-tab session id only (sessionStorage UUID, dies with the tab)
 *  - every path try/catch'd: analytics can never break checkout or the UI
 */
import { getLandingPath, getUtm } from "./utm";

export type RcEvent =
  | "join_beta_click"
  | "signup_started"
  | "signup_completed"
  | "tradingview_referral_click"
  | "access_granted_click";

export type RcSiteEvent =
  | RcEvent
  | "page_view"
  | "hero_primary_cta"
  | "hero_demo_open"
  | "hero_demo_complete"
  | "product_demo_row_select"
  | "product_demo_tab_change"
  | "product_demo_filter"
  | "product_demo_sort"
  | "currency_change"
  | "share_demo"
  | "export_demo"
  | "rescan_demo"
  | "pricing_view"
  | "core_cta"
  | "extended_cta"
  | "beta_page_view"
  | "checkout_handoff"
  | "faq_open"
  | "member_access_click";

const ENABLED =
  typeof process !== "undefined" && process.env.NEXT_PUBLIC_RC_ANALYTICS_ENABLED === "true";

function sessionId(): string | undefined {
  try {
    const k = "rc_sid_v1";
    let v = sessionStorage.getItem(k);
    if (!v) {
      v = crypto.randomUUID();
      sessionStorage.setItem(k, v);
    }
    return v;
  } catch {
    return undefined;
  }
}

function viewportClass(): string {
  try {
    const w = window.innerWidth;
    return w < 640 ? "sm" : w < 1120 ? "md" : "lg";
  } catch {
    return "unknown";
  }
}

/** First-party sender — env-gated, beacon-first, silent on every failure. */
export function track(
  event: RcSiteEvent,
  props: Record<string, string | number | boolean> = {},
): void {
  if (!ENABLED || typeof window === "undefined") return;
  try {
    const ref = document.referrer ? new URL(document.referrer).hostname.slice(0, 80) : undefined;
    const payload = JSON.stringify({
      e: event,
      p: props,
      ctx: {
        path: window.location.pathname.slice(0, 120),
        landing: getLandingPath(),
        mode: "beta",
        vp: viewportClass(),
        sid: sessionId(),
        ...(ref ? { ref } : {}),
        ...getUtm(),
      },
      t: Date.now(),
    });
    if (payload.length > 1900) return; // hard cap, defense in depth
    if (navigator.sendBeacon) {
      navigator.sendBeacon("/api/track", new Blob([payload], { type: "application/json" }));
    } else {
      void fetch("/api/track", {
        method: "POST",
        body: payload,
        headers: { "content-type": "application/json" },
        keepalive: true,
      }).catch(() => undefined);
    }
  } catch {
    /* never surface */
  }
}

export function rcTrack(event: RcEvent, props?: Record<string, string>): void {
  try {
    if (typeof window === "undefined") return;
    const va = (window as unknown as {
      va?: (name: "event", payload: { name: string; data?: Record<string, string> }) => void;
    }).va;
    va?.("event", { name: event, data: props });
    track(event, props ?? {});
  } catch {
    // Analytics must never break the product flow.
  }
}

import { NextResponse } from "next/server";

export const runtime = "nodejs";

/**
 * First-party analytics sink — env-gated, storage-free, PII-hostile.
 *
 * RC_EVENTS_ENABLED !== "true"  → events are accepted and dropped (204).
 * RC_EVENTS_ENABLED === "true"  → one structured line per event is written to
 * stdout ("rc-event {...}") where Vercel runtime logs / log drains pick it up.
 * No database, no cookies, no third parties, nothing user-visible. A provider
 * integration can later replace the console sink behind the same contract.
 */

const EVENTS = new Set([
  "join_beta_click",
  "signup_started",
  "signup_completed",
  "tradingview_referral_click",
  "access_granted_click",
  "page_view",
  "hero_primary_cta",
  "hero_demo_open",
  "hero_demo_complete",
  "product_demo_row_select",
  "product_demo_tab_change",
  "product_demo_filter",
  "product_demo_sort",
  "currency_change",
  "share_demo",
  "export_demo",
  "rescan_demo",
  "pricing_view",
  "core_cta",
  "extended_cta",
  "beta_page_view",
  "checkout_handoff",
  "faq_open",
  "member_access_click",
]);

const CTX_KEYS = new Set([
  "path",
  "landing",
  "mode",
  "vp",
  "sid",
  "ref",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "utm_term",
]);

const SAFE_VAL = /^[\w.\-/: ]{0,120}$/;

function sanitize(obj: unknown, allow?: Set<string>): Record<string, string | number | boolean> {
  const out: Record<string, string | number | boolean> = {};
  if (!obj || typeof obj !== "object") return out;
  let n = 0;
  for (const [k, v] of Object.entries(obj as Record<string, unknown>)) {
    if (n >= 12) break;
    if (allow && !allow.has(k)) continue;
    if (!/^[\w.]{1,32}$/.test(k)) continue;
    if (typeof v === "number" && Number.isFinite(v)) out[k] = v;
    else if (typeof v === "boolean") out[k] = v;
    else if (typeof v === "string" && SAFE_VAL.test(v)) out[k] = v;
    n++;
  }
  return out;
}

export async function POST(request: Request) {
  const ok = new NextResponse(null, { status: 204 });
  if (process.env.RC_EVENTS_ENABLED !== "true") return ok;
  try {
    const raw = await request.text();
    if (raw.length > 2048) return ok;
    const body = JSON.parse(raw) as { e?: unknown; p?: unknown; ctx?: unknown; t?: unknown };
    if (typeof body.e !== "string" || !EVENTS.has(body.e)) return ok;
    const line = {
      e: body.e,
      p: sanitize(body.p),
      ctx: sanitize(body.ctx, CTX_KEYS),
      t: typeof body.t === "number" ? body.t : Date.now(),
    };
    console.log("rc-event", JSON.stringify(line));
  } catch {
    /* malformed input is dropped silently */
  }
  return ok;
}

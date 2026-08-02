/**
 * UTM capture + persistence (client-only, privacy-safe).
 * First-touch UTM fields are kept in sessionStorage for the tab's lifetime and
 * attached to analytics events + carried into /beta links so the intake page
 * URL preserves attribution. No cookies, no cross-session storage, no PII.
 */

export type UtmFields = Partial<
  Record<"utm_source" | "utm_medium" | "utm_campaign" | "utm_content" | "utm_term", string>
>;

const KEY = "rc_utm_v1";
const LANDING_KEY = "rc_landing_v1";
const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const SAFE = /^[\w.\-/: ]{1,80}$/;

export function captureUtm(): void {
  if (typeof window === "undefined") return;
  try {
    if (!sessionStorage.getItem(LANDING_KEY)) {
      sessionStorage.setItem(LANDING_KEY, window.location.pathname.slice(0, 120));
    }
    if (sessionStorage.getItem(KEY)) return; // first touch wins
    const params = new URLSearchParams(window.location.search);
    const utm: UtmFields = {};
    for (const k of UTM_KEYS) {
      const v = params.get(k);
      if (v && SAFE.test(v)) utm[k] = v;
    }
    if (Object.keys(utm).length) sessionStorage.setItem(KEY, JSON.stringify(utm));
  } catch {
    /* storage unavailable — attribution silently skipped */
  }
}

export function getUtm(): UtmFields {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? "{}") as UtmFields;
  } catch {
    return {};
  }
}

export function getLandingPath(): string | undefined {
  if (typeof window === "undefined") return undefined;
  try {
    return sessionStorage.getItem(LANDING_KEY) ?? undefined;
  } catch {
    return undefined;
  }
}

/** Append persisted UTM fields to an internal href (used for /beta handoff). */
export function appendUtm(href: string): string {
  const utm = getUtm();
  const entries = Object.entries(utm);
  if (!entries.length) return href;
  try {
    const url = new URL(href, window.location.origin);
    for (const [k, v] of entries) if (!url.searchParams.has(k)) url.searchParams.set(k, v as string);
    return url.pathname + url.search + url.hash;
  } catch {
    return href;
  }
}

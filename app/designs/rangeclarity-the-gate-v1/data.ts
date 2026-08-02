/**
 * The Gate v1 — single source of copy + controlled demo data.
 * Corrected to the founder's 2026-08-02 v2 mockup contract:
 *  - NO visible scoring system (no RC Score, no 0–100, no ranking numbers)
 *  - verdicts only: CLEAR / WATCH / SKIP
 *  - CORE / PRO monthly pricing (founder-directed), trial-first CTA
 *
 * COMMERCIAL TRUTH: hrefs ride the live funnel (/beta routes → Lemon Squeezy).
 * The hero demo runs deterministic, seeded EXAMPLE data and is labelled as such.
 */

/* ---------------------------------- links --------------------------------- */

export const LINKS = {
  primaryCta: "/beta?plan=beta_29",
  extendedCta: "/beta?plan=pro_beta_49",
  freePreview: "/beta/free-access",
  memberAccess: "/beta/tradingview-access",
  faqPage: "/beta/faq",
  disclaimer: "/beta/disclaimer",
  terms: "/terms",
  privacy: "/privacy",
  feedback: "/beta/feedback",
  setup: "/tradingview-setup",
  howToUse: "/beta/how-to-use",
  x: "https://x.com/GetRangeClarity",
} as const;

/**
 * COMMERCIAL MODE — centralized release-copy switch (validation sprint §11).
 * "beta"              = MODE B: current verified truth (manual-fulfilment beta,
 *                       one-time prices from lib/payments/plans.ts, no trial claims).
 * "subscription_trial" = MODE A: founder's target copy. FLIP ONLY after Lemon
 *                       Squeezy is verified as monthly recurring + 7-day trial +
 *                       self-serve cancellation (see COMMERCIAL_TRUTH_AUDIT.md).
 */
export const COMMERCIAL_MODE: "beta" | "subscription_trial" = "beta";
const MODE_A = COMMERCIAL_MODE === ("subscription_trial" as typeof COMMERCIAL_MODE);

export const PRIMARY_CTA_LABEL = MODE_A ? "Start 7-Day Full Access" : "Get Beta Access";
export const SECONDARY_CTA_LABEL = "Watch 45-Second Demo";
/** No auth system exists — this routes to the member-access instructions page. */
export const LOGIN_LABEL = "Member Access";

export const NAV_ITEMS = [
  { label: "The Gate", href: "#gate" },
  { label: "How It Works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const RESOURCE_LINKS = [
  { label: "How To Use", href: LINKS.howToUse },
  { label: "TradingView Setup", href: LINKS.setup },
  { label: "Beta FAQ", href: LINKS.faqPage },
  { label: "Disclaimer", href: LINKS.disclaimer },
  { label: "Feedback", href: LINKS.feedback },
] as const;

/* ---------------------------------- hero ---------------------------------- */

export const HERO = {
  eyebrow: "Chart Triage · Attention Filter",
  titleLines: ["Most charts do", "not deserve your", "attention today."],
  lead:
    "RangeClarity gives traders a stricter first pass through their watchlist — so they know which charts deserve deeper analysis, and which to skip.",
  micro: [
    { icon: "scan", lines: ["10 Charts", "Scanned"] },
    { icon: "score", lines: ["Objective", "Triage"] },
    { icon: "noise", lines: ["Skip The Noise", "Save Time"] },
    { icon: "focus", lines: ["Focus Only On", "High-Quality Setups"] },
  ],
} as const;

/* ------------------------------- demo engine ------------------------------- */

export type GateState = "CLEAR" | "WATCH" | "SKIP";

export type Instrument = {
  sym: string;
  tf: string;
  state: GateState;
  seed: number;
  low: number;
  high: number;
  last: number;
  decimals: number;
  character: "trend-up" | "trend-pullback" | "chop" | "fade" | "range";
  weakestLens: string;
  phase: string;
  note: string;
};

/** Doctrine-consistent session: CLEAR is rare (1/10), most charts filtered out.
 *  Report-card totals are COMPUTED from this list so they always sum. */
export const INSTRUMENTS: Instrument[] = [
  { sym: "ETHUSD", tf: "1H", state: "CLEAR", seed: 11, low: 1400, high: 2600, last: 1848.11, decimals: 2, character: "trend-up", weakestLens: "Participation", phase: "Trending · in channel", note: "Structure passed the strict threshold." },
  { sym: "SOLUSD", tf: "4H", state: "WATCH", seed: 23, low: 96, high: 178, last: 141.62, decimals: 2, character: "trend-pullback", weakestLens: "Location", phase: "Pullback to mid", note: "Location unresolved — one piece missing." },
  { sym: "AAPL", tf: "1D", state: "WATCH", seed: 37, low: 168, high: 216, last: 197.85, decimals: 2, character: "trend-pullback", weakestLens: "Participation", phase: "Thin participation", note: "Participation unresolved." },
  { sym: "EURUSD", tf: "15M", state: "WATCH", seed: 41, low: 1.062, high: 1.098, last: 1.0841, decimals: 4, character: "range", weakestLens: "Range position", phase: "Mid-range squeeze", note: "Neutral context — key level undecided." },
  { sym: "BTCUSD", tf: "4H", state: "WATCH", seed: 53, low: 58200, high: 71800, last: 66412, decimals: 0, character: "trend-pullback", weakestLens: "Extension", phase: "Extended", note: "Extension caps the read." },
  { sym: "NVDA", tf: "1D", state: "SKIP", seed: 61, low: 96, high: 128, last: 104.7, decimals: 1, character: "fade", weakestLens: "Structure", phase: "Broken sequence", note: "Weak structure — has not earned attention." },
  { sym: "XAUUSD", tf: "1H", state: "SKIP", seed: 71, low: 2296, high: 2382, last: 2331.4, decimals: 1, character: "chop", weakestLens: "Trend", phase: "No sequence", note: "Chop — filtered out." },
  { sym: "GBPJPY", tf: "4H", state: "SKIP", seed: 83, low: 196.2, high: 205.8, last: 199.71, decimals: 2, character: "chop", weakestLens: "Range clarity", phase: "Overlapping ranges", note: "Conflicting levels — filtered out." },
  { sym: "TSLA", tf: "1D", state: "SKIP", seed: 97, low: 168, high: 214, last: 181.2, decimals: 1, character: "fade", weakestLens: "Momentum context", phase: "Failed follow-through", note: "No aligned context — filtered out." },
  { sym: "SPX500", tf: "1D", state: "SKIP", seed: 103, low: 5480, high: 5720, last: 5541, decimals: 0, character: "chop", weakestLens: "Location", phase: "Mid-range drift", note: "Nothing to resolve — filtered out." },
];

/** Fixed demo "as of" date so date axes are deterministic (no Date.now in render). */
export const DEMO_AS_OF = new Date("2026-08-02T12:00:00Z");

/** TF-aware bar spacing in minutes, for honest date-axis labels. */
export const TF_MINUTES: Record<string, number> = {
  "15M": 15,
  "1H": 60,
  "4H": 240,
  "1D": 1440,
};

/* Deterministic PRNG (mulberry32) so server + client render identically. */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export type Candle = { o: number; h: number; l: number; c: number; v: number };

/** Seeded walk shaped by trend character, scaled to [low, high], ending at `last`. */
export function genSeries(inst: Instrument, n = 84): Candle[] {
  const r = rng(inst.seed);
  const drift =
    inst.character === "trend-up" ? 0.55 :
    inst.character === "trend-pullback" ? 0.38 :
    inst.character === "fade" ? -0.34 : 0.02;
  const meanRevert = inst.character === "range" ? 0.16 : 0;
  const vol =
    inst.character === "chop" ? 1.25 :
    inst.character === "fade" ? 1.05 : 0.9;

  const closes: number[] = [];
  let x = 0;
  for (let i = 0; i < n; i++) {
    const wave = Math.sin(i / (7 + (inst.seed % 5))) * 0.7 * vol;
    const shock = (r() - 0.5) * 2.6 * vol;
    let d = drift + wave + shock - meanRevert * x;
    if (inst.character === "trend-pullback" && i > n * 0.72) d -= 1.15;
    if (inst.character === "trend-up" && i > n * 0.86) d -= 0.75;
    x += d;
    closes.push(x);
  }
  const mn = Math.min(...closes);
  const mx = Math.max(...closes);
  const span = mx - mn || 1;
  const scale = (v: number) => inst.low + ((v - mn) / span) * (inst.high - inst.low) * 0.92 + (inst.high - inst.low) * 0.04;
  const scaled = closes.map(scale);
  const offset = inst.last - scaled[n - 1];
  for (let i = 0; i < n; i++) scaled[i] += offset * (i / (n - 1)) * 0.9;

  const candles: Candle[] = [];
  for (let i = 0; i < n; i++) {
    const c = scaled[i];
    const o = i === 0 ? c * (1 - 0.002) : scaled[i - 1];
    const rr = rng(inst.seed * 7 + i);
    const wick = (inst.high - inst.low) * (0.006 + rr() * 0.016) * vol;
    const h = Math.max(o, c) + wick;
    const l = Math.min(o, c) - wick * (0.6 + rr() * 0.8);
    const v = 0.25 + rr() * 0.75 + (Math.abs(c - o) / ((inst.high - inst.low) || 1)) * 8;
    candles.push({ o, h, l, c, v: Math.min(v, 1.6) });
  }
  return candles;
}

export function ema(values: number[], period: number): number[] {
  const k = 2 / (period + 1);
  const out: number[] = [];
  let prev = values[0];
  for (const v of values) {
    prev = v * k + prev * (1 - k);
    out.push(prev);
  }
  return out;
}

/** Triage summary — counts only. No scoring system (v2 contract). */
export const SESSION = {
  scanned: INSTRUMENTS.length,
  watch: INSTRUMENTS.filter((i) => i.state === "WATCH").length,
  clear: INSTRUMENTS.filter((i) => i.state === "CLEAR").length,
  skipped: INSTRUMENTS.filter((i) => i.state === "SKIP").length,
} as const;

/** Demo currency conversion — illustrative fixed rates for the example panel. */
export const CURRENCIES = [
  { code: "USD", rate: 1 },
  { code: "EUR", rate: 0.92 },
  { code: "GBP", rate: 0.78 },
] as const;
export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export const LEGEND = [
  { state: "SKIP" as GateState, lines: ["Weak structure", "High risk", "Low momentum"] },
  { state: "WATCH" as GateState, lines: ["Partial clarity", "One piece missing"] },
  { state: "CLEAR" as GateState, lines: ["Threshold passed", "Rare by design"] },
] as const;

export const DEMO_DISCLOSURE =
  "Interactive product preview using illustrative chart data — not live market scanning. The purchased indicator runs on your own TradingView charts. Attention context only, never trade instructions.";

/* ----------------------------- 45s walkthrough ----------------------------- */

export const WALKTHROUGH: { title: string; body: string; focus: string; sym?: string }[] = [
  { title: "Load the list", body: "Ten charts from any market or timeframe enter the scan — crypto, FX, equities, indices.", focus: "list" },
  { title: "The engine reads structure", body: "Trend, range, location, extension and participation are weighed together. The weakest lens caps the read.", focus: "chart", sym: "ETHUSD" },
  { title: "Most charts are filtered", body: "SKIP means the structure has not earned attention. Five of ten fall here — that is the point.", focus: "list", sym: "NVDA" },
  { title: "WATCH keeps a reason", body: "Partial clarity with one named unresolved piece. Context to monitor — never a prompt to act.", focus: "chart", sym: "SOLUSD" },
  { title: "CLEAR is rare", body: "One chart passed the strict threshold this session. Some sessions produce none.", focus: "chart", sym: "ETHUSD" },
  { title: "The Report Card sums it", body: "One verdict per chart, the session's tri-state counts, and the charts you never had to open.", focus: "report" },
];

/* ------------------------------- how it works ------------------------------ */

export const HOW_STEPS = [
  { n: 1, icon: "scan", title: "Scan Your Charts", body: "Add up to 10 charts from any market or timeframe." },
  { n: 2, icon: "engine", title: "RangeClarity Triage", body: "Our engine weighs structure, momentum, and context." },
  { n: 3, icon: "report", title: "Get Your Report", body: "Charts are sorted into Skip, Clear, or Watch — with reasons." },
  { n: 4, icon: "focus", title: "Focus & Execute", body: "Spend your time only on the charts that earned attention." },
] as const;

export const HOW_QUOTE = {
  lead: "Built for traders who value clarity, not noise.",
  body: "Less noise. More disciplined review. Clearer decisions.",
} as const;

/* -------------------------------- lower band -------------------------------- */

export const FALSE_CONFIDENCE = {
  eyebrow: "Why Most Indicators Create False Confidence",
  items: [
    "They react after the move has already happened.",
    "They look good on every chart.",
    "They create more signals, not better ones.",
    "They ignore context, structure, and market regime.",
  ],
  conclusionA: "More indicators. More confusion. Worse decisions.",
  conclusionB: "RangeClarity does the opposite.",
} as const;

export const MEMBERS = {
  eyebrow: "What Members Get",
  items: [
    { text: "RangeClarity TradingView indicator", tag: null },
    { text: "Skip / Clear / Watch triage — no scores", tag: null },
    { text: "Structure & context analysis", tag: null },
    { text: "Professional price-action cues", tag: null },
    { text: "Supported markets & timeframes", tag: null },
    { text: "Attention Journal + member support", tag: null },
    { text: "Calibration Library", tag: "SOON" },
    { text: "Weekly Clarity Brief", tag: "SOON" },
  ] as { text: string; tag: string | null }[],
} as const;

export const EXAMPLES = {
  eyebrow: "Real Chart Examples",
  lead: "How RangeClarity filters noise and highlights what matters.",
  cards: [
    { state: "SKIP" as GateState, seed: 131, character: "fade" as const, caption: ["Weak structure,", "no momentum"] },
    { state: "CLEAR" as GateState, seed: 167, character: "trend-up" as const, caption: ["Strong trend,", "aligned structure"] },
    { state: "WATCH" as GateState, seed: 149, character: "range" as const, caption: ["Chop zone,", "needs confirmation"] },
  ],
  moreHref: LINKS.freePreview,
  moreLabel: "View more examples",
} as const;

/* --------------------------------- pricing --------------------------------- */

/**
 * Founder-directed v2 pricing presentation: CORE / PRO, monthly, trial-first CTA.
 * Hrefs still ride the existing funnel (beta_29 / pro_beta_49). Feature lists
 * describe the real offer only. See CLAIM_REVIEW for the launch dependency:
 * Lemon Squeezy must be configured as a monthly subscription with a 7-day trial
 * before production deploy.
 */
export const PRICING = {
  plans: [
    {
      id: "beta_29",
      kicker: "Core",
      features: [
        "TradingView indicator",
        "Skip / Clear / Watch triage",
        "All markets & timeframes",
        "Attention Journal",
        "Email support",
      ],
      price: "$29.90",
      cadence: MODE_A ? "/month" : "one-time beta",
      cta: MODE_A ? "Start 7-Day Full Access" : "Get Beta Access",
      href: LINKS.primaryCta,
      micro: "Hosted checkout · Lemon Squeezy",
      popular: false,
    },
    {
      id: "pro_beta_49",
      kicker: "Pro",
      features: [
        "Everything in Core",
        "Sample Report Card Pack",
        "Founder Calibration Notes",
        "Priority feedback review",
        "Deeper setup guidance",
      ],
      price: "$49.90",
      cadence: MODE_A ? "/month" : "one-time beta",
      cta: MODE_A ? "Start 7-Day Full Access" : "Get Extended Beta",
      href: LINKS.extendedCta,
      micro: "Hosted checkout · Lemon Squeezy",
      popular: true,
    },
  ],
  accessNote: MODE_A
    ? "7-day full access first · TradingView access is granted manually after payment confirmation and review (typically 24–48h during beta)."
    : "TradingView access is granted manually after payment confirmation and review (typically 24–48h during beta).",
  freeNote: { pre: "Not ready yet?", label: "See Free Preview", href: LINKS.freePreview, post: "— preview notes, sample Report Cards and product updates." },
} as const;

/* ----------------------------------- FAQ ----------------------------------- */

export const FAQS = [
  {
    q: "What is RangeClarity?",
    a: "A TradingView clarity layer that filters current chart structure into SKIP, WATCH, or CLEAR with the reason attached.",
  },
  {
    q: "What do the three verdicts mean, and why can a session have no CLEAR?",
    a: "SKIP has not earned deeper attention; WATCH retains a named unresolved piece; CLEAR passed a strict attention threshold. CLEAR is rare, and a valid session may contain none. No verdict is an instruction.",
  },
  {
    q: "Is the homepage scanner live market data?",
    a: "No. The demo on this page runs on controlled example data to show how a session reads. The product itself runs on your own TradingView charts.",
  },
  {
    q: "Does RangeClarity show scores?",
    a: "No. The visible product language is three verdicts — SKIP, WATCH, CLEAR — with the weakest lens named. No 0–100 scores, rankings, or confidence percentages.",
  },
  {
    q: "How is access billed right now?",
    a: "Current beta access is a one-time purchase ($29.90 Core / $49.90 Pro) through a hosted Lemon Squeezy checkout, fulfilled manually. If billing ever changes to a subscription, this page and checkout will state it explicitly first.",
  },
  {
    q: "What differs between Core and Pro?",
    a: "Core is the complete triage layer. Pro adds the Sample Report Card Pack, Founder Calibration Notes, priority feedback review, and deeper setup guidance — service depth, never a different verdict logic.",
  },
  {
    q: "When is TradingView access granted?",
    a: "After checkout and manual review, typically within 24–48 hours during beta.",
  },
  {
    q: "What is in Free Preview?",
    a: "Preview notes, sample Report Cards, product updates, and lead capture only. It has no live TradingView access or invite-only indicator access.",
  },
  {
    q: "Does RangeClarity provide financial advice?",
    a: "No. RangeClarity provides attention context, not signals, targets, predictions, entries, exits, or financial advice.",
  },
] as const;

/* ---------------------------------- footer --------------------------------- */

export const FOOTER_TRUST = [
  { icon: "traders", text: "Built by Traders, for Traders" },
  { icon: "data", text: "Data-Driven & Objective" },
  { icon: "privacy", text: "Privacy First. No Data Selling" },
  { icon: "nosignals", text: MODE_A ? "Cancel Anytime" : "No Signals. No Predictions." },
] as const;

export const FOOTER_LEGAL = [
  { label: "Disclaimer", href: LINKS.disclaimer },
  { label: "Terms", href: LINKS.terms },
  { label: "Privacy", href: LINKS.privacy },
  { label: "FAQ", href: LINKS.faqPage },
  { label: "Feedback", href: LINKS.feedback },
] as const;

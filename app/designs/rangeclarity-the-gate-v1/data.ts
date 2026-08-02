/**
 * The Gate v1 — single source of copy + controlled demo data.
 *
 * COMMERCIAL TRUTH: every href and price below mirrors the live funnel
 * (`lib/payments/plans.ts`, /beta routes). Checkout stays on the existing
 * Lemon Squeezy-backed flow; nothing here invents entitlements.
 * The hero demo uses deterministic, seeded EXAMPLE data — it is labelled as
 * illustrative in the UI and never claims to be live market analysis.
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
  guide: "/indicator-guide",
  setup: "/tradingview-setup",
  howToUse: "/beta/how-to-use",
  x: "https://x.com/GetRangeClarity",
} as const;

/** Mockup label is "Start 7-Day Full Access". The retired trial concept must not
 *  return (AGENTS.md); flip this single constant if a real trial ever ships. */
export const PRIMARY_CTA_LABEL = "Get Beta Access";
export const SECONDARY_CTA_LABEL = "Watch 45-Second Demo";

export const NAV_ITEMS = [
  { label: "The Gate", href: "#gate" },
  { label: "How It Works", href: "#how" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

export const RESOURCE_LINKS = [
  { label: "Indicator Guide", href: LINKS.guide },
  { label: "TradingView Setup", href: LINKS.setup },
  { label: "How To Use", href: LINKS.howToUse },
  { label: "Beta FAQ", href: LINKS.faqPage },
  { label: "Feedback", href: LINKS.feedback },
] as const;

/* ---------------------------------- hero ---------------------------------- */

export const HERO = {
  eyebrow: "Chart Triage · Attention Filter",
  titleLines: ["Most charts do", "not deserve your", "attention today."],
  lead:
    "RangeClarity gives traders a stricter first pass through their watchlist — so they know which charts deserve deeper analysis, and which to skip.",
  trustLine: "No signals. No predictions. Just structure.",
  micro: [
    { icon: "scan", lines: ["10 Charts", "Scanned"] },
    { icon: "score", lines: ["Objective", "Scoring"] },
    { icon: "noise", lines: ["Skip The Noise", "Save Time"] },
    { icon: "focus", lines: ["Focus Only On", "High-Quality Setups"] },
  ],
} as const;

/* ------------------------------- demo engine ------------------------------- */

export type GateState = "SKIP" | "WATCH" | "CLEAR";

export type Instrument = {
  sym: string;
  tf: string;
  state: GateState;
  score: number;
  seed: number;
  /** price scale for the axis + tag */
  low: number;
  high: number;
  last: number;
  decimals: number;
  /** trend character drives the generated series */
  character: "trend-up" | "trend-pullback" | "chop" | "fade";
  weakestLens: string;
  phase: string;
  note: string;
};

/** Doctrine-consistent session: CLEAR is rare (1/10), most charts filtered out.
 *  Totals in the Report Card are COMPUTED from this list so they always sum. */
export const INSTRUMENTS: Instrument[] = [
  { sym: "ETHUSD", tf: "1H", state: "CLEAR", score: 82, seed: 11, low: 1400, high: 2600, last: 1848.11, decimals: 2, character: "trend-up", weakestLens: "Participation", phase: "Trending, inside channel", note: "Structure passed the strict threshold." },
  { sym: "SOLUSD", tf: "4H", state: "WATCH", score: 71, seed: 23, low: 96, high: 178, last: 141.62, decimals: 2, character: "trend-pullback", weakestLens: "Location", phase: "Pullback toward range mid", note: "Location unresolved — one piece missing." },
  { sym: "AAPL", tf: "1D", state: "WATCH", score: 68, seed: 37, low: 168, high: 216, last: 197.85, decimals: 2, character: "trend-pullback", weakestLens: "Volume confirmation", phase: "Uptrend, thin participation", note: "Participation unresolved." },
  { sym: "EURUSD", tf: "15M", state: "WATCH", score: 55, seed: 41, low: 1.062, high: 1.098, last: 1.0841, decimals: 4, character: "chop", weakestLens: "Range position", phase: "Compressing near mid-range", note: "Neutral context — key level undecided." },
  { sym: "BTCUSD", tf: "4H", state: "WATCH", score: 64, seed: 53, low: 58200, high: 71800, last: 66412, decimals: 0, character: "trend-pullback", weakestLens: "Extension", phase: "Extended from balance", note: "Extension caps the read." },
  { sym: "NVDA", tf: "1D", state: "SKIP", score: 28, seed: 61, low: 96, high: 128, last: 104.7, decimals: 1, character: "fade", weakestLens: "Structure", phase: "Broken sequence", note: "Weak structure — has not earned attention." },
  { sym: "XAUUSD", tf: "1H", state: "SKIP", score: 24, seed: 71, low: 2296, high: 2382, last: 2331.4, decimals: 1, character: "chop", weakestLens: "Trend", phase: "No directional sequence", note: "Chop — filtered out." },
  { sym: "GBPJPY", tf: "4H", state: "SKIP", score: 31, seed: 83, low: 196.2, high: 205.8, last: 199.71, decimals: 2, character: "chop", weakestLens: "Range clarity", phase: "Overlapping ranges", note: "Conflicting levels — filtered out." },
  { sym: "TSLA", tf: "1D", state: "SKIP", score: 26, seed: 97, low: 168, high: 214, last: 181.2, decimals: 1, character: "fade", weakestLens: "Momentum context", phase: "Failed continuation", note: "No aligned context — filtered out." },
  { sym: "SPX500", tf: "1D", state: "SKIP", score: 22, seed: 103, low: 5480, high: 5720, last: 5541, decimals: 0, character: "chop", weakestLens: "Location", phase: "Mid-range drift", note: "Nothing to resolve — filtered out." },
];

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
  const vol =
    inst.character === "chop" ? 1.25 :
    inst.character === "fade" ? 1.05 : 0.9;

  const closes: number[] = [];
  let x = 0;
  for (let i = 0; i < n; i++) {
    const wave = Math.sin(i / (7 + (inst.seed % 5))) * 0.7 * vol;
    const shock = (r() - 0.5) * 2.6 * vol;
    let d = drift + wave + shock;
    if (inst.character === "trend-pullback" && i > n * 0.72) d -= 1.15; // late pullback
    if (inst.character === "trend-up" && i > n * 0.86) d -= 0.75;      // cooling top
    x += d;
    closes.push(x);
  }
  const mn = Math.min(...closes);
  const mx = Math.max(...closes);
  const span = mx - mn || 1;
  const scale = (v: number) => inst.low + ((v - mn) / span) * (inst.high - inst.low) * 0.92 + (inst.high - inst.low) * 0.04;
  const scaled = closes.map(scale);
  // nudge the tail to land on the advertised last price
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

export const SESSION = {
  scanned: INSTRUMENTS.length,
  watch: INSTRUMENTS.filter((i) => i.state === "WATCH").length,
  clear: INSTRUMENTS.filter((i) => i.state === "CLEAR").length,
  skipped: INSTRUMENTS.filter((i) => i.state === "SKIP").length,
  /** average RC Score of charts that earned attention (WATCH + CLEAR) */
  quality: Math.round(
    INSTRUMENTS.filter((i) => i.state !== "SKIP").reduce((s, i) => s + i.score, 0) /
      Math.max(1, INSTRUMENTS.filter((i) => i.state !== "SKIP").length),
  ),
  /** est. ~9 min of manual review avoided per filtered chart (illustrative) */
  minutesSaved: INSTRUMENTS.filter((i) => i.state === "SKIP").length * 9,
} as const;

export const LEGEND = [
  {
    state: "SKIP" as GateState,
    lines: ["Weak structure", "High risk of noise", "Has not earned attention"],
  },
  {
    state: "WATCH" as GateState,
    lines: ["Partial clarity", "One named piece unresolved", "Context, not action"],
  },
  {
    state: "CLEAR" as GateState,
    lines: ["Strict threshold passed", "Rare by design", "Deserves deeper review"],
  },
] as const;

export const DEMO_DISCLOSURE =
  "Illustrative example data — not live market analysis. Attention context only, never trade instructions.";

/* ----------------------------- 45s walkthrough ----------------------------- */

export const WALKTHROUGH: { title: string; body: string; focus: string; sym?: string }[] = [
  { title: "Load the list", body: "Ten charts from any market or timeframe enter the scan — crypto, FX, equities, indices.", focus: "list" },
  { title: "The engine reads structure", body: "Trend, range, location, extension and participation are scored 0–100. The weakest lens caps the result.", focus: "chart", sym: "ETHUSD" },
  { title: "Most charts are filtered", body: "SKIP means the structure has not earned attention. Five of ten fall here — that is the point.", focus: "list", sym: "NVDA" },
  { title: "WATCH keeps a reason", body: "Partial clarity with one named unresolved piece. Context to monitor — never a prompt to act.", focus: "chart", sym: "SOLUSD" },
  { title: "CLEAR is rare", body: "One chart passed the strict threshold this session. Some sessions produce none.", focus: "chart", sym: "ETHUSD" },
  { title: "The Report Card sums it", body: "One verdict per chart, quality of the session, and the time you did not spend on noise.", focus: "report" },
];

/* ------------------------------- how it works ------------------------------ */

export const HOW_STEPS = [
  { n: 1, icon: "scan", title: "Scan Your Charts", body: "Add up to 10 charts from any market or timeframe." },
  { n: 2, icon: "engine", title: "RangeClarity Triage", body: "The engine scores structure, momentum, and context." },
  { n: 3, icon: "report", title: "Get Your Report", body: "Charts are sorted into Skip, Watch, or Clear — with scores." },
  { n: 4, icon: "focus", title: "Focus & Execute", body: "Spend your time only on the charts that earned attention." },
] as const;

export const HOW_QUOTE = {
  lead: "Built for traders who value clarity, not noise.",
  body: "Less guessing. More discipline. A stricter first pass.",
} as const;

/* -------------------------------- mid band -------------------------------- */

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
    { text: "Invite-only TradingView indicator", tag: null },
    { text: "Proprietary RC Score (0–100)", tag: null },
    { text: "Skip / Clear / Watch triage", tag: null },
    { text: "Structure, range & context analysis", tag: null },
    { text: "Any market & timeframe", tag: null },
    { text: "10-Chart Attention Journal", tag: null },
    { text: "Setup guide & state orientation", tag: null },
    { text: "Private Beta Desk & founder support", tag: null },
    { text: "Calibration + updates during beta", tag: null },
  ],
} as const;

export const EXAMPLES = {
  eyebrow: "Real Chart Examples",
  lead: "How RangeClarity filters noise and highlights what matters.",
  cards: [
    { state: "SKIP" as GateState, seed: 131, character: "fade" as const, caption: ["Weak structure,", "no momentum"] },
    { state: "WATCH" as GateState, seed: 173, character: "chop" as const, caption: ["Chop zone,", "needs confirmation"] },
    { state: "CLEAR" as GateState, seed: 167, character: "trend-up" as const, caption: ["Strong trend,", "aligned structure"] },
  ],
  moreHref: LINKS.guide,
  moreLabel: "View more examples",
} as const;

/* --------------------------------- pricing --------------------------------- */

/** Mirrors lib/payments/plans.ts — labels/prices are the live truth.
 *  CTAs route through /beta so the existing signup → Lemon Squeezy flow is used. */
export const PRICING = {
  eyebrow: "Simple Pricing. Powerful Edge.",
  microcopy: "Hosted checkout by Lemon Squeezy · TradingView access granted manually after payment confirmation and review (typically 24–48h during beta).",
  freeNote: { pre: "Not ready yet?", label: "See the Free Preview", href: LINKS.freePreview, post: "— preview notes, sample Report Cards and product updates. $0, lead capture only." },
  plans: [
    {
      id: "beta_29",
      kicker: "Standard Beta",
      blurb: "Everything you need to scan smarter and review with more discipline.",
      price: "$29.90",
      cadence: "one-time",
      features: [
        "Invite-only TradingView indicator",
        "Skip / Watch / Clear + RC Score",
        "Any market, any timeframe",
        "10-Chart Attention Journal",
        "Setup guide & state orientation",
        "Private Beta Desk after review",
      ],
      cta: "Get Beta Access",
      href: LINKS.primaryCta,
      popular: false,
    },
    {
      id: "pro_beta_49",
      kicker: "Extended Beta",
      blurb: "Deeper service, calibration depth, and priority support.",
      price: "$49.90",
      cadence: "one-time",
      features: [
        "Everything in Standard Beta",
        "Sample Report Card Pack",
        "Founder Calibration Notes",
        "Priority feedback review",
        "Deeper setup guidance",
        "Earlier iteration notes",
      ],
      cta: "Get Extended Beta",
      href: LINKS.extendedCta,
      popular: true,
    },
  ],
} as const;

/* ----------------------------------- FAQ ----------------------------------- */

export const FAQS = [
  {
    q: "What is RangeClarity?",
    a: "A TradingView clarity layer that filters current chart structure into SKIP, WATCH, or CLEAR with the reason attached.",
  },
  {
    q: "What do the three states mean, and why can a session have no CLEAR?",
    a: "SKIP has not earned deeper attention; WATCH retains a named unresolved piece; CLEAR passed a strict attention threshold. CLEAR is rare, and a valid session may contain none. No state is an instruction.",
  },
  {
    q: "Is the homepage scanner live market data?",
    a: "No. The demo on this page runs on controlled example data to show how a session reads. The product itself runs on your own TradingView charts.",
  },
  {
    q: "What is in Free Preview?",
    a: "Preview notes, sample Report Cards, product updates, and lead capture only. It has no live TradingView access, invite-only indicator access, checkout, or Private Beta Desk.",
  },
  {
    q: "What differs between Standard and Extended?",
    a: "Standard is the complete core beta. Extended adds the Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, and earlier product iteration notes.",
  },
  {
    q: "When is TradingView access granted?",
    a: "After payment confirmation and manual review, typically within 24–48 hours during beta.",
  },
  {
    q: "What is the Private Beta Desk?",
    a: "A paid-only, manually invited, Discord-backed onboarding, setup, product-feedback, and calibration space with no public invite.",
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
  { icon: "nosignals", text: "No Signals. No Predictions." },
] as const;

export const FOOTER_LEGAL = [
  { label: "Disclaimer", href: LINKS.disclaimer },
  { label: "Terms", href: LINKS.terms },
  { label: "Privacy", href: LINKS.privacy },
  { label: "FAQ", href: LINKS.faqPage },
  { label: "Feedback", href: LINKS.feedback },
] as const;

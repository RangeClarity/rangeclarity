/**
 * COPY LOCK (source of truth for public language).
 * Doctrine per spec §6: CLEAR / WATCH / SKIP, Weakest Lens, no scores, no
 * predictions, no trade calls. "RC Score" is intentionally NOT used.
 */

export const HERO = {
  headline: "Find what truly deserves your attention.",
  sub: "Most charts do not deserve it today. RangeClarity filters your TradingView watchlist into CLEAR, WATCH, and SKIP — then explains what changed and which lens is limiting.",
  trust: "No signals. No predictions. Just structure.",
  resultLine: "10 charts → 3 deserve a closer look.",
} as const;

export const DISCLAIMER = {
  illustrative: "Interactive product preview using illustrative chart data.",
  runsInTradingView: "The purchased beta product runs inside TradingView.",
} as const;

export const DOCTRINE = {
  clear: "CLEAR — rare, structurally clean. Permission to inspect, never a trade.",
  watch: "WATCH — one condition away. The Weakest Lens names it.",
  skip: "SKIP — not today, and you see why.",
} as const;

export const STEPS = [
  {
    n: "01",
    title: "Scan your watchlist",
    body: "Run your TradingView watchlist through a stricter first pass. Every chart gets one verdict.",
  },
  {
    n: "02",
    title: "Filter weak conditions",
    body: "Most charts are quietly set aside. The weakest structural condition can cap a chart, no matter how strong the rest looks.",
  },
  {
    n: "03",
    title: "Inspect the reason",
    body: "For the few that remain, see what changed and which lens is limiting — then decide where your attention goes.",
  },
] as const;

/** Claim-safe FAQ — adapted from production copy with score language removed. */
export const FAQS: { q: string; a: string }[] = [
  {
    q: "Does RangeClarity give signals?",
    a: "No. RangeClarity does not tell you what to buy, sell, hold, or trade. It helps decide whether a chart deserves attention before deeper review — with the reason attached. No signals. No targets. No trade calls.",
  },
  {
    q: "What do CLEAR, WATCH, and SKIP mean?",
    a: "Attention states. SKIP: the chart has not earned focus, and you see why. WATCH: one condition away — the Weakest Lens names it. CLEAR: rare, structurally clean. States describe attention, never action. SKIP does not mean price cannot move. CLEAR does not mean buy.",
  },
  {
    q: "What is the Weakest Lens?",
    a: "RangeClarity reads several structural lenses — Structure, Momentum, Location, Extension, Regime, and Zone Quality. The weakest one can limit the whole chart: strengths elsewhere do not erase a critical weakness. The Weakest Lens is what to resolve before a chart earns attention.",
  },
  {
    q: "Why is CLEAR rare?",
    a: "Because false confidence is the enemy. If too many charts are CLEAR, the filter is too generous. Some scans produce no CLEAR charts — that is the point.",
  },
  {
    q: "What if a SKIP chart moves later?",
    a: "SKIP is an attention decision, not a prediction about future price. The product is built to reject weak attention, not to forecast.",
  },
  {
    q: "Is the demo on this page the real product?",
    a: "No. The interactive scanner here uses illustrative chart data to show how the filter behaves. The purchased beta product runs inside TradingView on your real charts.",
  },
  {
    q: "How do I get access?",
    a: "Register with your exact TradingView username, complete the checkout hosted by Lemon Squeezy, and after payment confirmation a real person reviews and grants invite-only access manually — typically within 24–48 hours during beta. Access is not instant or automatic.",
  },
  {
    q: "What does Free Preview include?",
    a: "Preview notes, product updates, limited sample previews, and beta availability updates. It is preview and lead capture only — no live TradingView access, no invite-only indicator access, no checkout, no trial.",
  },
  {
    q: "Is this financial advice?",
    a: "No. RangeClarity is an educational market-structure tool. It makes no performance promises. Markets carry risk; decisions and outcomes are your own.",
  },
];

export const FINAL = {
  headline: "Your next chart should earn your attention.",
} as const;

import type { Page } from "@playwright/test";

/**
 * Copy-truth helpers for the RangeClarity funnel.
 *
 * The funnel legitimately uses REJECTION language ("No signals", "No
 * targets", "does not claim win rates", "Do I get instant access? No.").
 * scanForbidden() therefore reports a match only when the surrounding
 * context does NOT negate it: a negation word within the preceding
 * window, or a question mark right after (FAQ question form).
 */

const NEGATION_WINDOW = 90;
const NEGATION_RE =
  /\b(no|not|never|none|without|zero|don'?t|doesn'?t|does not|won'?t|isn'?t|aren'?t|rejects?|claim(s|ed)?)\b/i;

export type ForbiddenHit = { pattern: string; excerpt: string };

export function scanForbidden(
  text: string,
  patterns: RegExp[],
  { allowNegated = true }: { allowNegated?: boolean } = {},
): ForbiddenHit[] {
  const hits: ForbiddenHit[] = [];
  for (const pattern of patterns) {
    const re = new RegExp(pattern.source, pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g");
    for (const match of text.matchAll(re)) {
      const start = match.index ?? 0;
      const before = text.slice(Math.max(0, start - NEGATION_WINDOW), start);
      const after = text.slice(start + match[0].length, start + match[0].length + 20);
      const negated = allowNegated && (NEGATION_RE.test(before) || after.trimStart().startsWith("?"));
      if (!negated) {
        hits.push({
          pattern: pattern.source,
          excerpt: text.slice(Math.max(0, start - 40), start + match[0].length + 40).replace(/\s+/g, " "),
        });
      }
    }
  }
  return hits;
}

/** Visible body text of the page (excludes script/style/head noise). */
export async function bodyText(page: Page): Promise<string> {
  return page.evaluate(() => document.body.innerText);
}

/**
 * Stale pricing / access copy that must NEVER appear on the live funnel,
 * in any context (negated or not).
 */
export const HARD_FORBIDDEN: RegExp[] = [
  /7-Day Free Access/i,
  /7[- ]day (live )?access/i,
  /\$19\b/,
  /\$39\b/,
  /\$29\/mo/i,
  /\$49\/mo/i,
  /Pro Beta/,
  /free TradingView access/i,
];

/**
 * Risky trade/performance claims. Allowed only in negated/rejection form
 * ("No targets", "does not claim win rates", FAQ questions).
 */
export const CLAIM_PATTERNS: RegExp[] = [
  /win[- ]rates?\b/i,
  /\bprofits?\b/i,
  /\bprofitable\b/i,
  /\bentries\b/i,
  /\bexits\b/i,
  /\btargets?\b/i,
  /\bpredictions?\b/i,
  /\bpredicts?\b/i,
  /performance (claims?|results?|promises?)/i,
  /instant access/i,
];

/** No horizontal overflow (small slack for scrollbar rounding). */
export async function horizontalOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  );
}

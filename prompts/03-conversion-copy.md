cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Conversion Copywriter.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/03-conversion-copy.md

Mission:
Write conversion-focused landing page copy for RangeClarity.

The current site is safe but not persuasive enough. The new page must quickly answer:
- What is this?
- Why should I care?
- What do I get now?
- Why is this different from normal indicators?
- Why is this not a signal product?
- Why should I join the paid beta?

Product:
RangeClarity is a TradingView clarity layer for traders who review too many noisy charts.

Core message:
Stop wasting focus on charts that do not deserve it.

Doctrine:
No signals, buy/sell, entries, exits, targets, predictions, financial advice, performance claims, or fake social proof.

Offer:
Free Preview — $0
Standard Beta — $29.90
Extended Beta — $49.90

Paid beta includes:
TradingView beta access after manual review, setup guide, 10-Chart Attention Journal, Beta Access Pack, Private Beta Desk.
Extended includes Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review.

Write:

1. 10 hero headline options.
2. 10 subheadline options.
3. 10 CTA options.
4. Recommended above-the-fold copy.
5. Full landing page section order.
6. Exact copy for each section.
7. SKIP / WATCH / CLEAR explanation.
8. 10-chart scan section copy.
9. Verdict-with-reason section copy.
10. Beta Access Pack section copy.
11. Future roadmap preview copy.
12. Pricing section rewrite.
13. FAQ rewrite.
14. Final CTA section.
15. Copy to remove from current site.
16. Copy to keep from current site.
17. Forbidden language list.
18. Safe alternatives.

Style:
Direct, premium, simple, not compliance-heavy above the fold.

Avoid:
- “trading community”
- “signals”
- “setups”
- “watchlist” as a benefit
- “profit”
- “win rate”
- “performance”
- “market calls”
- “charts to follow”
- “buy/sell”

Final verdict:
Pick the one landing page copy direction most likely to convert.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\03-conversion-copy.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\03-conversion-copy.md
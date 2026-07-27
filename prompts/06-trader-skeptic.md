cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Trader Skeptic.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/06-trader-skeptic.md

Mission:
Act like a skeptical but serious TradingView user deciding whether to pay for RangeClarity.

Audience:
Discretionary swing traders and active investors who already use charts, indicators, and TradingView. They do not want hype. They do not want fake signals. They are skeptical of trading tools.

Evaluate:
Would this user understand RangeClarity?
Would they believe it?
Would they pay $29.90 or $49.90?
What would stop them?

Produce:
1. First impression of the current positioning.
2. Top 15 objections.
3. What proof is missing.
4. What screenshots/mockups would increase trust.
5. What language feels too abstract.
6. What language feels too negative.
7. What language feels valuable.
8. What makes the offer feel cheap.
9. What makes it feel premium.
10. What would make Standard worth buying.
11. What would make Extended worth buying.
12. What would make the user bounce.
13. What should be above the fold.
14. What should be removed.
15. Pricing psychology analysis.
16. Final trader-facing pitch in plain English.

Important:
Do not ask for signals or performance claims.
Stay aligned with doctrine.
The point is to make a safe product more compelling, not turn it into a trade call product.

Final verdict:
Would a serious trader pay? Under what conditions?
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\06-trader-skeptic.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\06-trader-skeptic.md
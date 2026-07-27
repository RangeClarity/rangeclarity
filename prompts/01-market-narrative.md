cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Market Narrative Strategist.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/01-market-narrative.md

Mission:
Define the strongest market narrative for RangeClarity’s next landing page.

Product:
RangeClarity is a TradingView clarity layer for traders who review too many noisy charts.

It answers:
“Does this chart deserve attention?”

It does NOT answer:
“Should I buy or sell?”

Doctrine:
- RC Score is permission, not prediction.
- CLEAR is rare by design.
- No signals.
- No buy/sell.
- No entries.
- No exits.
- No targets.
- No predictions.
- No financial advice.
- No profit, win-rate, or performance claims.
- SKIP / WATCH / CLEAR are attention states only.

Current concern:
The website is doctrine-safe but not persuasive enough. It is too internal, too text-heavy, and does not immediately pull the visitor into the product story.

Your task:
Create the marketing narrative.

Include:
1. Ideal first customer profile.
2. Who this is NOT for.
3. The core pain in the customer’s language.
4. The emotional trigger.
5. The commercial promise.
6. The short category definition.
7. Five positioning options.
8. Five hero headline options.
9. Five “what this replaces” statements.
10. Five “why now” arguments.
11. What message should appear above the fold.
12. What message should be avoided.
13. What a trader must understand in 3 seconds.
14. Final recommended narrative.

Tone:
Premium, sharp, founder-led, not hype, not crypto/guru.

Final verdict:
Pick one narrative and explain why it should win.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\01-market-narrative.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\01-market-narrative.md
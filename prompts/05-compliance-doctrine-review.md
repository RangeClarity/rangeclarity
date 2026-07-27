cd C:\Users\USER\Claude\Projects\RangeClarity

@'
You are Codex acting as RangeClarity Compliance Skeptic.

This is planning/spec work only.

Do not edit app code.
Do not stage.
Do not commit.
Do not push.
Do not touch Pine, payments, APIs, package files, tests, or runtime files.

Write your output only to:
reports/landing-lab-parallel/05-compliance-doctrine-review.md

Mission:
Aggressively review the planned landing page, offer, X content, Beta Desk, and product packaging for doctrine/compliance risk.

RangeClarity doctrine:
- Answers: “Does this chart deserve attention?”
- Does not answer: “Should I buy or sell?”
- RC Score is permission, not prediction.
- CLEAR is rare by design.
- No signals.
- No buy/sell.
- No entries.
- No exits.
- No targets.
- No stop loss.
- No predictions.
- No financial advice.
- No profit, win-rate, or performance claims.
- No fake testimonials.
- No fake social proof.
- SKIP / WATCH / CLEAR are attention states only.

Review risk areas:
1. Landing page hero.
2. Noisy chart visuals.
3. 10-chart scan.
4. Verdict anatomy.
5. Pricing.
6. Beta Access Pack.
7. Sample Report Cards.
8. Founder Calibration Notes.
9. Discord Beta Desk.
10. X content.
11. Future roadmap.
12. Manual access workflow.

Output:
1. Top 20 risky phrases to avoid.
2. Safe replacement language.
3. What words are allowed only in rejection form.
4. What visuals are risky.
5. What colors are risky.
6. What product claims are risky.
7. What must be stated clearly.
8. How to make Sample Report Cards safe.
9. How to make Discord safe.
10. How to keep X content sharp but safe.
11. Compliance-safe FAQ suggestions.
12. Final go/no-go criteria.

Be harsh.
Assume a skeptical reviewer is reading the site.
Call out anything that could imply advice, signals, market calls, performance, or fake authority.

Final verdict:
List hard blockers and soft warnings for the landing repositioning sprint.
'@ | Set-Content -Encoding UTF8 prompts\landing-lab-parallel\05-compliance-doctrine-review.md

codex exec -C . -s workspace-write < prompts\landing-lab-parallel\05-compliance-doctrine-review.md
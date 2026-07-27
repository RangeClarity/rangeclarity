# No-Signal Trader Trust Compliance

## Purpose

Keep RangeClarity serious, compliant, and trustable for traders by preventing signal-like language, fake proof, and false confidence.

## When To Use

Use this skill for all website copy, product proof, pricing, beta materials, FAQ, emails, social moments, and visual metaphors that could imply trading advice.

## What To Inspect

- All changed app copy
- CTA labels and button destinations
- mock product UI labels
- FAQ and disclaimer language
- Beta Access Pack descriptions
- social links and community wording
- banned-string scans in `app`, `lib`, `components`, and `tests`

## Implementation Principles

- The product answers: "Does this chart deserve attention?"
- It does not answer: "Should I buy or sell?"
- RC Score is permission, not prediction.
- SKIP / WATCH / CLEAR are attention states, never actions.
- High scores must be rare.
- False confidence is the enemy.
- Use rejection language plainly and often enough: no signals, no targets, no predictions.
- Serious trader trust beats hype.

## Pass Criteria

- No buy/sell language except explicit rejection.
- No entries, exits, targets, stop loss, profit, win rate, performance, or prediction claims except explicit rejection.
- No fake testimonials, user counts, community counts, performance screenshots, or social proof.
- No "AI" feature claims.
- No market commentary, charts to follow, watchlists, or trade ideas.
- Any real ticker labels are clearly illustrative UI labels, not recommendations.
- Founder Calibration Notes are framed as product calibration only.

## Fail Criteria

- "Clear means trade", "watch this chart", "best setup", "edge", "profitable", "market call", or "trade idea".
- "Discord" as public community/social proof rather than carefully framed private Beta Desk.
- "guaranteed", "proven", "win rate", or similar trust-breaking claims.
- Copy that makes manual review sound like exclusivity hype instead of accountability.

## RangeClarity Examples

- Good: "No instruction. No entry. No target."
- Good: "CLEAR means closer review, not action."
- Good: "Private Beta Desk is for onboarding, setup help, product feedback, and calibration examples."
- Good: "Not a signal room. No market calls. No trade ideas."
- Risky: "charts to watch", "private signal room", "priority trade alerts".

## Forbidden Moves

- Do not add AI claims.
- Do not add social proof unless it is real and founder-approved.
- Do not imply market edge through Extended Beta.
- Do not use green/red semantics for trading outcomes.
- Do not use aggressive hype, urgency, or guru language.

## Mobile Checks

- Is compliance text legible where risk appears?
- Are no-signal statements visible near product proof and pricing?
- Does truncation hide important qualifiers?
- Do CTAs remain clear without sounding like trade commands?

## Final Gate Questions

- Could a skeptical trader trust this?
- Could a regulator mistake this for advice?
- Does any copy imply outcome, timing, or action?
- Did we preserve RangeClarity's restraint?
- Is the page more memorable without becoming hype?


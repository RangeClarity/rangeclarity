# 02 - Sample Report Card Pack Writer

Runner: Claude

## Context

RangeClarity is a TradingView market-structure clarity product. It answers "Does this chart deserve attention?" It does not answer what a trader should do.

SKIP / WATCH / CLEAR are attention states only. CLEAR is rare by design. WATCH is not a trade setup. SKIP is not a prediction that price cannot move.

Extended Beta includes the Sample Report Card Pack. The pack must feel concrete and useful, but it must not become market commentary, trade examples, recommendations, or performance proof.

## Task

Create:

`output/beta-proof-sprint/SAMPLE_REPORT_CARD_PACK_v1.md`

Write five sample Report Cards:

1. SKIP - no structure.
2. SKIP - late chase / stretched move.
3. WATCH - one missing participation/volume piece.
4. WATCH - structure forming but not clean.
5. CLEAR - rare, structurally clean, still not action.

Each sample must include:

- Chart label.
- Timeframe.
- State.
- Score band.
- Missing Piece.
- Phase.
- Chase.
- Why RangeClarity read it this way.
- What this does NOT mean.
- User learning takeaway.

Use illustrative labels. Real ticker-like labels are allowed only if clearly framed as illustrative product UI, not recommendations.

## Constraints

- Create exactly one file.
- Do not edit app code, Pine, package files, payments, APIs, or existing files.
- Do not use real market commentary.
- Do not include entry, exit, target, stop-loss guidance, PnL, outcomes, backtests, or performance.
- Do not say CLEAR means action.
- Do not say WATCH means prepare to act.
- Keep the pack concise: approximately 1,500-2,500 words.

## Output Format

File structure:

1. `# RangeClarity - Sample Report Card Pack`
2. `v1.0 - beta`
3. Safety note.
4. `## How To Read These Examples`
5. Five `## Example N - STATE: short label` sections.
6. `## Pattern Summary`
7. `## Safety Reminder`

## Forbidden Language

Forbidden as product language:

- buy, sell, long, short, entry, exit, target, stop loss
- signal, alert to act, trade idea, market call, chart to watch
- win rate, profit, performance, return, guarantee
- financial advice
- public Discord invite
- user counts or testimonials

Allowed only as rejection language:

- "No signals."
- "No targets."
- "Not financial advice."
- "This does not mean buy or sell."

## Acceptance Criteria

- [ ] Exactly five examples.
- [ ] Two SKIP, two WATCH, one CLEAR.
- [ ] Every example has all required fields.
- [ ] CLEAR is framed as attention permission only.
- [ ] No example reads like a market recommendation.
- [ ] The file can be handed to an Extended Beta user as-is.


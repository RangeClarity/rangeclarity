# RangeClarity — Product Truth v1

Status: **Binding shared input**  
Scope: Visual Product Forge concepts, website, screenshots, motion, copy, and implementation handoff.

## Product role

RangeClarity is a premium TradingView market-structure clarity product. It gives charts a stricter first pass before deeper analysis.

It answers:

> **Does this chart deserve attention?**

It does not answer:

> Should I buy, sell, enter, exit, or act?

## Doctrine

- `RC Score is permission, not prediction.`
- High scores must be rare.
- False confidence is the enemy.
- The weakest structural lens limits what the chart may earn.
- This is not additive confluence or a count of positive indicators.
- Most charts should resolve to `SKIP`.
- Some may earn `WATCH`.
- `CLEAR` is rare.
- Zero `CLEAR` is a complete, valid result.
- `Simple chart. Complex engine.`
- `Clarity over noise.`

## State meanings

| State | Canonical meaning | Never imply |
|---|---|---|
| `SKIP` | The chart has not earned further attention in this review pass. | Bearish, invalid, unable to move, or failed. |
| `WATCH` | Structure deserves attention, but one binding condition remains unresolved. | Get ready, imminent breakout, or upcoming trade. |
| `CLEAR` | Structure currently permits closer attention and deeper analysis. | Buy, sell, execute, safe, guaranteed, or profitable. |

## Product anatomy and hierarchy

1. **State** — strongest and first-read output.
2. **Why not higher? / Missing Piece** — second-strongest; the binding reason.
3. **Chart evidence** — dominant analytical surface.
4. **Phase** — supporting structural context.
5. **Chase** — supporting extension context.
6. **Instruction** — always `None`; the product does not prescribe action.
7. **Session Result** — session-level summary, separate from chart State.
8. **Reasoning** — narrow, useful, and subordinate to evidence.
9. **Queue** — secondary navigation, closed by default.

## Frozen architecture

- Architecture family: `ARCH-3 Review Bench / Attention Desk`.
- State Gate is load-bearing.
- Missing Piece must visibly answer why the State is not higher.
- Chart is the largest and brightest evidence surface.
- Session Result is not a fourth chart State.
- Queue is not a watchlist, ranking, screener, or discovery surface.
- Do not reopen ARCH-1, ARCH-2, hybrids, or alternative product categories during this sprint.

## Capability boundaries

Do not add or imply:

- buy/sell calls;
- entries, exits, targets, stops, or trade management;
- price prediction, market calls, or future outcomes;
- opportunities, winners, rankings, or charts to follow;
- portfolio, order ticket, news feed, alerts, watchlist, screener, or terminal;
- AI chat or AI-powered claims;
- live Pine synchronization, live market feed, or TradingView synchronization unless implemented and independently verified;
- volume as a scored lens;
- fabricated RC Score values or unsupported chart-coordinate explanations;
- profit, return, win-rate, performance, or financial-advice claims.

Historical or fictional UI must be labeled:

> `Illustrative product UI · Fictional chart data`

## Business truth

- `Standard Beta — $29.90`
- `Extended Beta — $49.90`
- Checkout is hosted by Lemon Squeezy.
- TradingView access is granted manually after payment confirmation and review.
- Do not state a billing cadence unless independently verified.
- Do not imply instant or automatic access.
- Free Preview is preview content, product updates, and lead capture only.
- Free Preview does not include live TradingView access or invite-only indicator access.
- Do not call Free Preview a free trial or seven-day access.
- No invented testimonials, user counts, community links, adoption claims, or social proof.

## Fixed showcase fixture

- Chart: `Meridian 08`
- Timeframe: `1D`
- State: `WATCH`
- Statement: `Structure is visible. Confirmation is not.`
- Missing Piece label: `Why not higher?`
- Missing Piece: `Breakout not confirmed`
- Phase: `Breakout Watch`
- Chase: `Low`
- Instruction: `None`
- Session: `8 SKIP · 2 WATCH · 0 CLEAR`
- Completed result: `0 of 10 charts earned CLEAR.`

## Precedence

Product truth overrides visual novelty, conversion pressure, reference imitation, and agent preference. A candidate that violates doctrine is ineligible regardless of craft.


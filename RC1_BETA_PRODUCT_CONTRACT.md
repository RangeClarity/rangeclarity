# RangeClarity RC-1 Beta — Product Contract (LOCKED)

*Status: contract only. No Pine, no implementation, no tests, no new references until approved.*

**Core decision:** RC-1 Beta is a **Quiet Chart Triage Indicator.** It answers *"Does this chart deserve attention?"* — never *"Should I buy or sell?"*

**Locked doctrine:** No buy/sell · no arrows · no targets · no prediction · no profit optimization · high clarity is rare · false confidence is the enemy · weak/noisy/extended/conflicting charts never get Clear · the visual layer stays calm · most charts keep the indicator quiet.

## 1. Product promise

RangeClarity reads a TradingView chart and tells you, at a glance, whether it is clean enough to deserve a closer look — it triages charts, it does not call trades.

## 2. User read in 3 seconds

One mark, one word. The user learns only this: **skip it, watch it, or look closer.** No price, no direction, no action — and on most charts, nothing to react to.

## 3. The three states

**Avoid / Skip** — the default.

- Means: the chart is weak, noisy, conflicting, or over-extended; not worth attention now.
- Appears: whenever any lens vetoes or nothing lines up — most charts, most of the time.
- Looks like: dim/neutral mark, no zones, dashboard collapsed. The chart stays quiet.
- Never implies: "short it" or "bad asset" — only "not now."

**Watch** — something is forming, not confirmed.

- Means: structure or compression is building, or a breakout is unconfirmed.
- Appears: when one or two lenses align but a binding constraint still caps the score (e.g. breakout attempt → 60).
- Looks like: a single muted mark + state word; still calm.
- Never implies: "get ready to buy" or that a move is coming.

**Clear** — rare, earned.

- Means: structure, regime, and location agree and no lens vetoes.
- Appears: only when the weakest lens still sits high — uncommon even inside a trend.
- Looks like: one calm, legible mark. Confident, never loud.
- Never implies: "buy now," "high-probability trade," or any target/direction.

## 4. Visual hierarchy

1. **First — the Clarity Mark:** one small state-colored glyph. The whole product in one symbol.
2. **Second — the state word:** Skip / Watch / Clear.
3. **Third — one reason:** the binding constraint (the *why_not_higher*).
4. **Debug only:** score number, per-lens ceilings, regime internals, S/R geometry.

It must not read as a drawing tool: no persistent S/R boxes and no dense table as the headline — a calm status, not a generic S/R script.

## 5. Layer architecture

Each layer below as: *purpose · inputs → outputs · chart / dashboard / hidden · acceptance.*

- **L1 — Visual Product Foundation:** the calm shell that carries state. State + reason → mark, word, color system. Chart: corner mark + word · Dash: collapsed · Hidden: all numerics. **Accept:** a blank or messy chart looks quiet; no boxes.
- **L2 — Trend Structure:** is there real directional structure? Price, EMA slope, swings → structure present/absent + internal bias. Chart: none · Dash: "Structure: none/forming/clear" · Hidden: slope values. **Accept:** choppy price reads "no structure."
- **L3 — Regime / Chop:** expansion vs compression vs chop; veto Clear in chop. ADX/DMI + EMA-slope gate → regime label + chop veto. Chart: none · Dash: "Regime" · Hidden: ADX/DMI values. **Accept:** a high-ADX spike with erratic slope never reads Expansion → Clear.
- **L4 — Location / Extension:** where in range; over-extended? Range position, distance from mean → location class + extension veto. Chart: an earned zone only when it matters · Dash: "Location" · Hidden: % + S/R geometry. **Accept:** an extended chart cannot reach Clear.
- **L5 — Score / Reasons:** negative-first lens-cap score (min of ceilings) + binding reason. Lens ceilings → state (Skip/Watch/Clear) + why_not_higher. Chart: mark + one reason · Dash: score secondary · Hidden: per-lens ceilings. **Accept:** weakest lens caps; no additive confluence; Clear rare.
- **L6 — Validation:** confirm the doctrine holds on real charts. Manual 30-chart TradingView gate → pass/fail. Chart / Dash / Hidden: none. **Accept:** chop-after-spike ≠ Clear; fresh breakout = Watch; smooth confirmed uptrend can reach Clear.

## 6. Remove or hide from current beta

- **S/R boxes:** drop as the default headline; zones become earned and rare, off by default.
- **Long dashboard:** collapse the 10-row table to state + one reason; full table behind a debug toggle.
- **Score-first UI:** demote the score to secondary; the state word leads.
- **Noisy rows:** Momentum, Zone Str., Confidence #, Context, Note → fold into one reason or hide.
- **Debug details:** behind a single "Show details" input, off by default.
- **Over-frequent zones:** zones must be earned; never persistent S/R drawing.

## 7. Minimal beta experience

The smallest beta that feels valuable:

- a **Clarity Mark** (one glyph, state color)
- a **state word** (Skip / Watch / Clear)
- **one main reason** (the binding constraint)
- a **secondary score** (small, muted)
- **hidden debug** (toggle, off by default)
- **earned zones only** (none by default)

Nothing else ships in beta.

## 8. Implementation sequence

Order is fixed: L1 → L2 → L3 → L4 → L5 → validation.

1. **L1 Foundation** — build the calm shell (mark + word + collapsed dash). Must not add logic or signals. Passes when a messy chart looks quiet and no boxes show.
2. **L2 Trend** — add structure detection feeding state. Must not add arrows or direction calls. Passes when chop shows "no structure."
3. **L3 Regime** — add slope-gated regime + chop veto. Must not let a high-ADX spike read Expansion. Passes when a chop-burst stays quiet.
4. **L4 Location** — add extension veto + earned zones. Must not draw persistent boxes. Passes when an extended chart can't reach Clear.
5. **L5 Score** — wire the lens-cap min score + reason. Must not switch to additive confluence. Passes when the weakest lens caps and Clear is rare.
6. **Validation** — run the 30-chart manual gate. Must not claim quality from synthetic data. Passes when the three gate cases hold.

## 9. Anti-scope-creep — must NOT be added to beta

Buy/sell or long/short language · arrows, triangles, entry markers · targets, stops, TP/SL · alerts that imply action · win-rate, backtest, or profit claims · multi-timeframe confluence stacking · new references or indicators · additive scoring · persistent S/R drawing · more than one mark per chart · settings sprawl.

## 10. Final acceptance criteria

The beta is acceptable only if:

- messy charts look quiet
- Watch is understandable
- Clear feels earned
- the chart is not cluttered
- the user understands *why_not_higher*
- it does not look like a generic S/R indicator
- no signal language appears anywhere

*Approve this contract before any Pine is written.*

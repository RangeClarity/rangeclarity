# RangeClarity — Three-Second Hero Storyboard v1

Status: **Binding shared input**

## Objective

Within three seconds, show:

1. Problem: most charts do not deserve attention.
2. Mechanism: RangeClarity compresses a session into `SKIP / WATCH / CLEAR`.
3. Outcome: Meridian 08 is `WATCH` because breakout confirmation is missing.
4. Next action: see the test or request beta access.

## Static from first paint

- Headline: `Most charts do not deserve attention today.`
- Support: `RangeClarity turns chart structure into one attention state — SKIP, WATCH, or CLEAR — and shows what is still missing.`
- Primary CTA: `See the 10-Chart Test`
- Secondary CTA: `Get Beta Access`
- Trust line: `No signals. No prediction. Just chart clarity.`

Headline and CTA never move during the sequence.

## Timeline

| Time | Stage | Visible action | Required understanding |
|---:|---|---|---|
| `0.00–0.30s` | Noise | Ten equal-weight chart representations appear with static copy. | Too many charts compete for attention. |
| `0.30–0.85s` | Compress | The ten charts tighten into one controlled session field. | The product evaluates a set, not a cherry-picked chart. |
| `0.85–1.25s` | Withhold | Eight lose contrast/area and resolve to quiet SKIP; two retain sharpness. | Most charts are filtered out. |
| `1.25–1.80s` | Retain | `8 SKIP · 2 WATCH · 0 CLEAR` becomes visible. | CLEAR is rare; zero is valid. |
| `1.80–2.25s` | Expand | `Meridian 08 · 1D` becomes the dominant evidence plane. | This chart earned inspection. |
| `2.25–2.60s` | Lock | State Gate settles at `WATCH`; CLEAR remains beyond a firm boundary. | WATCH is a verdict, not buy. |
| `2.60–2.85s` | Explain | Statement and `WHY NOT HIGHER? Breakout not confirmed` reveal. | The binding reason is clear. |
| `2.85–3.00s` | Resolve | Indigo Session Result shows `0 of 10 charts earned CLEAR.` | The session saved attention and completed honestly. |

## Resolved frame

At `3.00s`, the viewport simultaneously contains headline, session context, selected chart, `WATCH`, `Breakout not confirmed`, distribution, and primary CTA. Chart, State, and Missing Piece form one visual cluster.

## Mobile transformation

- Headline and primary CTA remain static.
- Eight SKIP charts compress into a concise count instead of unreadable thumbnails.
- Meridian 08 expands edge-to-edge.
- Compact State rail locks at WATCH.
- `Breakout not confirmed` is visible in the first viewport.
- No hover, autoplay completion, carousel, or Queue opening is required.

## Resilience

- JavaScript failure: render the complete resolved poster.
- Reduced motion: load directly into selected chart, WATCH, Missing Piece, distribution, and Session Result.
- Slow device: preserve semantic stages and remove blur/masks before removing meaning.
- If the fixture could be mistaken for live data, show `Illustrative product UI · Fictional chart data`.

## Proof captures

AntiGravity receives first paint, `1.25s`, `2.25s`, resolved `3.00s`, mobile resolved, and reduced-motion resolved screenshots.

Any missing answer for problem, mechanism, current State, binding reason, session result, or next action is `THREE_SECOND_FAIL`.


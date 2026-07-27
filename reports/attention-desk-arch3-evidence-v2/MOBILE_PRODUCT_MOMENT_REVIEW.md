# Mobile Product Moment Review

## Verdict

PASS for concept review at 430x932 and 390x844. The first viewport now communicates selected chart -> State -> binding reason -> real evidence.

## Measured layout

| Viewport | Chart start | Start ratio | Chart height | Height ratio | Result |
|---|---:|---:|---:|---:|---|
| 430x932 | 209px | 22.4% | 485px | 52.0% | PASS |
| 390x844 | 209px | 24.8% | 439px | 52.0% | PASS |

The figures apply to both variants after the final gate-spacing correction.

## First-viewport checks

- Minimal product header: PASS.
- Selected identity visible: PASS.
- State at display scale: PASS.
- State-specific sentence visible: PASS.
- Missing Piece visible: PASS.
- Real candlestick canvas visible: PASS.
- Chart begins before 25% viewport height: PASS.
- Chart occupies at least 50% viewport height: PASS.
- Session Result remains below chart: PASS.
- Dossier follows chart: PASS.
- Queue remains a sheet: PASS.
- No horizontal overflow: PASS.
- No visible text below 10px: PASS.
- Interactive touch targets at least 44x44: PASS.

## Visual review

The live candlestick geometry, real axes and restrained range lines provide the visual pull missing from the frozen SVG concept. The State Gate remains compact but readable after adding six pixels of vertical breathing room for the WATCH sentence. Evidence begins immediately below the gate rather than being displaced by Session Result or dossier content.

The chart readout is intentionally compact. It exposes source truth and measurable evidence, while lower-priority EMA fields collapse on mobile. This density is acceptable for founder selection, but should be retested with device font scaling before any runtime implementation.

## Interaction checks

- Previous/next remain available at the bottom without covering evidence.
- Queue opens from the header and closes with Escape.
- Queue rows keep 44px minimum targets.
- Chart supports crosshair, horizontal touch drag and pinch scaling.
- Selecting a Queue row updates the selected object as one transaction.

## Remaining decision

The founder should choose whether the product moment is stronger with calm immediate evidence (A) or the guided 800ms reveal (B). The architecture and data treatment do not need to change for that choice.


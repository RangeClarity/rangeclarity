# Frozen Responsive Contract

## Breakpoint behavior

### 1181px and wider

Full desktop Review Bench: product bar, 64px selected-object band, side-by-side evidence column and capped dossier. Queue is a 420px right overlay drawer.

### 981px–1180px

The same side-by-side ARCH-3 anatomy remains. Gutters, gap, dossier width, and gate columns tighten; chart hierarchy is not reduced.

### 781px–980px

Product bar and selected-object band remain. The dossier moves below the evidence column before chart width becomes unworkable. Queue remains a right overlay drawer. This is still ARCH-3 tablet behavior, not desktop miniaturization or an ARCH-1 sequence.

### 780px and below

Independent mobile composition: 106px product/Review Set header, 44–48px selected identity band, 150px compact State Gate, chart, dossier, normal-flow stepper, bottom Queue sheet.

## Mobile hard requirements

- State and Missing Piece visible before the chart.
- Chart begins at or before 42% of viewport height.
- Chart height at least 38% of viewport height.
- No horizontal overflow.
- Every visible button at least 44 × 44px.
- No visible type below 10px.
- Session Result remains below the chart and does not displace it.
- Bottom steppers are in normal flow and reserve safe-area padding; they cover no content.

## Verified measurements

| Viewport | Chart | Gate | Chart start | Chart height | Width pass |
|---|---:|---:|---:|---:|---:|
| 1440 × 1024 | 984 × 612 @ y355 | 986 × 176 | 34.7% | 59.8% | PASS |
| 1180 × 900 | 774 × 474 @ y371 | 776 × 192 | 41.2% | 52.7% | PASS |
| 1024 × 900 | 618 × 474 @ y371 | 620 × 192 | 41.2% | 52.7% | PASS |
| 900 × 900 | 858 × 478 @ y373 | 860 × 196 | 41.4% | 53.1% | PASS |
| 760 × 900 | 734 × 344 @ y333 | 736 × 150 | 37.0% | 38.2% | PASS |
| 430 × 932 | 404 × 356 @ y333 | 406 × 150 | 35.7% | 38.2% | PASS |
| 390 × 844 | 368 × 323 @ y329 | 370 × 150 | 39.0% | 38.3% | PASS |
| 360 × 800 | 338 × 312 @ y329 | 340 × 150 | 41.1% | 39.0% | PASS |

At every viewport the chart area exceeds the State Gate area, the document width equals viewport width, State/Missing Piece/identity/chart are present in the first viewport, Session Result exists, exactly one display-scale chart State word is visible, and type/touch audits have zero failures.

## Queue sizes

- Desktop reference drawer: 420 × 936.
- Mobile reference sheet at 430 × 932: 430 × 764 (82vh maximum).

The Queue is scrollable within its bounded ten-row body when the viewport cannot show every row simultaneously. It never becomes a horizontal dock, carousel, grid, or infinite list.

**VERDICT: PASS**


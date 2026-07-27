# Responsive and Screenshot QA

## Primary screenshot measurements

`First` reports whether State and Missing Piece both remain inside the first viewport. `Gap` is the shortest edge-to-edge distance between the display State word and Missing Piece. `Surfaces` counts persistent competing non-chart surfaces visible in the capture.

| Screenshot | Viewport / document width | Chart viewport | State Gate | Gap | Queue | First | Surfaces |
|---|---|---|---|---:|---|---|---:|
| ARCH-1 desktop WATCH closed | 1440×1024 / 1440 | 981×826 @ y135 | 401×321 | 94px | closed | yes/yes | 2 |
| ARCH-1 desktop WATCH open | 1440×1024 / 1440 | 981×826 @ y135 | 401×321 | 94px | 410×918 | yes/yes | 3 |
| ARCH-1 desktop zero-CLEAR | 1440×1024 / 1440 | 981×826 @ y135 | 401×321 | 94px | closed | yes/yes | 3 |
| ARCH-1 mobile WATCH closed | 430×932 / 430 | 404×360 @ y220 | 406×148 | 32px | closed | yes/yes | 2 |
| ARCH-1 mobile WATCH open | 430×932 / 430 | 404×360 @ y220 | 406×148 | 32px | 430×674 | yes/yes | 3 |
| ARCH-1 mobile zero-CLEAR | 390×844 / 390 | 368×328 @ y226 | 370×154 | 45px | closed | yes/yes | 2 |
| ARCH-3 desktop WATCH closed | 1440×1024 / 1440 | 992×598 @ y363 | 994×178 | 43px | closed | yes/yes | 3 |
| ARCH-3 desktop WATCH open | 1440×1024 / 1440 | 992×598 @ y363 | 994×178 | 43px | 400×866 | yes/yes | 4 |
| ARCH-3 desktop zero-CLEAR | 1440×1024 / 1440 | 992×598 @ y363 | 994×178 | 43px | closed | yes/yes | 4 |
| ARCH-3 mobile WATCH closed | 430×932 / 430 | 404×360 @ y220 | 406×148 | 21px | closed | yes/yes | 2 |
| ARCH-3 mobile WATCH open | 430×932 / 430 | 404×360 @ y220 | 406×148 | 21px | 430×674 | yes/yes | 3 |
| ARCH-3 mobile zero-CLEAR | 390×844 / 390 | 368×328 @ y226 | 370×154 | 17px | closed | yes/yes | 2 |

## Primary capture gates

All 12 primary captures pass:

- exact viewport width and height;
- document width equal to viewport width;
- no horizontal overflow or off-canvas content;
- no broken images/assets;
- no console or page errors;
- chart present and larger by area than the State Gate;
- one display-scale chart State only;
- State and Missing Piece visible in the first viewport;
- chart State and Session Result in separate components;
- Queue control and concept classification visible;
- zero touch targets below 44×44px on mobile;
- zero visible text below 10px.

## Mobile-first gate

| Architecture / viewport | Chart start | Start ratio | Chart height | Height ratio | Result |
|---|---:|---:|---:|---:|---|
| ARCH-1 · 430×932 | 220px | 23.6% | 360px | 38.6% | PASS |
| ARCH-1 · 390×844 | 226px | 26.8% | 328px | 38.9% | PASS |
| ARCH-3 · 430×932 | 220px | 23.6% | 360px | 38.6% | PASS |
| ARCH-3 · 390×844 | 226px | 26.8% | 328px | 38.9% | PASS |

Both finalists show selected identity, chart-level State, Missing Piece, the majority of the chart, and compact Session/Queue access before substantial scrolling. The zero-CLEAR mobile ledger does not displace the chart.

## Required intermediate and stress widths

| Architecture | Viewport | Chart | Gate | Overflow | Chart dominant | State/reason visible | Type <10px | Touch failures |
|---|---|---|---|---|---|---|---:|---:|
| ARCH-1 | 1180×900 | 804×712 @ y131 | 330×329 | none | yes | yes | 0 | — |
| ARCH-1 | 900×900 | 554×712 @ y131 | 300×343 | none | yes | yes | 0 | — |
| ARCH-1 | 360×800 | 338×328 @ y239 | 340×167 | none | yes | yes | 0 | 0 |
| ARCH-3 | 1180×900 | 794×482 @ y361 | 796×178 | none | yes | yes | 0 | — |
| ARCH-3 | 900×900 | 858×429 @ y344 | 860×165 | none | yes | yes | 0 | — |
| ARCH-3 | 360×800 | 338×328 @ y226 | 340×154 | none | yes | yes | 0 | 0 |

At 900px ARCH-3 turns the dossier into a shallow disclosure band before reducing chart width. ARCH-1 keeps its two-object grammar with a narrower capped spine. Both switch to independent mobile composition below 761px.

## Visual inspection

All 12 primary PNGs and both supporting PNGs were inspected at original resolution. No clipping, overlap, broken asset, unreadable selected row, dead chrome, equal card grid, chart occlusion, or signal-like mark remains. The Queue overlays secondary content without chart reflow. The supporting State Gate lab shows the constant Session Result; the Evidence Lens spike visibly carries its illustrative warning.

## Final verdict

Remaining risk: only Chromium was rendered; Safari/WebKit and Firefox are outside this isolated concept pass.

SHOOTOUT_BUILD: PASS  
ARCH_1_READY_FOR_FOUNDER_REVIEW: YES  
ARCH_3_READY_FOR_FOUNDER_REVIEW: YES  
EVIDENCE_LENS_FEASIBILITY: CONDITIONAL  
ARCHITECTURE_DECISION: UNRESOLVED  
READY_FOR_DIRECTED_SYNTHESIS: YES  
READY_FOR_IMPLEMENTATION: NO


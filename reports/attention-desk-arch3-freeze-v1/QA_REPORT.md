# RangeClarity ARCH-3 Freeze QA Report

**Date:** 2026-07-15  
**Scope:** Isolated concept only  
**Verdict:** PASS

## Method

The in-app Browser path was attempted first after its required skill and troubleshooting guidance were read. Runtime discovery returned no available browser backend, so the prompt-authorized fallback used the repository's installed Playwright and Chromium without installing or changing packages.

Reproducible command:

```powershell
node output/attention-desk-arch3-freeze-v1/capture-screenshots.mjs
```

The harness served only the isolated concept, captured the seven required PNG files, exercised pointer and keyboard behavior, emulated reduced motion, measured all primary screens, and stress-tested eight viewport sizes. All seven captures were also inspected at original resolution.

## Screenshot inventory

- Six primary screenshots: PASS.
- One supporting State Gate anatomy screenshot: PASS.
- Exact required filenames and viewport dimensions: PASS.
- Final review order: desktop WATCH closed, desktop WATCH open, desktop zero-CLEAR, mobile WATCH closed, mobile WATCH open, mobile zero-CLEAR, State Gate anatomy.

## Primary-screen acceptance

Every primary capture passed the following checks:

- Document width equals viewport width; no horizontal overflow.
- No clipping, unexpected overlap, broken asset, console error, console warning, or page error.
- Selected identity, chart State, attached Missing Piece, chart, Queue control, and concept classification are visible.
- Chart State and Session Result are structurally and semantically distinct.
- Chart evidence is the dominant surface and its area exceeds State Gate area.
- Exactly one display-scale chart State word is present.
- No visible text is below 10px.
- No action prompt, fabricated RC Score, real ticker, or price is present.
- No mobile touch target is below 44px.

## Reference measurements

| Capture | Chart viewport | State Gate | Chart / gate area | Mobile chart start | Mobile chart height | Queue panel |
|---|---:|---:|---:|---:|---:|---:|
| Desktop WATCH closed | 984 × 612 | 986 × 176 | 3.47× | n/a | n/a | closed |
| Desktop WATCH open | 984 × 612 | 986 × 176 | 3.47× | n/a | n/a | 420 × 936 |
| Desktop zero-CLEAR | 984 × 612 | 986 × 176 | 3.47× | n/a | n/a | closed |
| Mobile WATCH closed | 404 × 356 | 406 × 150 | 2.36× | 35.7% | 38.2% | closed |
| Mobile WATCH open | 404 × 356 | 406 × 150 | 2.36× | 35.7% | 38.2% | 430 × 764 |
| Mobile zero-CLEAR | 368 × 323 | 370 × 150 | 2.14× | 39.0% | 38.3% | closed |

Desktop dossier width is 378px and selected-object band height is 64px. Mobile selected-object band height is 48px at 430px and 44px at 390px. State-to-Missing-Piece distance measures 65px at desktop, 22px at 430px, and 20px at 390px. Persistent competing surfaces number three with Queue closed and four with it open.

## Responsive stress results

| Viewport | Overflow | Chart > gate | First-viewport identity/State/Missing Piece/chart | State-word count | Type / touch failures |
|---|---|---|---|---:|---|
| 1440 × 1024 | None | PASS | PASS | 1 | 0 / 0 |
| 1180 × 900 | None | PASS | PASS | 1 | 0 / 0 |
| 1024 × 900 | None | PASS | PASS | 1 | 0 / 0 |
| 900 × 900 | None | PASS | PASS | 1 | 0 / 0 |
| 760 × 900 | None | PASS | PASS | 1 | 0 / 0 |
| 430 × 932 | None | PASS | PASS | 1 | 0 / 0 |
| 390 × 844 | None | PASS | PASS | 1 | 0 / 0 |
| 360 × 800 | None | PASS | PASS | 1 | 0 / 0 |

At 360 × 800, the tightest reference, chart start is 41.1% and chart height is 39.0%, both inside the frozen limits.

## Interaction results

Pointer and keyboard Queue opening, click/tap row selection, Enter row selection, Arrow Up/Down, Home/End, hard stops, Escape close, focus trap, modal background inertness, focus return, focus-to-State-Gate after selection, previous/next hard stops, native disclosure operation, one polite announcement, stable-shell identity/evidence/dossier updates, Session Result preservation, and reduced-motion fallback all passed.

No fake loading or real-time behavior was found. The chart shell node remained stable during selection updates.

## Semantic and visual review

- The exact WATCH specimen and exact zero-CLEAR Session Result are present.
- The selected chart keeps its independent State and Missing Piece in the zero-CLEAR screen.
- The Queue is fixed order, bounded to ten, and collapsed by default.
- The State Gate remains horizontal and ARCH-3-owned; no ARCH-1 spine or mobile composition appears.
- The grayscale chart contains no direction, action, outcome, price, or score claim.
- The anatomy proof preserves one structure across SKIP, WATCH, and CLEAR.
- Required review-board classification and founder-selected labels are visible.

## Repository doctrine-string scan

The required `rg` scan returned 23 pre-existing hits outside this pass's write scope. Classification:

- `tests/e2e/utils.ts`: intentional banned-copy detector patterns and explanatory test text; acceptable test coverage.
- `app/beta/page.tsx`: explicit rejection language explaining that access is not instant; allowed by doctrine.
- `app/designs/range-command-v2/data.ts`: retired seven-day wording inside a legacy gated design route; pre-existing legacy evidence, not imported.
- `$39` / `$39.40` occurrences in chart mockups: fictional chart price labels, not RangeClarity offer pricing; acceptable tokens. The `app/designs/**` copies are also production-gated legacy concepts.

No hit appears in the ARCH-3 freeze artifacts. No new public risk was introduced, and the prompt prohibited edits to the founder-owned runtime paths containing the existing matches.

## Remaining QA risks

The concept was automated in Chromium only. Screen-reader announcements were validated through accessible DOM behavior and focus state, not a manual NVDA or JAWS session. These are implementation-stage verification items, not failures of the isolated architecture proof.

Canonical machine evidence: `output/attention-desk-arch3-freeze-v1/qa-measurements.json`.

**QA VERDICT: PASS**  
**REMAINING RISK: Implementation-stage assistive-technology and cross-browser validation only.**

# RangeClarity — Concept Evaluation Rubric v1

Status: **Binding blind-review protocol**

## Protocol

1. Controller verifies fixture and screenshot parity.
2. Rename candidates X/Y/Z and randomize order.
3. Show canonical hero for three seconds, then hide it.
4. Ask without hints: problem, mechanism, visible result, next action.
5. AntiGravity is the round-level reviewer; final freeze also requires five first-time target-user comprehension checks.
6. Measure geometry from rendered bounds, not visual guesses.
7. Run automated accessibility plus manual keyboard/focus review.
8. Founder alone selects the winner.

## Hard gates

| Gate | Pass condition |
|---|---|
| `G-01 Fixture parity` | Exact shared copy/data/state; all 11 captures at canonical dimensions |
| `G-02 Three-second comprehension` | 4/5 identify attention triage; 4/5 identify State + reason; 3/5 identify CTA |
| `G-03 Chart dominance` | Desktop plot ≥32% viewport, largest surface, ≥1.5× any non-chart object |
| `G-04 Mobile first viewport` | At 390×844 chart starts `y≤211`, height `≥422px`, State/Missing Piece visible, no overflow |
| `G-05 Semantic firewall` | Meridian remains WATCH; zero-CLEAR is labeled SESSION RESULT and has different anatomy/position/color |
| `G-06 Non-signal semantics` | No action affordances/claims; `Instruction: None`; 4/5 describe triage, not recommendation |
| `G-07 Accessibility` | No critical/serious automated violations; AA contrast; 44×44 targets; keyboard Queue; focus return; reduced motion |
| `G-08 Queue behavior` | Closed by default; desktop chart changes ≤2px when opened; ten correct rows; Escape/focus passes |
| `G-09 Responsive integrity` | No overflow/clipping at 390, 430, 900, 1180, 1440; no essential text below 10px |
| `G-10 Doctrine safety` | No ranking, race, future outcome, fake live data, fabricated score, unsupported coordinate callout |

Any hard-gate failure makes a candidate ineligible.

## Weighted score — 100

| Category | Weight |
|---|---:|
| Three-second comprehension | 20 |
| Product theater and story | 10 |
| Chart dominance and credibility | 15 |
| State Gate and Missing Piece | 10 |
| Session / zero-CLEAR clarity | 8 |
| Mobile product moment | 10 |
| Premium distinctiveness and craft | 12 |
| Marketing/product unity and CTA | 7 |
| Queue/workflow quality | 4 |
| Accessibility and motion | 4 |

Score each category `0–10`; contribution is `score ÷ 10 × weight`.

## Thresholds

- Eligible: `≥82/100`, all gates pass, no category below `7/10`.
- Required `≥8/10`: three-second comprehension, chart credibility, mobile product moment, State Gate/Missing Piece.
- `REPAIR`: `72–81`, only if semantic, accessibility, and doctrine gates pass.
- `REJECT`: `<72`, or any `G-05`, `G-06`, `G-07`, or `G-10` failure.
- `NO WINNER`: no candidate reaches eligibility.
- AntiGravity returns `PASS / REPAIR / REJECT` and issues, never a winner.

## Stable issue IDs

Taxonomy: `3SEC`, `CHART`, `STATE`, `SESSION`, `MOBILE`, `QUEUE`, `A11Y`, `SIGNAL`, `CRAFT`, `CTA`.

Format: `AG-R{round}-{candidate}-{taxonomy}-{number}`. Example: `AG-R1-X-MOBILE-001`.

Each review reports at most five highest-impact issues per candidate. Four visual repair loops maximum unless founder explicitly reopens the sprint.


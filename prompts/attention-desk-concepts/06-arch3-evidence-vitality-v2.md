# RangeClarity — ARCH-3 Evidence Vitality + Mobile Product Moment Sprint

## Mission

The ARCH-3 Review Bench information architecture has passed founder review.

Do not redesign the architecture.

The founder confirmed that:
- State is immediately clear.
- Missing Piece is understandable.
- Session Result is now correctly separated from selected-chart State.
- Queue is acceptable and secondary.
- The desktop experience feels premium.

The remaining failure is not information architecture. It is product vitality and storytelling:

1. The chart does not feel alive or credible enough.
2. The mobile experience lacks a strong first-viewport product moment.
3. The product feels premium, but the selected chart does not yet tell an interesting visual story.
4. The user must see the progression:
   raw chart → structural evidence → State → why not higher.

This pass must build working interactive concepts, not another planning-only package.

## Repository safety

Repository root:
C:\Users\USER\Claude\Projects\RangeClarity

Required branch:
landing-mobile-cta-polish

Run the repository lock before writing.

The worktree is heavily dirty. Treat every existing dirty path as founder-owned.

Do not edit:
- app/**
- lib/**
- components/**
- pine/**
- payments
- APIs
- tests
- package.json
- lockfiles
- existing concept files
- current ARCH-3 freeze files

Create only new files under:

output/attention-desk-arch3-evidence-v2/**
reports/attention-desk-arch3-evidence-v2/**

Do not commit, stage, push, deploy, reset, restore, clean, or stash.

## Governing sources

Read before building:

- docs/product-concept/attention-desk/ATTENTION_DESK_ARCHITECTURE_FREEZE_v1.md
- reports/attention-desk-arch3-freeze-v1/BUILD_REPORT.md
- reports/attention-desk-arch3-freeze-v1/ARCHITECTURE_FREEZE_SUMMARY.md
- output/attention-desk-arch3-freeze-v1/review-bench-final/**
- output/attention-desk-arch3-freeze-v1/shared/**
- RC1_BETA_PRODUCT_CONTRACT.md
- pine/rangeclarity_beta_demo.pine
- output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md

Architecture truth remains:

- One selected chart.
- One horizontal State Gate.
- One dominant chart surface.
- One reasoning dossier.
- Queue closed by default.
- Session Result remains semantically separate from chart State.
- SKIP / WATCH / CLEAR are attention states only.
- Instruction remains None.
- No signals, targets, recommendations, or action semantics.

## Founder review addendum

Create:

reports/attention-desk-arch3-evidence-v2/FOUNDER_VISUAL_REVIEW_001.md

Record the founder feedback exactly in substance:

- State emphasis: approved.
- Missing Piece comprehension: approved.
- Chart credibility/vitality: insufficient.
- Session Result separation: approved.
- Queue: acceptable.
- Mobile: insufficiently alive; message and visual pull are missing.
- Overall: premium foundation, but insufficient story and attention pull.

Classify:

ARCHITECTURE: APPROVED
EVIDENCE EXPERIENCE: REOPENED
MOBILE PRODUCT MOMENT: REOPENED
RUNTIME IMPLEMENTATION: NOT AUTHORIZED

## Chart technology

Use TradingView Lightweight Charts v5 if technically available.

First inspect whether it already exists locally.

Do not modify package.json or lockfiles.

If necessary, use a vendored standalone production build only inside the authorized output directory and preserve the required TradingView attribution.

Do not use a TradingView iframe as the primary implementation.

Create a TECHNICAL_SPIKE.md comparing:

1. TradingView widget.
2. Lightweight Charts with real OHLC data.
3. Advanced Charts with a custom JavaScript indicator.
4. Future TypeScript/server-side RC-1 calculation.

State explicitly:

- Pine Script is not directly executable inside the web charting libraries.
- This concept does not claim Pine parity.
- A future live RangeClarity web engine requires a validated TypeScript/server implementation or another defensible calculation pipeline.

## Data truth

Use one or two real OHLC datasets.

Preferred approach for this pass:

- bundle reproducible historical OHLC JSON fixtures;
- include symbol, timeframe, source note, and capture timestamp;
- use an older bounded window or clearly timestamped snapshot;
- do not claim live or current pricing;
- do not invent future bars;
- do not show later price movement as outcome proof.

The selected RangeClarity State, Missing Piece, Phase, and Chase must be either:

A. copied from an actual Pine observation at the exact same symbol/timeframe/timestamp, with the observation method documented;

or

B. clearly labeled “calibrated concept reading — not calculated by the web prototype.”

Never imply that the web prototype already runs the Pine engine.

## Build exactly two visual treatments

Both must preserve ARCH-3.

### Variant A — Real Evidence / Calm

- Real interactive candlesticks.
- Price and time scales.
- Crosshair.
- Confirmed-bar timestamp.
- Quiet structural overlays.
- No decorative animation beyond smooth state transitions.
- Institutional and serious.
- Chart must be the visual center of gravity.

### Variant B — Guided Evidence Reveal

Use the same architecture and data.

Create one restrained load/selection sequence:

1. Candles appear.
2. Defensible structural evidence fades in.
3. State Gate resolves.
4. Missing Piece becomes visible.
5. Dossier remains secondary.

Total sequence: approximately 600–900ms.

Support prefers-reduced-motion.

No scanner gimmick, glowing sweep, countdown, pulse implying urgency, or trade-style animation.

## Evidence overlays

Only render evidence that can be defended from the fixture or documented observation.

Possible examples:

- active structural range;
- confirmed boundary;
- compression area;
- extension distance;
- slope context;
- last confirmed bar;
- current location relative to a range.

For “Breakout not confirmed,” connect the Missing Piece to chart geometry only when the boundary/confirmation coordinate is defensible.

Do not place arbitrary callouts merely for visual drama.

## Story language

The mobile and desktop selected-chart moment should contain one state-specific sentence.

Preferred WATCH example:

“Structure is visible. Confirmation is not.”

Possible safe patterns:

SKIP:
“Movement is visible. Structure is not.”

WATCH:
“Structure is visible. Confirmation is not.”

CLEAR:
“Structure is aligned. Attention is earned.”

These are explanatory context only, not actions.

Founder approval is still required for final public wording.

## Mobile rebuild

At 430×932 and 390×844:

- minimal product header;
- selected identity visible;
- State visible at display scale;
- one story sentence visible;
- Missing Piece visible;
- chart starts before 25% of viewport height;
- chart occupies at least 50% of the first viewport;
- no Session Result above the chart;
- Queue remains a sheet;
- Dossier follows the chart;
- previous/next controls remain available without covering evidence;
- no horizontal overflow;
- no text below 10px;
- all touch targets at least 44×44.

The first viewport must communicate:

selected chart
→ State
→ one binding reason
→ real evidence

## Desktop requirements

At 1440×1024:

- keep the horizontal State Gate;
- chart remains larger than the gate and dossier;
- chart must feel interactive and data-authentic;
- Session Result remains in the dossier;
- Queue overlay must not reflow the chart;
- selected-chart transitions must update chart, State, Missing Piece, Phase, and Chase as one stable transaction.

## Outputs

Create:

output/attention-desk-arch3-evidence-v2/
  review-board.html
  variant-a-real-evidence/
  variant-b-guided-reveal/
  shared/
  fixtures/
  screenshots/
  capture-screenshots.mjs
  qa-measurements.json
  manifest.json

reports/attention-desk-arch3-evidence-v2/
  FOUNDER_VISUAL_REVIEW_001.md
  TECHNICAL_SPIKE.md
  VISUAL_STORY_CONTRACT.md
  MOBILE_PRODUCT_MOMENT_REVIEW.md
  BUILD_REPORT.md
  FOUNDER_DECISION_SHEET.md

Capture at minimum:

- Variant A desktop WATCH.
- Variant A desktop zero-CLEAR.
- Variant A mobile WATCH.
- Variant A mobile zero-CLEAR.
- Variant B desktop WATCH.
- Variant B desktop zero-CLEAR.
- Variant B mobile WATCH.
- Variant B mobile zero-CLEAR.
- Queue-open desktop and mobile for the stronger implementation.

## Hard stop

Do not generate additional architectures.

Do not create more than two visual treatments.

Do not start a Next.js production route.

Do not port the full Pine engine.

Do not build authentication, payments, portfolios, watchlists, alerts, search, rankings, news, social features, or AI chat.

After the two treatments and QA are complete, stop for founder review.

Final status must use:

ARCHITECTURE_PRESERVED: YES / NO
REAL_DATA_EVIDENCE: PASS / FAIL
MOBILE_PRODUCT_MOMENT: PASS / FAIL
VISUAL_STORY: PASS / FAIL
READY_FOR_FOUNDER_SELECTION: YES / NO
READY_FOR_RUNTIME_IMPLEMENTATION: NO
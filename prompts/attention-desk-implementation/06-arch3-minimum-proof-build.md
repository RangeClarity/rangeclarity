cd C:\Users\USER\Claude\Projects\RangeClarity

New-Item -ItemType Directory -Force prompts\attention-desk-implementation | Out-Null

@'
# RangeClarity — ARCH-3 Minimum Proof Build v1

## Role

You are the senior product implementation engineer responsible for converting the founder-approved ARCH-3 Attention Desk concept into an isolated, production-quality Next.js proof route.

This is no longer an architecture competition.

ARCH-3 is frozen.

Do not redesign the product.
Do not reopen ARCH-1, ARCH-2, hybrid directions, or alternative layouts.
Do not replace the homepage.
Do not deploy.

## Repository lock

Before editing, verify:

- Working directory:
  C:\Users\USER\Claude\Projects\RangeClarity
- Git root:
  C:/Users/USER/Claude/Projects/RangeClarity
- Branch:
  landing-mobile-cta-polish

Run read-only:

- Get-Location
- git rev-parse --show-toplevel
- git branch --show-current
- git status --short
- git log -1 --oneline

The worktree is heavily dirty.

Treat every existing dirty path as founder-owned.

Never use:

- git add -A
- git add .
- git reset
- git restore
- git clean
- git stash
- commit
- push
- merge
- deploy

Do not stage anything.

## Governing sources

Read before editing:

1. docs/product-concept/attention-desk/ATTENTION_DESK_ARCHITECTURE_FREEZE_v1.md
2. reports/attention-desk-arch3-freeze-v1/ARCHITECTURE_FREEZE_SUMMARY.md
3. reports/attention-desk-arch3-freeze-v1/BUILD_REPORT.md
4. reports/attention-desk-arch3-freeze-v1/COMPONENT_INVENTORY.md
5. output/attention-desk-arch3-freeze-v1/**
6. output/attention-desk-arch3-evidence-v2/**
7. reports/attention-desk-arch3-evidence-v2/FOUNDER_DECISION_SHEET.md
8. reports/attention-desk-arch3-evidence-v2/TECHNICAL_SPIKE.md
9. output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md
10. RC1_BETA_PRODUCT_CONTRACT.md
11. pine/rangeclarity_beta_demo.pine

Source precedence:

1. Pine and Product Truth control vocabulary and meaning.
2. Architecture Freeze controls layout and semantic ownership.
3. Evidence Vitality v2 controls chart behavior and evidence presentation.
4. Existing website conventions control integration only where they do not conflict with the frozen concept.

## Founder decisions

Lock these decisions:

- Architecture: ARCH-3 Review Bench.
- Evidence behavior: Variant A.
- Evidence appears immediately.
- Use only a restrained 160–240ms transition between selected charts.
- Do not use the 800ms guided reveal during repeated review.
- The existing RangeClarity website remains intact.
- This implementation is an isolated proof route.
- No homepage replacement.
- No production launch.
- No live-market claim.
- No TradingView synchronization claim.

## Mission

Build a production-quality, isolated Next.js proof route:

/product-lab/attention-desk-v1

The route must make the approved concept feel like a real RangeClarity working product rather than an HTML prototype.

It must use React and TypeScript and fit the existing Next.js application.

## Route requirements

Create a dedicated isolated route and supporting local components/styles/data.

Add metadata:

- robots: noindex, nofollow
- title identifying it as RangeClarity Attention Desk Product Proof
- description clearly stating that it is an isolated product proof

Visible classification:

PRODUCT PROOF — NOT A LIVE MARKET CONNECTION

Do not link this route from public navigation, sitemap, pricing, beta funnel, or homepage.

## Frozen desktop composition

Preserve this order and ownership:

1. Product bar
2. Selected-object band
3. Main two-column workspace
4. Evidence column:
   - horizontal State Gate
   - dominant chart
5. Reasoning Dossier:
   - Session Result
   - Why not higher?
   - Thesis vs Evidence
   - Calibration
   - Boundary
6. Previous / Next review controls
7. Queue drawer overlay

The chart must remain the largest surface.

The Queue must not resize or displace the chart.

## Frozen mobile composition

Preserve this order:

1. Product identity and classification
2. Review Set access
3. Selected identity and position
4. State Gate
5. Chart
6. Reasoning Dossier
7. Previous / Next
8. Queue bottom sheet

Requirements:

- State and Missing Piece visible before or with the chart.
- Chart begins no later than approximately 42–45% of viewport height.
- Chart occupies at least 38% of viewport height.
- No horizontal overflow.
- Queue is closed by default.
- No persistent bottom control overlapping the chart or reasoning content.
- Touch targets at least 44×44px.

## Semantic firewall

There are four different semantic objects.

Never mix them.

### 1. Chart State

One selected chart only.

Values:

- SKIP
- WATCH
- CLEAR

The State is the primary product verdict.

### 2. Selected-chart reasoning

Includes:

- Missing Piece
- Phase
- Chase
- Instruction: None
- concise reasoning detail

### 3. Session Result

Session-level counted grammar only.

Example:

0 of 10 charts earned CLEAR

This is not a fourth State.

It must not use chart-State styling.

Use a restrained indigo/session treatment.

It must remain unchanged when changing the selected chart.

### 4. Queue distribution

Recognition-scale row information only:

- position
- chart label
- timeframe
- State
- concise Missing Piece

The Queue is navigation, not the primary product surface.

## Product vocabulary

Use only the implemented vocabulary.

State:

- SKIP
- WATCH
- CLEAR

Phase values:

- Failed / Broken
- Extended
- Breakout Watch
- Confirmed Trend
- Pullback
- Base
- No Structure
- Transition

Chase values:

- Low
- Medium
- High

Missing Piece values must come from the implemented vocabulary documented in PRODUCT_TRUTH_AUDIT_v1.md.

Do not invent:

- score bands
- participation unresolved
- volume as a scored lens
- new Phase labels
- a new State
- predictive language

## Data contract

Create a typed fixture contract comparable to:

type AttentionState = "SKIP" | "WATCH" | "CLEAR";

type OhlcBar = {
  time: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume?: number;
};

type ReviewChart = {
  id: string;
  label: string;
  timeframe: string;
  asOf: string;
  ohlc: OhlcBar[];
  state: AttentionState;
  rcScore?: number;
  missingPiece: string;
  phase: string;
  chase: "Low" | "Medium" | "High";
  instruction: "None";
  reasoning: string;
  thesis?: string;
  evidenceSummary: string;
  calibrationPrompt: string;
};

type ReviewSession = {
  id: string;
  title: string;
  charts: ReviewChart[];
};

Requirements:

- Use exactly 10 charts.
- Use bounded historical fixture data.
- Do not call a live API.
- Do not invent a real-time connection.
- Mark chart labels as illustrative or controlled fixtures.
- Compute State distribution and Session Result from the fixture array.
- Do not hardcode “0 of 10” separately from the computed data.
- Include at least:
  - 7 or 8 SKIP
  - 2 WATCH
  - 0 or 1 CLEAR
- CLEAR must remain rare.
- Include a zero-CLEAR test scenario.

## Chart implementation

Use the already validated Lightweight Charts approach from:

output/attention-desk-arch3-evidence-v2/**

Prefer reuse or a clean local React adaptation.

Do not add a new package unless the required package is already installed.

If the library is not available in the runtime dependency graph, stop and report the exact blocker rather than modifying package files.

Chart requirements:

- Candlestick evidence
- calm grid
- no green/red trading semantics
- no entry markers
- no targets
- no alerts
- no animated price ticker
- no simulated live movement
- no decorative random chart generation
- accessible text equivalent summarizing the selected fixture
- resize correctly on desktop and mobile

The evidence appears immediately.

On selection change, use only a quiet opacity/crossfade transition between 160 and 240ms.

Respect prefers-reduced-motion.

## State Gate

The State Gate is load-bearing and fused visually to the chart.

It must communicate within five seconds:

- selected State
- why it is not higher
- selected chart identity
- Phase
- Chase
- Instruction: None

State hierarchy:

- State word is visually dominant.
- Missing Piece is the second strongest element.
- Phase / Chase / Instruction are supporting context.
- State colors:
  - SKIP: desaturated gray
  - WATCH: muted bronze
  - CLEAR: restrained amber
- Never use green/red trading semantics.

Required boundaries:

SKIP:
SKIP does not mean price cannot move.

WATCH:
WATCH is not “get ready.” Attention context, never action.

CLEAR:
CLEAR is attention permission, not action.

## Reasoning Dossier

Use exactly these sections:

1. Session Result
2. Why not higher?
3. Thesis vs Evidence
4. Calibration
5. Boundary

Defaults:

- Session Result visible
- Why not higher? expanded
- Thesis vs Evidence collapsed
- Calibration collapsed
- Boundary expanded

Do not add more widgets or cards.

The Dossier should feel like one calm document, not a dashboard grid.

## Queue behavior

Desktop:

- right-side drawer
- closed by default
- overlays without moving the chart
- focus trapped while open
- Escape closes
- focus returns to trigger
- keyboard navigation through rows
- selected row visible
- selecting a row closes drawer and moves focus back to State Gate

Mobile:

- bottom sheet
- same semantic content
- closed by default
- no permanent Queue panel
- no chart obstruction after closing

Optional keyboard shortcut Q is acceptable only if it does not interfere with form inputs.

## Accessibility

Implement:

- semantic regions
- aria-label for State Gate
- aria-live announcement after chart selection
- accessible disclosure buttons
- focus management
- keyboard Queue navigation
- visible focus states
- 44px touch targets
- reduced-motion handling
- no text below 10px
- sufficient contrast
- chart summary for non-visual users

## Styling

Follow the existing frozen visual language:

- near-black background
- warm ivory/champagne typography
- amber for CLEAR/focus
- muted bronze for WATCH
- desaturated gray for SKIP
- indigo only for Session Result / session-level anatomy
- no teal/cyan identity
- no neon
- no crypto aesthetic
- no generic SaaS cards
- no excessive rounded containers
- no glassmorphism
- no decorative gradients that reduce chart authority

The product must feel like a serious review instrument.

Do not copy CSS mechanically if it harms React maintainability, but preserve the visual hierarchy and measurements.

## Strict non-goals

Do not implement:

- homepage redesign
- public navigation link
- live market API
- TradingView integration
- Pine-to-TypeScript port
- authentication
- user accounts
- database
- session persistence
- watchlists
- portfolio
- alerts
- signals
- screener
- rankings
- filters
- search
- sorting
- news
- AI chat
- social feed
- public Discord
- payments
- checkout
- beta signup changes
- admin changes
- email changes
- package or lockfile changes
- sitemap or robots changes beyond route-level metadata
- deployment

Do not touch:

- pine/**
- lib/payments/**
- app/api/**
- app/beta/**
- existing homepage files
- existing dirty files unrelated to this route
- app/designs/rangeclarity-fox-brand-v1/**
- package.json
- package-lock.json
- tests unrelated to this proof

## Allowed write scope

Prefer creating only new files under:

- app/product-lab/attention-desk-v1/**
- components/attention-desk-v1/**
- lib/attention-desk-v1/**
- reports/attention-desk-runtime-proof-v1/**
- output/attention-desk-runtime-proof-v1/**

A new route-specific E2E test may be created only under:

- tests/e2e/attention-desk-proof.e2e.ts

Do not edit existing tests.

If an existing shared file must be changed, stop and explain why before changing it.

## Implementation sequence

1. Verify repo lock.
2. Read all governing sources.
3. Inspect current Next.js architecture and installed dependencies.
4. Produce a short internal implementation map.
5. Create typed fixture contract.
6. Create 10 bounded historical fixtures.
7. Build the isolated route.
8. Implement State Gate.
9. Implement Lightweight Charts evidence.
10. Implement Dossier.
11. Implement Previous / Next.
12. Implement Queue drawer and mobile sheet.
13. Implement accessibility and reduced motion.
14. Add noindex route metadata.
15. Run targeted validation.
16. Capture screenshots.
17. Write implementation report.

Do not stop after planning.

Complete the working proof unless a hard dependency blocker exists.

## Required validation

Run:

- npm.cmd run lint
- npm.cmd run typecheck
- npm.cmd run build

Run the targeted proof E2E test through the installed Playwright CLI without changing package files.

Validate at:

- 1440×1024
- 1180×900
- 900×900
- 430×932
- 390×844
- 360×800

Required tests:

- route renders
- classification visible
- exactly one display-scale State for the selected chart
- State and Missing Piece visible in first viewport
- chart is larger than State Gate
- Session Result remains unchanged when selection changes
- Previous / Next changes all selected-chart fields together
- Queue opens and closes
- Queue selection transaction works
- focus management works
- Escape closes Queue
- mobile sheet works
- no horizontal overflow
- touch targets pass
- reduced-motion works
- no console/page errors
- no broken chart
- zero-CLEAR scenario works
- route has noindex metadata

Capture screenshots:

- desktop default
- desktop Queue open
- desktop zero-CLEAR
- mobile 430 default
- mobile 430 Queue open
- mobile 390 zero-CLEAR

Store only under:

output/attention-desk-runtime-proof-v1/screenshots/

## Required report

Create:

reports/attention-desk-runtime-proof-v1/IMPLEMENTATION_REPORT.md

Include:

- repository lock
- sources read
- files created
- files edited
- dependency findings
- architecture fidelity
- data contract
- fixture provenance
- chart implementation
- desktop behavior
- mobile behavior
- accessibility behavior
- validation results
- screenshots
- known limitations
- exact statement that this is not connected to live markets
- remaining blockers before production integration

End with:

ARCHITECTURE_PRESERVED: YES / NO
VARIANT_A_BEHAVIOR: PASS / FAIL
ISOLATED_NEXTJS_PROOF: PASS / FAIL
MOBILE_PRODUCT_MOMENT: PASS / FAIL
ACCESSIBILITY: PASS / FAIL
READY_FOR_FOUNDER_REVIEW: YES / NO
READY_FOR_PRODUCTION: NO

## Final response

Return:

1. One-sentence outcome.
2. Route created.
3. Files created/edited.
4. Validation summary.
5. Screenshot/report paths.
6. Remaining limitations.
7. The final verdict block.

Do not stage, commit, push, merge, deploy, or change unrelated files.
'@ | Set-Content -Encoding UTF8 prompts\attention-desk-implementation\06-arch3-minimum-proof-build.md
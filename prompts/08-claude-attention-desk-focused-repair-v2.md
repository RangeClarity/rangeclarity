# RangeClarity — ARCH-3 Runtime Proof Focused Repair v2

## Role

Act as the senior product designer and frontend engineer responsible for a tightly scoped founder-feedback repair of the existing isolated ARCH-3 Attention Desk runtime proof.

This is not an architecture competition.
Do not reopen ARCH-1, ARCH-2, hybrid directions, or alternative product shells.
Do not replace the homepage.
Do not add backend, live market data, Pine execution, authentication, payments, or deployment.

The current proof route already works:

`/product-lab/attention-desk-v1`

The founder selected:

`APPROVE WITH FOCUSED REPAIRS`

## Repository lock

Expected repository:

`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:

`landing-mobile-cta-polish`

Run read-only:

```powershell
Get-Location
git rev-parse --show-toplevel
git branch --show-current
git log -1 --oneline
git status --short --untracked-files=all
```

Stop on root or branch mismatch.

The worktree is heavily dirty. Treat all unrelated paths as founder-owned.

Never:

- reset
- restore
- clean
- stash
- stage
- commit
- push
- merge
- deploy
- install or upgrade packages
- modify package files
- edit Pine, payments, APIs, beta routes, homepage, admin, email, sitemap, or public navigation

## Allowed write scope

Modify only the existing proof implementation under:

- `app/product-lab/attention-desk-v1/**`
- `components/attention-desk-v1/**`
- `lib/attention-desk-v1/**`
- `public/product-lab/attention-desk-v1/**`
- `tests/e2e/attention-desk-proof.e2e.ts`

Create new QA artifacts only under:

- `reports/attention-desk-runtime-proof-repair-v2/**`
- `output/attention-desk-runtime-proof-repair-v2/**`

Do not touch the earlier implementation report or earlier screenshots.

## Governing sources

Read before editing:

1. `docs/product-concept/attention-desk/ATTENTION_DESK_ARCHITECTURE_FREEZE_v1.md`
2. `reports/attention-desk-arch3-freeze-v1/ARCHITECTURE_FREEZE_SUMMARY.md`
3. `reports/attention-desk-arch3-evidence-v2/FOUNDER_DECISION_SHEET.md`
4. `reports/attention-desk-runtime-proof-v1/IMPLEMENTATION_REPORT.md`
5. `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`
6. `RC1_BETA_PRODUCT_CONTRACT.md`
7. `pine/rangeclarity_beta_demo.pine`
8. all current files under the allowed proof implementation scope

Source precedence:

1. Pine and Product Truth control vocabulary.
2. ARCH-3 controls the information architecture.
3. Founder feedback below controls this visual repair.
4. The existing proof controls working behavior that must not regress.

## Founder feedback — binding

Record this feedback in:

`reports/attention-desk-runtime-proof-repair-v2/FOUNDER_FEEDBACK.md`

The founder said:

1. The chart is acceptable but not realistic or alive enough. Candles should use standard green/red price colors, and the chart should take inspiration from established financial chart products.
2. The State is clear, but Missing Piece is too small and not clear enough.
3. Selection transitions are acceptable.
4. Mobile improved, but is still not fully convincing.
5. The Dossier is acceptable but occupies too much space for the amount of content. The founder wants a clearer term than “Dossier.”
6. Reuse of only two underlying fixtures was not noticed in visual review.

Classification:

- ARCHITECTURE: PRESERVED
- CHART REALISM: REOPENED
- MISSING PIECE HIERARCHY: REOPENED
- MOBILE PRODUCT MOMENT: REOPENED
- REASONING PANEL DENSITY: REOPENED
- BACKEND / LIVE DATA: NOT AUTHORIZED

## External design references

Use the existing TradingView Lightweight Charts engine.

Do not replace it with another chart library and do not add a dependency.

Use established financial-chart conventions as principles:

### TradingView Lightweight Charts principles

- clear candlestick bodies and wicks;
- readable price and time scales;
- crosshair inspection;
- OHLC values tied to the inspected bar;
- last-price line and label;
- calm grid;
- chart remains interactive and fast;
- custom structural overlays remain subordinate to raw price evidence.

### KLineChart principles

Use only as a visual/interaction reference:

- mobile-first gesture clarity;
- strong candle readability;
- compact financial chart chrome;
- integrated indicators and drawing conventions;
- chart fills the available analytical surface.

Do not copy a product skin.
Do not introduce a trading terminal toolbar.
Do not add drawing tools, indicators menu, alerts, order controls, or action semantics.

## Repair 1 — chart realism and vitality

Keep bounded historical fixtures and the visible non-live classification.

Use standard price-direction color only inside the chart:

- rising candles: recognizable restrained green;
- falling candles: recognizable restrained red;
- wicks use the matching directional color;
- volume bars use the same direction with lower opacity.

Green/red must not be used for:

- SKIP / WATCH / CLEAR;
- State Gate;
- buttons;
- Session Result;
- Queue status;
- recommendations;
- success/failure meaning outside raw OHLC direction.

Retain:

- SKIP gray;
- WATCH bronze;
- CLEAR amber;
- Session Result indigo.

Add or refine:

1. visible candlestick bodies and wicks;
2. crosshair;
3. OHLC inspection row that updates with crosshair position;
4. confirmed historical date/time in the inspection row;
5. last-price line and right-scale label;
6. restrained volume histogram occupying roughly 16–20% of the chart height;
7. readable price and time scales;
8. intentional bar spacing;
9. subtle grid;
10. clear chart loading and error state;
11. TradingView attribution;
12. existing structural evidence overlays, kept visually quieter than candles.

Do not add:

- simulated live ticks;
- blinking values;
- pulse;
- scanning animation;
- countdown;
- green/red State semantics;
- outcome markers;
- entries;
- exits;
- targets;
- signal markers;
- future price path;
- performance claims.

The chart should feel alive because it responds to inspection, zoom, pan, and selection — not because it fakes a live market.

## Repair 2 — promote Missing Piece

The State remains the strongest element.

Missing Piece must become the unmistakable second element.

Desktop target:

```text
STATE
WATCH

WHY NOT HIGHER?
Breakout not confirmed
```

Requirements:

- “WHY NOT HIGHER?” is clear and compact;
- preserve the product field name “Missing Piece” as supporting vocabulary where useful;
- Missing Piece value should be approximately 20–24px on desktop;
- strong contrast;
- more whitespace around the value;
- no tiny inline treatment;
- Phase / Chase / Instruction remain visibly subordinate.

Mobile target:

- State remains display scale;
- one story sentence remains visible;
- Missing Piece gets a full-width row immediately above the chart;
- Missing Piece value should be approximately 18–21px;
- State and Missing Piece must both be obvious within five seconds;
- do not compress Missing Piece into the right edge of a narrow grid.

Update E2E assertions to test the visible Missing Piece hierarchy, not only its presence.

## Repair 3 — rename and rebalance Dossier

Replace the user-visible term:

`Reasoning Dossier`

with:

`Reasoning`

Preferred supporting description:

`Evidence and constraints for the selected chart`

Do not use “Dossier” in visible UI.

The component filename does not have to be renamed unless a rename is clean and isolated.

Desktop:

- reduce the reasoning column width;
- target approximately 300–330px at 1440px viewport;
- give the recovered width to the chart;
- reduce decorative padding;
- Session Result becomes more compact;
- keep exactly the frozen five semantic sections:
  1. Session Result
  2. Why not higher?
  3. Thesis vs Evidence
  4. Calibration
  5. Boundary

Use the existing chart fields to make the panel more useful:

- Why not higher?: current binding constraint and reasoning;
- Thesis vs Evidence: user thesis or “No thesis recorded,” plus current evidence summary;
- Calibration: what evidence would materially change the read;
- Boundary: attention context, never action.

Do not invent market analysis.
Do not add extra widgets.
Do not fill space with generic prose.

Defaults:

- Session Result visible;
- Why not higher? expanded;
- Thesis vs Evidence collapsed;
- Calibration collapsed;
- Boundary expanded or compactly visible, provided it does not create excessive height.

## Repair 4 — mobile product moment

Recompose mobile within ARCH-3; do not create a new architecture.

Mobile reading order:

1. compact product identity/classification;
2. compact Review Set control;
3. selected identity and position;
4. State;
5. story sentence;
6. prominent Missing Piece;
7. large full-width chart;
8. compact Reasoning accordion;
9. previous/next;
10. Queue bottom sheet.

Targets at 430×932 and 390×844:

- chart begins at or before 30% of viewport height;
- chart occupies at least 48% of viewport height;
- chart should feel close to edge-to-edge while preserving safe gutters;
- State and Missing Piece remain above the chart;
- Session Result must not push the chart down;
- Reasoning begins only after the chart;
- no permanent control overlays the evidence;
- all touch targets at least 44px;
- no horizontal overflow;
- no text below 10px.

Reduce mobile chrome:

- remove redundant metadata;
- shorten repeated labels;
- keep one clear product message;
- keep the chart visually dominant.

## Fixture limitation

Do not source live market data in this pass.

Do not create fake random prices.

Keep the current bounded fixtures unless a safe additional fixture already exists locally in the earlier evidence package.

Record the reuse limitation in the report.

Because the founder did not notice the repetition, it is not a blocker for this repair, but it remains a known limitation before broader user testing.

## Behavior that must not regress

Preserve:

- Variant A immediate evidence;
- quiet 160–240ms selection transition;
- Previous / Next updates all selected-chart fields as one transaction;
- Session Result remains unchanged across chart selection;
- Queue closed by default;
- Queue overlay does not resize the chart;
- Escape closes Queue;
- focus trap and focus return;
- keyboard row navigation;
- Queue selection closes and returns focus to State Gate;
- mobile bottom sheet;
- reduced motion;
- noindex/nofollow;
- no public links to the route;
- zero-CLEAR scenario;
- visible non-live classification.

## Validation

Run:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

Run repository lint and classify unrelated pre-existing failures.

Run scoped ESLint on:

- `app/product-lab/attention-desk-v1`
- `components/attention-desk-v1`
- `lib/attention-desk-v1`

Run the targeted proof E2E suite on desktop and mobile using the installed Playwright CLI.

Add or update tests for:

- green and red candle configuration exists;
- volume series renders;
- crosshair/OHLC inspection surface renders;
- Missing Piece hierarchy is visible and larger than support text;
- chart gains width on desktop;
- user-visible “Dossier” no longer appears;
- “Reasoning” appears;
- mobile chart starts by 30%;
- mobile chart height is at least 48%;
- State and Missing Piece remain in first viewport;
- all prior interaction and accessibility behaviors remain passing.

Capture:

- desktop default;
- desktop crosshair/OHLC inspection;
- desktop Queue open;
- desktop zero-CLEAR;
- mobile 430 default;
- mobile 430 Queue open;
- mobile 390 zero-CLEAR.

Store under:

`output/attention-desk-runtime-proof-repair-v2/screenshots/`

## Required report

Create:

`reports/attention-desk-runtime-proof-repair-v2/REPAIR_REPORT.md`

Include:

- repository lock;
- founder feedback;
- exact files changed;
- chart conventions adopted;
- green/red usage boundary;
- Missing Piece hierarchy changes;
- Dossier-to-Reasoning naming change;
- desktop width changes;
- mobile composition changes;
- fixture limitation;
- accessibility;
- validation commands and outcomes;
- before/after measurements;
- screenshots;
- remaining limitations.

End with:

```text
ARCHITECTURE_PRESERVED: YES / NO
CHART_REALISM: PASS / FAIL
MISSING_PIECE_HIERARCHY: PASS / FAIL
REASONING_PANEL_DENSITY: PASS / FAIL
MOBILE_PRODUCT_MOMENT: PASS / FAIL
INTERACTION_REGRESSION: PASS / FAIL
ACCESSIBILITY: PASS / FAIL
READY_FOR_FOUNDER_REVIEW: YES / NO
READY_FOR_CODEX_INDEPENDENT_REVIEW: YES / NO
READY_FOR_PRODUCTION: NO
```

## Final response

Return:

1. one-sentence outcome;
2. exact proof route;
3. files changed;
4. chart realism changes;
5. Missing Piece changes;
6. Reasoning panel changes;
7. mobile changes;
8. validation summary;
9. screenshots/report paths;
10. final verdict block.

Do not stage, commit, push, deploy, or change unrelated files.

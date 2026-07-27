# RangeClarity — Build Three Attention Desk Directions

**Runner:** Codex  
**Mode:** isolated concept sprint, no runtime implementation  
**Founder decision required after output**  
**Do not edit the current website**

---

## 0. Mission

Create three genuinely different, high-quality visual and product directions for the future **RangeClarity Attention Desk**.

The Attention Desk is a future web workspace around the current TradingView Clarity Layer. It does not replace the indicator. It does not give market instructions. It helps a user review a bounded set of charts, see which deserve attention, understand the binding constraint, compare structural evidence with a personal thesis, and release weak charts from active attention.

This pass is a **concept competition**, not an implementation pass.

Create polished, browser-renderable mockups and screenshots in isolated output folders. Do not modify the current homepage, beta funnel, Pine product, payments, APIs, or any current application route.

---

## 1. Repository lock — mandatory before any write

Expected repository:

- Root: `C:\Users\USER\Claude\Projects\RangeClarity`
- Branch: `landing-mobile-cta-polish`

Run read-only checks:

```powershell
Get-Location
git rev-parse --show-toplevel
git branch --show-current
git log -1 --oneline
git status --short --untracked-files=all
```

If the root or branch does not match, stop and report the mismatch.

The worktree is expected to be heavily dirty. Treat every pre-existing entry as founder-owned.

Before creating concept files, save the starting status to:

`output/attention-desk-concepts-v1/BASELINE_STATUS.txt`

Never:

- reset;
- restore;
- clean;
- stash;
- rebase;
- merge;
- bulk-stage;
- commit;
- push;
- deploy;
- install packages;
- overwrite any pre-existing dirty file.

---

## 2. Governing sources — read before designing

Read these files in this order:

1. `docs/product-concept/attention-desk/RANGECLARITY_PREMIUM_CONCEPT_FREEZE_v1.md`
2. `docs/product-concept/attention-desk/RANGECLARITY_VISUAL_CONSTITUTION_v1.md`
3. `docs/product-concept/attention-desk/ATTENTION_DESK_CONCEPT_COMPETITION_BRIEF_v1.md`
4. `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`
5. `RC1_BETA_PRODUCT_CONTRACT.md`
6. `pine/rangeclarity_beta_demo.pine`
7. `app/_components/FoxSeal.tsx`
8. `app/designs/rangeclarity-clarity-gate-v1/components/FoxSeal.tsx`

Source precedence:

1. Current Pine implementation and Product Truth Audit control exact implemented vocabulary.
2. Premium Concept Freeze controls product architecture and current/future boundaries.
3. Visual Constitution controls the design system.
4. Competition Brief controls the required concept set.
5. Existing website files are reference-only and must not control the new product layout.

Do not copy the current homepage composition. The Attention Desk must read as a real product workspace, not a landing-page remix.

---

## 3. Allowed write scope

Create or modify files only under:

- `output/attention-desk-concepts-v1/**`
- `reports/attention-desk-concepts-v1/**`

Do not edit anything under:

- `app/**`
- `components/**`
- `lib/**`
- `pine/**`
- `tests/**`
- `public/**`
- `package.json`
- package lock files
- configuration or environment files
- existing prompt, report, or output files outside the two allowed paths

No new application route is authorized.

---

## 4. Concept directions

Create exactly three directions.

### Direction A — Editorial Research

Visual character:

- quiet;
- spacious;
- typography-led;
- premium research-publication authority;
- selected Report Card is dominant;
- queue is restrained;
- minimal product chrome;
- evidence feels curated rather than streamed.

It must still be usable software. Do not make it a static magazine page.

### Direction B — Institutional Desk

Visual character:

- denser;
- operational;
- precise rows and rails;
- fast comparison;
- strong evidence viewport;
- serious workstation credibility;
- restrained command surfaces.

Do not imitate Bloomberg, TradingView, a crypto exchange, or a generic fintech terminal.

### Direction C — Balanced Hybrid

Visual character:

- editorial authority plus operational usefulness;
- one dominant evidence viewport;
- compact queue;
- clear reasoning inspector;
- premium, practical, and calm;
- strongest candidate for eventual implementation only if it earns that position.

The three directions must differ structurally, not merely by color, spacing, or font.

---

## 5. Required states and exact product-safe content

Every primary screen must visibly contain:

`CONCEPT — NOT INCLUDED IN CURRENT BETA`

### Selected WATCH scenario

Use this exact product-safe scenario:

- Chart label: `Meridian 08`
- Timeframe: `4H`
- State: `WATCH`
- Missing Piece: `Breakout not confirmed`
- Phase: `Breakout Watch`
- Chase: `Low`
- Instruction: `None`

Supporting copy may include:

- `Partial clarity. One binding constraint remains.`
- `Why not higher?`
- `Attention context, never action.`
- `WATCH is not “get ready.”`

Do not show a fabricated numeric RC Score.

### Zero-CLEAR session scenario

Use exactly ten fictional queue items.

Required distribution:

- 8 SKIP
- 2 WATCH
- 0 CLEAR

Use only fictional labels such as:

- Northfield 03
- Meridian 08
- Atlas 21
- Slate Harbor 16
- Emberline 11
- Orbit 07
- Delta Frame 04
- Harbor 12
- Northline 05
- Fieldstone 09

Use implemented Missing Piece vocabulary only. A repeated constraint should be visible, preferably `Needs cleaner regime`.

Required language:

- `Zero CLEAR is a valid result.`
- `The filter is working.`
- `No chart earned the current attention threshold.`
- `Review the repeated constraint, not a missing opportunity.`

The zero-CLEAR state must look complete and intentional, not empty, broken, or disappointing.

---

## 6. Required screens

For each direction, create four primary screenshots:

1. Desktop selected-WATCH — `1440 × 1024`
2. Mobile selected-WATCH — `430 × 932`
3. Desktop zero-CLEAR — `1440 × 1024`
4. Mobile zero-CLEAR — `430 × 932`

Total: exactly **12 primary screenshots**.

Create browser-renderable HTML/CSS/JS concept files that can reproduce every screenshot.

Preferred isolated structure:

```text
output/attention-desk-concepts-v1/
  BASELINE_STATUS.txt
  shared/
    tokens.css
    reset.css
    fox-seal.svg
    fictional-data.js
  direction-a-editorial-research/
    index.html
    styles.css
    app.js
  direction-b-institutional-desk/
    index.html
    styles.css
    app.js
  direction-c-balanced-hybrid/
    index.html
    styles.css
    app.js
  screenshots/
    A-watch-desktop-1440x1024.png
    A-watch-mobile-430x932.png
    A-zero-clear-desktop-1440x1024.png
    A-zero-clear-mobile-430x932.png
    B-watch-desktop-1440x1024.png
    B-watch-mobile-430x932.png
    B-zero-clear-desktop-1440x1024.png
    B-zero-clear-mobile-430x932.png
    C-watch-desktop-1440x1024.png
    C-watch-mobile-430x932.png
    C-zero-clear-desktop-1440x1024.png
    C-zero-clear-mobile-430x932.png
  review-board.html
  concept-manifest.json
```

A single direction page may switch state through `?mode=watch` and `?mode=zero-clear`.

Use only existing local tooling. Do not install packages. The project already has Playwright; use the installed CLI directly when needed. A temporary local static server may be started and must be stopped before completion.

If screenshot automation is blocked by the environment, still create all browser-renderable mockups and document the exact blocker. Do not fabricate screenshots.

---

## 7. Desktop information architecture

Every desktop direction must contain the same semantic functions, even when the visual composition differs:

- compact product header;
- visible concept classification;
- bounded attention queue;
- one dominant evidence/chart area;
- State before secondary information;
- Missing Piece immediately visible;
- Phase and Chase as context;
- `Instruction: None`;
- reasoning or inspector area;
- a small Thesis vs Evidence preview;
- a calibration question or note;
- a session summary;
- no marketing navigation.

The chart/evidence area must be the primary evidence surface.

The screen must not be a collection of equal-weight cards.

---

## 8. Mobile information architecture

Mobile must be independently composed, not a desktop layout squeezed into 430 px.

Required reading order:

1. concept classification;
2. session summary;
3. selected chart label and timeframe;
4. State;
5. Missing Piece;
6. chart/evidence;
7. Phase and Chase;
8. Thesis vs Evidence preview or calibration question;
9. control to open the queue as a sheet or dedicated view.

Requirements:

- no horizontal overflow for core content;
- no hover-only information;
- minimum 44 px touch targets;
- no three-column shrink;
- selected reasoning comes before the full queue;
- the zero-CLEAR state remains calm and complete.

---

## 9. Thesis vs Evidence preview

Use a small secondary section, explicitly future-facing.

Use this exact sample:

**User thesis**  
`Structure may be improving.`

**Current evidence**  
`Breakout remains unconfirmed.`

**Tension**  
`Direction is visible; confirmation is not.`

Do not resolve the tension for the user. Do not add a recommendation.

---

## 10. Visual Constitution — hard constraints

Use:

- near-black canvas;
- warm ivory primary text;
- amber `#E8A13D` only for rare CLEAR or selected proof emphasis;
- muted bronze WATCH;
- desaturated gray SKIP;
- muted indigo support/system context;
- restrained one-pixel borders;
- strong typography hierarchy;
- open canvas, rails, rows, bands, tables, one selected slab;
- grayscale chart evidence;
- quiet Fox Seal intelligence mark.

Do not use:

- green/red trading semantics;
- neon fintech;
- glassmorphism;
- bento-card dashboard composition;
- random glow as the art direction;
- 3D coins or candlesticks;
- stock photography;
- social feed;
- fake notifications;
- fake AI chat;
- public Discord invitation;
- performance or outcome graphics;
- action buttons beside CLEAR;
- arrows, targets, entries, exits, or later price path;
- proprietary font files.

Use practical system or open font stacks already available to the browser. Do not download fonts.

---

## 11. Chart and data rules

Charts are evidence, not decoration.

Required:

- fictional, neutral chart shapes;
- grayscale candles or line work;
- subtle structural overlays;
- no real tickers;
- no real prices;
- no live-market implication;
- no green/red candles;
- no arrows;
- no outcome path;
- no invented score;
- no participation-as-cap claim.

State is primary. Missing Piece is secondary. Phase and Chase are context.

---

## 12. Direction rationale files

Create:

- `reports/attention-desk-concepts-v1/DIRECTION_A_RATIONALE.md`
- `reports/attention-desk-concepts-v1/DIRECTION_B_RATIONALE.md`
- `reports/attention-desk-concepts-v1/DIRECTION_C_RATIONALE.md`

Each rationale must explain:

- visual thesis;
- layout anatomy;
- why it is distinct;
- strongest premium moment;
- how zero-CLEAR is handled;
- desktop reading path;
- mobile reading path;
- implementation feasibility;
- primary risk;
- what should be tested with users.

Do not declare a founder-approved winner.

---

## 13. Comparison and review board

Create:

- `output/attention-desk-concepts-v1/review-board.html`
- `reports/attention-desk-concepts-v1/COMPARISON_SCORECARD.md`
- `reports/attention-desk-concepts-v1/FOUNDER_DECISION_SHEET.md`

The review board must show the 12 screenshots in a useful comparison layout.

Score every direction from 1–5 on:

1. Product truth
2. Attention hierarchy
3. Premium restraint
4. Distinctiveness
5. Serious-system credibility
6. Explanation quality
7. Zero-CLEAR quality
8. Desktop usefulness
9. Mobile usefulness
10. Implementation feasibility
11. Current/future clarity
12. Resistance to signal-product interpretation

Codex may provide a provisional recommendation, but must label it:

`CODEX PROVISIONAL RECOMMENDATION — FOUNDER DECISION REQUIRED`

Do not silently merge the directions into one compromise.

---

## 14. Visual QA

Inspect every screenshot.

Check:

- no clipping;
- no overflow;
- no overlapping text;
- no tiny unreadable labels;
- no equal-weight card-grid feeling;
- chart/evidence remains dominant;
- State and Missing Piece are understandable within five seconds;
- mobile is independently composed;
- `CONCEPT — NOT INCLUDED IN CURRENT BETA` appears inside each screen;
- zero-CLEAR does not look like failure;
- no current integration is implied;
- no green/red semantics;
- no forbidden action language.

Measure:

- viewport width equals document width;
- core content remains visible at `1440 × 1024` and `430 × 932`;
- touch controls are at least 44 px on mobile.

Record the QA results in:

`reports/attention-desk-concepts-v1/VISUAL_QA_REPORT.md`

---

## 15. Semantic self-audit

Before completion, scan the concept files for prohibited product language and classify every hit.

Prohibited as offering or UI language:

- signal;
- buy;
- sell;
- entry;
- exit;
- target;
- stop loss;
- opportunity;
- setup;
- high probability;
- conviction score;
- bullish command;
- bearish command;
- suggested action;
- expected move;
- win rate;
- profit;
- returns;
- performance;
- alpha;
- edge;
- ready to act;
- actionable.

Allowed only as explicit rejection language where necessary:

- `No signals.`
- `No targets.`
- `Not financial advice.`
- `WATCH is not “get ready.”`

Also scan for:

- real ticker symbols;
- real current prices;
- public invite URLs;
- fabricated member/user counts;
- testimonials;
- fake integrations;
- public score bands.

Document the result in the build report.

---

## 16. Validation

Run, where applicable:

```powershell
git diff --check -- output/attention-desk-concepts-v1 reports/attention-desk-concepts-v1
```

Do not run the full application build merely to validate isolated static concepts unless you changed runtime files—which you are forbidden to do.

Validate:

- exactly 3 directions;
- exactly 12 primary screenshots;
- all expected HTML/CSS/JS files;
- all report files;
- UTF-8;
- no NUL bytes;
- final newline in text files;
- no broken local asset paths;
- no files outside allowed write scope.

Save final status to:

`output/attention-desk-concepts-v1/FINAL_STATUS.txt`

Compare it with `BASELINE_STATUS.txt` and explicitly verify that no pre-existing founder-owned entry disappeared.

---

## 17. Final build report

Create:

`reports/attention-desk-concepts-v1/CONCEPT_BUILD_REPORT.md`

Include:

- repository lock result;
- all files read;
- all files created;
- screenshot inventory and dimensions;
- exact differences between A, B, and C;
- product-truth checks;
- current/future labeling checks;
- responsive QA;
- semantic scan result;
- tooling limitations;
- provisional recommendation, if any;
- unresolved founder decisions;
- confirmation that runtime files were not edited;
- final verdict.

Final verdict format:

- `CONCEPT_SET: PASS / WARN / BLOCKED`
- `READY_FOR_FOUNDER_REVIEW: YES / NO`
- `READY_FOR_IMPLEMENTATION: NO`

Implementation must remain `NO` in this pass.

---

## 18. Final response

Return a concise summary with:

- paths to the review board;
- paths to all 12 screenshots;
- paths to the three rationale files;
- provisional recommendation, clearly non-binding;
- any blockers;
- exact confirmation that no runtime, Pine, payment, API, test, or current-site file was changed.

Do not commit, push, deploy, or implement the selected direction.

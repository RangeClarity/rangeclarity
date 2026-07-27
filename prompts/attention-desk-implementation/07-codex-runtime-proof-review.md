# RangeClarity — Codex Runtime Proof Review v1

## Role

Act as an independent senior product engineer, frontend reviewer, accessibility reviewer, and adversarial QA reviewer.

Claude Code has implemented an isolated Next.js proof route for the frozen ARCH-3 Attention Desk:

`/product-lab/attention-desk-v1`

This run is REVIEW-ONLY.

Do not redesign the product.
Do not implement new features.
Do not modify runtime code.
Do not stage, commit, push, deploy, reset, restore, clean, or stash.

## Repository lock

Expected repository:

`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:

`landing-mobile-cta-polish`

Run individually:

```powershell
Get-Location
git rev-parse --show-toplevel
git branch --show-current
git log -1 --oneline
git status --short --untracked-files=all
```

Stop on root or branch mismatch.

The worktree is heavily dirty. Treat every existing path as founder-owned.

## Allowed writes

Create only new files under:

- `reports/attention-desk-runtime-proof-review-v1/**`
- `output/attention-desk-runtime-proof-review-v1/**`

Do not edit any existing file.

## Governing sources

Read:

1. `docs/product-concept/attention-desk/ATTENTION_DESK_ARCHITECTURE_FREEZE_v1.md`
2. `reports/attention-desk-arch3-freeze-v1/ARCHITECTURE_FREEZE_SUMMARY.md`
3. `reports/attention-desk-arch3-freeze-v1/BUILD_REPORT.md`
4. `reports/attention-desk-arch3-freeze-v1/COMPONENT_INVENTORY.md`
5. `reports/attention-desk-arch3-evidence-v2/FOUNDER_DECISION_SHEET.md`
6. `reports/attention-desk-arch3-evidence-v2/TECHNICAL_SPIKE.md`
7. `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`
8. `RC1_BETA_PRODUCT_CONTRACT.md`
9. `pine/rangeclarity_beta_demo.pine`
10. `reports/attention-desk-runtime-proof-v1/IMPLEMENTATION_REPORT.md`

Inspect all new implementation files under:

- `app/product-lab/attention-desk-v1/**`
- `components/attention-desk-v1/**`
- `lib/attention-desk-v1/**`
- `public/product-lab/attention-desk-v1/**`
- `tests/e2e/attention-desk-proof.e2e.ts`
- `output/attention-desk-runtime-proof-v1/**`

Source precedence:

1. Pine and Product Truth control vocabulary.
2. Architecture Freeze controls information architecture.
3. Evidence Vitality founder decision controls Variant A behavior.
4. The runtime proof must not imply live Pine calculation, current prices, signals, action, or automatic TradingView synchronization.

## Review objective

Determine whether the isolated runtime proof is faithful, technically sound, accessible, honest about its limitations, and ready for a founder preview deployment.

Do not judge whether the broader RangeClarity website is production-ready.
Do not reopen the product architecture.
Do not add new features.

## Required review passes

### 1. Scope and repository safety

Verify:

- only new files were created for this proof;
- no existing tracked file was modified by the implementation;
- no package or lockfile change;
- no Pine, payment, API, beta, homepage, admin, or email change;
- route is unlinked from public navigation;
- route is noindex/nofollow;
- route is absent from the sitemap;
- no secrets or private URLs are embedded;
- vendored third-party assets include correct license and attribution.

Flag any scope leak.

### 2. Architecture fidelity

Verify ARCH-3 remains intact:

- product bar;
- selected-object band;
- horizontal State Gate fused to the chart;
- chart is the dominant evidence surface;
- one fixed Reasoning Dossier;
- Session Result is visually and semantically separate from chart State;
- Queue is closed by default and secondary;
- Queue overlays without reflowing the chart;
- mobile uses a bottom sheet;
- previous/next preserves selected-object continuity.

Fail if ARCH-1 anatomy, dashboard-card drift, terminal drift, or a new product organ appears.

### 3. Product truth and claim integrity

Verify:

- State values are exactly SKIP / WATCH / CLEAR;
- Missing Piece, Phase, and Chase use implemented vocabulary;
- Instruction remains None;
- no score bands;
- no `Participation unresolved`;
- no volume-as-scored-lens claim;
- no signal, recommendation, entry, exit, target, prediction, opportunity, or urgency language;
- no claim that the web proof runs Pine;
- no claim that fixture prices are current or live;
- calibrated concept readings are labeled honestly;
- historical fixtures do not display later price movement as outcome proof;
- Session Result is computed from the chart array.

### 4. Data and chart implementation

Review:

- TypeScript data contract;
- fixture provenance;
- fixture integrity and bounded windows;
- whether reusing two OHLC windows across ten illustrative charts creates misleading visual repetition;
- Lightweight Charts loader lifecycle;
- cleanup and resize behavior;
- stale-script or duplicate-instance risk;
- chart loading/error fallback;
- visual overlays and whether they imply unsupported precision;
- accessibility text alternative;
- reduced-motion behavior;
- third-party attribution visibility.

Identify anything that would prevent a preview deployment.

### 5. React / Next.js engineering

Review:

- client/server boundaries;
- component ownership;
- state transaction consistency;
- event listener cleanup;
- focus restoration;
- drawer/sheet lifecycle;
- inert/scroll locking behavior;
- possible hydration issues;
- bundle and script-loading implications;
- error handling;
- CSS module isolation;
- mobile rendering;
- code maintainability.

Do not refactor. Record findings only.

### 6. Rendered visual QA

Start the existing application without modifying package files.

Prefer the available Browser workflow. If unavailable, use installed Playwright and record the reason.

Inspect:

- `http://localhost:3000/product-lab/attention-desk-v1`
- `http://localhost:3000/product-lab/attention-desk-v1?scenario=zero`

Required viewports:

- 1440×1024
- 1180×900
- 900×900
- 430×932
- 390×844
- 360×800

Capture at minimum:

- desktop default;
- desktop Queue open;
- desktop zero-CLEAR;
- mobile default;
- mobile Queue open;
- mobile zero-CLEAR.

Store screenshots only under:

`output/attention-desk-runtime-proof-review-v1/screenshots/`

Review:

- five-second State comprehension;
- five-second Missing Piece comprehension;
- chart dominance;
- visual separation of State and Session Result;
- Queue secondary status;
- mobile first-viewport product moment;
- typography;
- contrast;
- clipping;
- overflow;
- alignment;
- evidence vitality;
- serious-work-product credibility;
- whether it still feels too dark, flat, generic, or lifeless.

### 7. Interaction and accessibility QA

Test:

- previous/next;
- complete selected-chart transaction;
- Queue open/close;
- Escape close;
- focus trap;
- focus return;
- keyboard row navigation;
- selection from Queue;
- disclosure controls;
- aria-live update;
- reduced motion;
- 44px touch targets;
- visible focus;
- chart accessible summary;
- no horizontal overflow;
- no dead controls;
- no console/page errors.

Review the existing E2E test quality. Identify false-positive risk, brittle assertions, missing important assertions, and any test that passes without proving the visible product.

### 8. Validation

Run:

```powershell
npm.cmd run typecheck
npm.cmd run build
```

For lint:

- run the repository lint command;
- distinguish pre-existing dirty-tree failures from proof-owned failures;
- also run ESLint scoped to the proof directories;
- do not edit pre-existing prototype outputs or lint configuration.

Run the targeted proof E2E suite using the installed Playwright CLI without installing packages.

Record exact commands, exit codes, and pass counts.

## Severity model

Classify findings:

- BLOCKER — invalidates the proof or makes preview deployment unsafe.
- HIGH — materially harms semantics, accessibility, honesty, or core workflow.
- MEDIUM — visible or engineering problem that should be fixed before production, but does not block founder review.
- LOW — polish or maintainability issue.
- NOTE — accepted limitation or future integration concern.

Every finding must include:

- severity;
- user-visible or engineering impact;
- evidence;
- exact file/region;
- recommended repair;
- whether it blocks founder review;
- whether it blocks preview deployment.

## Required outputs

Create:

```text
reports/attention-desk-runtime-proof-review-v1/
  REVIEW_REPORT.md
  FINDINGS_LEDGER.md
  ARCHITECTURE_FIDELITY.md
  PRODUCT_TRUTH_REVIEW.md
  ENGINEERING_REVIEW.md
  VISUAL_QA.md
  ACCESSIBILITY_QA.md
  TEST_QUALITY_REVIEW.md
  PREVIEW_DEPLOYMENT_DECISION.md
```

Create:

```text
output/attention-desk-runtime-proof-review-v1/
  screenshots/
  qa-measurements.json
  FINAL_STATUS.txt
```

## Decision rules

`READY_FOR_FOUNDER_REVIEW: YES` requires:

- zero BLOCKER;
- zero HIGH semantic or claim-integrity issue;
- route renders correctly on desktop and mobile;
- State and Missing Piece are obvious;
- chart remains dominant;
- Session Result cannot be mistaken for chart State;
- Queue interaction and keyboard flow pass;
- no material accessibility failure;
- no scope leak.

`READY_FOR_PREVIEW_DEPLOYMENT: YES` additionally requires:

- no secret or public-route exposure;
- correct noindex/nofollow;
- correct third-party license/attribution;
- clean typecheck/build;
- proof-owned lint clean;
- targeted E2E passes;
- no critical console or runtime error.

This does not authorize production deployment.

## Final status

End `FINAL_STATUS.txt` and the final response with:

```text
REVIEW_MODE: INDEPENDENT_READ_ONLY
ARCHITECTURE_FIDELITY: PASS / WARN / FAIL
PRODUCT_TRUTH: PASS / WARN / FAIL
ENGINEERING_QUALITY: PASS / WARN / FAIL
VISUAL_QA: PASS / WARN / FAIL
ACCESSIBILITY_QA: PASS / WARN / FAIL
TEST_QUALITY: PASS / WARN / FAIL
SCOPE_INTEGRITY: PASS / WARN / FAIL
READY_FOR_FOUNDER_REVIEW: YES / NO
READY_FOR_PREVIEW_DEPLOYMENT: YES / NO
READY_FOR_PRODUCTION: NO
NEXT_AUTHORIZED_STEP: FOUNDER_DECISION
```

Do not modify runtime files.
Do not stage, commit, push, merge, deploy, reset, restore, clean, or stash.

# 03b — Product-Truth Audit + Standalone 10-Chart Journal

Runner: Codex

## Context

The following paid-beta documents now exist:

- `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md`
- `output/beta-proof-sprint/SAMPLE_REPORT_CARD_PACK_v1.md`
- `output/beta-proof-sprint/FOUNDER_CALIBRATION_NOTES_v1.md`

Before more fulfillment work is built, their product vocabulary must match the actual RangeClarity beta implementation. The repository is heavily dirty, so this pass must remain tightly scoped.

The product doctrine is fixed:

- RangeClarity answers: “Does this chart deserve attention?”
- RC Score is permission for closer review, not prediction.
- SKIP / WATCH / CLEAR are attention states only.
- High scores must be rare.
- False confidence is the primary failure mode.
- The weakest important lens caps the score.
- Missing Piece is the binding constraint: why the score is not higher.
- Volume/participation may be described only according to the current implementation. Do not invent it as a scoring cap if it is context-only.

## Repository lock

Before editing, verify:

- Git root is `C:/Users/USER/Claude/Projects/RangeClarity`.
- Branch is `landing-mobile-cta-polish`.

If either is wrong, stop with `BLOCKED` and edit nothing.

Record the existing dirty tree. Treat all pre-existing changes as founder-owned. Do not clean, reset, restore, stash, stage, or modify unrelated files.

## Governing sources

Read these before editing:

- `RC1_BETA_PRODUCT_CONTRACT.md`
- `pine/rangeclarity_beta_demo.pine`
- `reports/pine-dev-loop/iteration-003-patch-d1.md` if present
- `reports/beta-proof-sprint/DELIVERABLES.md`
- `reports/beta-proof-sprint/SPRINT_SPEC.md`
- `reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md`
- the three existing beta-proof documents listed above

Use current product code/contract as the source of truth for visible labels and behavior. Planning documents may explain intent but may not override current product truth.

## Task A — audit and repair the three existing documents

Audit every claim involving:

- State names and thresholds.
- RC Score display and whether “score bands” actually exist.
- Phase labels and allowed values.
- Chase labels and allowed values.
- Missing Piece labels and allowed values.
- Whether volume/participation is a scoring input, a cap, or context only.
- Any claim that one field alone produces SKIP, WATCH, or CLEAR.
- Any wording that implies action, direction, timing, outcome, or certainty.

Correct only verified mismatches. Do not invent substitute labels, ranges, thresholds, or product capabilities.

Specific safety rule: if the product exposes one score rather than public score bands, replace invented numeric ranges with a truthful illustrative format that cannot be mistaken for a real threshold. If the sources conflict or are ambiguous, preserve the safer wording and document the conflict instead of guessing.

## Task B — create the standalone Journal

Create:

`output/beta-proof-sprint/TEN_CHART_ATTENTION_JOURNAL_v1.md`

It must be a complete first-activation artifact, separate from the short row shown inside the Beta Access Pack.

Required structure:

1. `# RangeClarity — 10-Chart Attention Journal`
2. `v1.0 — beta`
3. A short explanation that this is a calibration exercise, not a record of market outcomes.
4. `## First Session Instructions`
5. `## Journal`
6. `## Session Summary`
7. `## Feedback To Bring To The Private Beta Desk`
8. `## Safety Reminder`

The Journal table must contain exactly 10 blank numbered rows and these fields:

- `#`
- `Chart label`
- `Timeframe`
- `RC State`
- truthful score or score-band field matching the product
- `Missing Piece`
- `Phase`
- `Chase`
- `What looked noisy?`
- `Why attention / no attention?`
- `What did I ignore?`
- `Feedback / confusion`

Session Summary must include:

- SKIP count.
- WATCH count.
- CLEAR count.
- Whether this was a zero-CLEAR session.
- Repeated Missing Pieces.
- Repeated Phase/Chase conditions.
- The one row most worth discussing for calibration.

The Journal must not contain entries, exits, targets, stop-loss guidance, PnL, outcomes, performance tracking, predictions, or a “trade log” framing.

## Task C — write the audit record

Create:

`output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`

Include:

- Repo-lock result.
- Sources read.
- Exact product vocabulary verified.
- Every correction made, by file and section.
- Every unresolved ambiguity.
- Explicit classification of volume/participation in the current implementation.
- Whether the example score displays are literal, illustrative, or removed.
- Files not touched.
- Verdict: `PASS`, `WARN`, or `BLOCKED`.

## Hard scope

Allowed edits/creates only:

- `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md`
- `output/beta-proof-sprint/SAMPLE_REPORT_CARD_PACK_v1.md`
- `output/beta-proof-sprint/FOUNDER_CALIBRATION_NOTES_v1.md`
- `output/beta-proof-sprint/TEN_CHART_ATTENTION_JOURNAL_v1.md`
- `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`

Do not edit:

- `app/**`
- `lib/**`
- `components/**`
- `pine/**`
- APIs, payments, email logic, stores, package files, config, env, tests, sitemap, robots, or existing reports/prompts

Do not stage, commit, push, merge, deploy, install packages, or alter external services.

## Validation

- Confirm the Journal has exactly 10 blank rows.
- Confirm all product labels used in the four customer-facing documents are grounded in the governing product sources.
- Run a forbidden-language scan over the four customer-facing documents.
- Run `git diff --check` only on allowed modified tracked files; note that new untracked Markdown files will not appear in a normal diff until staged, and staging is forbidden.
- Do not run a full application build for this documentation-only pass.

End with a concise handoff and explicit verdict.

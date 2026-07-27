# 13 — B3 Fulfillment Readiness + Dry-Run Pack

Runner: Codex

## Context

B1/B2/W1/W2/W3 public-copy remediation is complete. The remaining release blocker is B3: fulfillment readiness.

Expected beta-proof inputs now include:

- `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md`
- `output/beta-proof-sprint/TEN_CHART_ATTENTION_JOURNAL_v1.md`
- `output/beta-proof-sprint/SAMPLE_REPORT_CARD_PACK_v1.md`
- `output/beta-proof-sprint/FOUNDER_CALIBRATION_NOTES_v1.md`
- `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`
- the outputs created by `prompts/beta-proof-sprint/08-ops-sop.md`
- the outputs created by `prompts/beta-proof-sprint/04-discord-beta-desk.md`

The goal of this pass is not to claim launch readiness. It is to turn the remaining manual work into an exact, executable dry-run pack.

## Repository lock

Verify the expected Git root and `landing-mobile-cta-polish` branch. If wrong, stop and edit nothing.

Record the dirty tree and leave every unrelated file untouched.

## Governing sources

Read:

- `reports/beta-proof-sprint/DELIVERABLES.md`
- `reports/beta-proof-sprint/QA_AND_LAUNCH_CHECKLIST.md`
- `reports/beta-proof-sprint/SPRINT_SPEC.md`
- `reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md`
- `reports/landing-lab-parallel/COMPLIANCE_REMEDIATION_REPORT.md`
- all current files under `output/beta-proof-sprint/`

## Task A — inventory fulfillment truth

Build a matrix for every promised item:

- Standard Beta: TradingView access after payment confirmation/review, setup guide, Beta Access Pack, 10-Chart Attention Journal, state orientation, Private Beta Desk after review.
- Extended Beta: everything in Standard plus Sample Report Card Pack, Founder Calibration Notes, priority beta feedback review, deeper setup guidance, earlier product iteration notes.
- Free Preview: preview notes, limited sample Report Card previews, product updates, lead capture only; no live TradingView access, checkout, trial, or Desk.

For each item classify:

- `READY`
- `DRAFT ONLY`
- `MISSING`
- `REQUIRES FOUNDER ACTION`
- `REQUIRES EXTERNAL-SERVICE ACTION`
- `UNVERIFIED`

Do not mark an item ready because a plan or blueprint exists. A real Desk, real invite flow, and successful dry run require evidence.

## Task B — create two exact dry-run checklists

Create:

`output/beta-proof-sprint/B3_STANDARD_DRY_RUN.md`

and

`output/beta-proof-sprint/B3_EXTENDED_DRY_RUN.md`

Each must include:

- Test identity fields.
- Date/time fields.
- Intake submission evidence.
- Exact plan verification.
- Lemon Squeezy confirmation evidence or clearly labeled safe simulation.
- TradingView username validation.
- Manual review decision.
- Manual TradingView grant evidence or clearly labeled simulation.
- Email sent/received evidence.
- Exact materials delivered.
- Private Beta Desk invitation evidence.
- Desk acceptance evidence.
- Status-log update.
- 48-hour feedback request.
- Failure/rollback notes.
- Final verdict.

Extended must additionally verify:

- Sample Report Card Pack.
- Founder Calibration Notes.
- Priority-feedback status.
- Deeper setup guidance.
- Earlier iteration-note location.

No step may be silently skipped. A simulation must be labeled `SIMULATED`, never presented as real evidence.

## Task C — create the readiness report

Create:

`output/beta-proof-sprint/B3_FULFILLMENT_READINESS_REPORT.md`

Include:

1. Executive status.
2. Artifact inventory.
3. Standard path readiness.
4. Extended path readiness.
5. Private Beta Desk readiness.
6. Operations SOP readiness.
7. Email-template readiness.
8. Status logging readiness.
9. Exact founder/manual actions still required.
10. Exact evidence required to close B3.
11. Stop conditions.
12. Verdict.

The verdict may be:

- `READY_FOR_MANUAL_DRY_RUN`
- `BLOCKED`
- `B3 CLOSED`

`B3 CLOSED` is forbidden unless the repository contains concrete evidence of successful Standard and Extended end-to-end dry runs and a real, invitation-ready Private Beta Desk. A blueprint alone is not enough.

## Hard scope

Create exactly these three files only:

- `output/beta-proof-sprint/B3_STANDARD_DRY_RUN.md`
- `output/beta-proof-sprint/B3_EXTENDED_DRY_RUN.md`
- `output/beta-proof-sprint/B3_FULFILLMENT_READINESS_REPORT.md`

Do not edit any existing file.

Do not perform real purchases, send real emails, grant TradingView access, create or modify a Discord server, invite anyone, edit runtime code, change payments/APIs/config, stage, commit, push, deploy, or install packages.

## Validation

- Verify every currently promised paid entitlement appears in the relevant checklist.
- Verify Free Preview is not included in either paid fulfillment path.
- Verify no public Discord link is written.
- Verify no signal, market-call, trade-idea, outcome, or performance language is introduced.
- Report missing evidence honestly.

End with an explicit handoff for the founder returning to the computer.

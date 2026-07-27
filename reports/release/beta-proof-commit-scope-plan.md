# Beta Proof Commit Scope Plan

**Purpose:** Surgical founder review only. Nothing was staged or committed by the closure run.  
**Starting worktree:** 233 founder-owned status entries captured verbatim in `reports/beta-proof-sprint/FINAL_CLOSURE_BASELINE.md`.

## Non-negotiable staging rule

Review every path before staging. Do not bulk-stage the worktree. In particular, do not use a repository-wide add command, a directory wildcard that captures unrelated files, or a GUI “stage all” action.

The exact exclusion set is: **every path in the founder-owned starting baseline except a path the founder affirmatively selects from Scope A or Scope B below, plus every generated test artifact listed in the final-status section of this plan.** This set definition is deliberate: it preserves every pre-existing change unless separately reviewed.

## Scope A — Product Truth commit candidate

These five files form the reconciled Product Truth/customer core and should be reviewed together:

- `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`
- `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md`
- `output/beta-proof-sprint/TEN_CHART_ATTENTION_JOURNAL_v1.md`
- `output/beta-proof-sprint/SAMPLE_REPORT_CARD_PACK_v1.md`
- `output/beta-proof-sprint/FOUNDER_CALIBRATION_NOTES_v1.md`

Before this commit: re-read the Pine precedence section; run the canonical vocabulary and entitlement scans recorded in the Product Truth Audit; confirm no runtime/Pine file is selected.

## Scope B — Beta Proof closure commit candidate

### Customer fulfillment, operations, Desk, content, and closure

- `output/beta-proof-sprint/FULFILLMENT_MANIFEST_v1.md`
- `output/beta-proof-sprint/FIRST_PAID_USER_HANDOFF_PACKET_v1.md`
- `output/beta-proof-sprint/TRADINGVIEW_SETUP_GUIDE_v1.md`
- `output/beta-proof-sprint/FREE_PREVIEW_CONTENT_PACK_v1.md`
- `output/beta-proof-sprint/EXTENDED_BETA_SERVICE_GUIDE_v1.md`
- `output/beta-proof-sprint/PRODUCT_ITERATION_NOTE_001.md`
- `output/beta-proof-sprint/MANUAL_BETA_OPERATIONS_SOP_v1.md`
- `output/beta-proof-sprint/BETA_MEMBER_STATUS_LOG_TEMPLATE_v1.md`
- `output/beta-proof-sprint/BETA_EMAIL_AND_MESSAGE_TEMPLATES_v1.md`
- `output/beta-proof-sprint/PRIVATE_BETA_DESK_BLUEPRINT_v1.md`
- `output/beta-proof-sprint/PRIVATE_BETA_DESK_PINNED_MESSAGES_v1.md`
- `output/beta-proof-sprint/BETA_DESK_MODERATION_LOG_TEMPLATE_v1.md`
- `output/beta-proof-sprint/X_CONTENT_CALENDAR_v1.md`
- `output/beta-proof-sprint/NEXT_PRODUCT_MOCKUP_SPECS_v1.md`
- `output/beta-proof-sprint/FAKE_USER_DRY_RUN_v1.md`
- `output/beta-proof-sprint/RELEASE_READINESS_MATRIX.md`
- `output/beta-proof-sprint/FOUNDER_MANUAL_ACTIONS.md`
- `output/beta-proof-sprint/FINAL_SPRINT_CLOSURE.md`

### Supersession-only edits

- `output/beta-proof-sprint/MANUAL_OPERATIONS_SOP_v1.md`
- `output/beta-proof-sprint/DISCORD_BETA_DESK_BLUEPRINT_v1.md`
- `output/beta-proof-sprint/POSTIZ_READY_X_DRAFTS.md`
- `output/beta-proof-sprint/B3_FULFILLMENT_READINESS_REPORT.md`

### Reports and resumable evidence

- `reports/beta-proof-sprint/FINAL_CLOSURE_BASELINE.md`
- `reports/beta-proof-sprint/FINAL_DELIVERABLE_GAP_AUDIT.md`
- `reports/beta-proof-sprint/OPPOSING_AGENT_FINAL_REVIEW.md`
- `reports/beta-proof-sprint/FINAL_COMPLIANCE_AND_DOCTRINE_REVIEW.md`
- `reports/beta-proof-sprint/PRODUCTION_SURFACE_AUDIT_FINAL.md`
- `reports/beta-proof-sprint/FINAL_LAUNCH_QA.md`
- `reports/release/beta-proof-commit-scope-plan.md`
- `output/beta-proof-sprint/final-closure-run/state.json`
- `output/beta-proof-sprint/final-closure-run/RUN_LOG.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-00.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-01.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-02.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-03.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-04.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-05.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-06.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-07.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-08.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-09.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-10.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-11.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/phase-12.md`

Before this commit: run UTF-8/NUL/final-newline/table/path/invitation checks; review the exact file list; confirm placeholders are explicitly labeled; confirm state is COMPLETE.

## Scope C — Separate web/funnel remediation commit, not part of this run

These are prospective review paths, not files changed by the closure run. Only include files actually corrected and reviewed in the authorized runtime pass:

- `app/designs/rangeclarity-clarity-gate-v1/page.tsx`
- `app/beta/page.tsx`
- `app/beta/onboarding/page.tsx`
- `app/beta/how-to-use/page.tsx`
- `app/beta/faq/page.tsx`
- `app/beta/tradingview-access/page.tsx`
- `app/beta/feedback/page.tsx`
- `app/beta/feedback/FeedbackForm.tsx`
- `app/terms/page.tsx`
- `app/privacy/page.tsx`
- `app/beta/BetaSignupForm.tsx`
- `app/api/beta-signup/route.ts`
- `app/beta/admin/page.tsx`
- `app/beta/admin/AdminConsole.tsx`
- `app/beta/admin/GrantConsole.tsx`
- `app/api/admin/beta/route.ts`
- `app/api/admin/beta/grant/route.ts`
- `lib/betaStore.ts`
- `lib/notifyAdminEmail.ts`
- `lib/payments/providers/manual.ts`
- `tests/e2e/home.e2e.ts`
- `tests/e2e/beta.e2e.ts`

Before this commit: obtain the founder's admin/store and duplicate-plan decisions; test first-time and duplicate Standard/Extended selections; verify exact checkout URL identity without submitting an uncontrolled transaction; verify plan-correct customer email/material behavior; run lint, typecheck, build, targeted E2E, and full E2E.

## Unrelated founder-owned paths to exclude

Exclude every baseline path not explicitly selected from Scope A/B/C. The baseline is the authoritative exact list, including pre-existing changes under `app/**`, `lib/**`, `components/**`, `tests/**`, `pine/**`, prompts, other reports/outputs, assets, configuration, and local workspace metadata. Do not infer ownership from modification time.

Also exclude all generated validation output under `test-results/**` and `playwright-report/**`; these may contain screenshots, traces, HTML, and transient failure context. Exact current generated paths are appended after the final status capture.

Never include environment files, package/lockfile changes, Pine changes, or unrelated workspace metadata in a Beta Proof documentation commit.

## Recommended commit order

1. Product Truth core (Scope A).
2. Beta Proof fulfillment/operations/Desk/content artifacts and reports (Scope B).
3. Separately authorized runtime/funnel remediation plus focused tests (only the reviewed subset of Scope C).

The founder should review the diff and status after each commit boundary and re-run that boundary's validations before continuing. Public release remains blocked until external/manual gates and explicit approval are recorded.

## Final-status generated-test exclusion list

Exclude these exact current generated paths:

- `playwright-report/index.html`
- `test-results/.last-run.json`
- `test-results/home.e2e.ts-homepage-smoke-d9ce0-core-thesis-and-primary-CTA-desktop/error-context.md`
- `test-results/home.e2e.ts-homepage-smoke-d9ce0-core-thesis-and-primary-CTA-desktop/test-failed-1.png`
- `test-results/home.e2e.ts-homepage-smoke-d9ce0-core-thesis-and-primary-CTA-desktop/trace.zip`
- `test-results/home.e2e.ts-homepage-smoke-d9ce0-core-thesis-and-primary-CTA-mobile/error-context.md`
- `test-results/home.e2e.ts-homepage-smoke-d9ce0-core-thesis-and-primary-CTA-mobile/test-failed-1.png`
- `test-results/home.e2e.ts-homepage-smoke-d9ce0-core-thesis-and-primary-CTA-mobile/trace.zip`
- `test-results/screenshots.e2e.ts-screenshot-beta-desktop/screens/desktop-beta.png`
- `test-results/screenshots.e2e.ts-screenshot-beta-mobile/screens/mobile-beta.png`
- `test-results/screenshots.e2e.ts-screenshot-home-desktop/screens/desktop-home.png`
- `test-results/screenshots.e2e.ts-screenshot-home-mobile/screens/mobile-home.png`

The `test-results/**` entries already existed in the founder-owned baseline and were left in place as instructed; the HTML report is a new local-validation artifact. None belongs in a Product Truth or Beta Proof documentation commit.

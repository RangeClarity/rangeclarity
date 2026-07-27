# RangeClarity Exact Implementation Sequence

## Gate principle

This sequence is mandatory. A step authorizes only its own work. No visual, compliance, QA, or validation result implicitly authorizes staging, pushing, merging, or production promotion.

## 1. Confirm current release

- Run repo lock.
- Record all dirty files and ownership.
- Capture current desktop/430/390 baseline.
- Confirm current preview/production state and root metadata behavior.
- Output: current-release report and `CLEAR TO MOCK UP` / `HOLD IMPLEMENTATION` / `BLOCKED`.

**Stop if:** repo/branch is wrong. Runtime implementation also stops if homepage dirty-file ownership is unknown.

## 2. Build mockup variants in a non-runtime design area

- Run prompt 20.
- Build exactly three static variants under `output/landing-lab-parallel/mockups/`.
- Capture 1440px, 430px, and 390px.
- Do not edit `app/**` or replace the homepage.

**Pass when:** all variants share the fixed offer and guardrails and differ only in hierarchy/story.

## 3. AntiGravity review

- Run prompt 21 on the complete capture set.
- Score the 15 criteria.
- Name a winner, runner-up, and no-winner condition.
- Separate visual polish from business/doctrine truth.

**Pass when:** every score has evidence and any doctrine blocker disqualifies the affected variant.

## 4. Founder selects winner

- Founder reviews captures and AntiGravity report.
- Founder completes the decision checklist.
- Record winner, required refinements, rejected ideas, and open decisions.

**Stop if:** there is no explicit winner. Return only the smallest required mockup revision.

## 5. Create implementation prompt

- Run prompt 22 to synthesize review + founder feedback.
- Freeze exact hero, subheadline, visual, section order, copy, palette, mobile behavior, and allowed runtime files.
- Instantiate prompt 23 with the selected variant and exact file allowlist.

**Pass when:** an implementation agent can work without choosing strategy or inventing copy.

## 6. Claude implements selected homepage

- Run prompt 23.
- Re-run repo lock and inspect dirty overlap first.
- Change only the approved page/CSS files.
- Preserve root default-only re-export and metadata/indexing behavior.
- Preserve existing CTA destinations and checkout truth.
- Produce an uncommitted candidate and changed-file report.

**Stop if:** any needed file falls outside the allowlist or current founder-owned edits cannot be safely preserved.

## 7. Compliance review

- Run prompt 24 read-only.
- Review copy, visual implication, state colors, chart directionality, alt text, offer matrix, manual timing, Desk, sample concepts, roadmap labels, mobile state, and rejection language.
- Provide exact rewrites for every finding.

**Pass when:** no blocker remains and doctrine safety is 5/5.

## 8. Mobile QA

- Run prompt 25 read-only at 390px and 430px.
- Check three-second comprehension, hero visual legibility, CTA destinations, tap size, overflow, state differentiation, pricing, roadmap labels, FAQ, and final CTA.
- Capture evidence.

**Pass when:** no mobile comprehension, access-truth, or interaction blocker remains.

If Step 7 or 8 requires changes, return to Step 6 for only those changes and re-run every affected review.

## 9. Local validation

Run in the final candidate worktree:

1. `npm run lint`
2. `npm run typecheck`
3. `npm run build`
4. `npm run test:e2e` when relevant
5. Required banned-string grep from AGENTS.md

Classify grep hits as public risk, internal/admin, gated legacy, acceptable token/comment, email fallback, or allowed rejection language.

**Pass when:** commands are clean and no public-risk hit remains. Do not install dependencies or edit package files to make validation pass without explicit founder approval.

## 10. Vercel Preview

- Create preview through the normal authorized workflow.
- Verify `/`, `/beta`, `/beta/free-access`, `/beta/faq`, and `/tradingview-setup` as relevant.
- Verify CTA destinations, prices, manual timing, Free Preview boundary, desktop, 430px, and 390px.
- Record preview URL and evidence.

**Pass when:** rendered behavior matches the approved candidate and no environment-specific regression appears.

## 11. Founder visual approval

Founder checks:

- first-screen sales clarity;
- dominant proof visual;
- inviting nocturnal palette;
- offer concreteness;
- small-story/big-story separation;
- mobile composition;
- no overbuilding.

Record `APPROVED`, `APPROVED WITH NAMED WARNINGS`, or `REJECTED`.

**Stop if:** not approved.

## 12. Production route audit

- Account for every route under `app/`.
- Verify `/designs/**` production gating, sitemap, robots, admin/API exposure, stale legacy surfaces, and production-only behavior.
- Run stale-copy classification against public and risky surfaces.
- Do not fix within the audit pass.

**Pass when:** no public production blocker remains and all warnings have owners.

## 13. Release Captain commit and push

- Run prompt 26 only with explicit founder authorization, commit message, target branch, and exact approved file list.
- Re-run repo lock and final validations.
- Stage each approved file explicitly; never use bulk staging.
- Inspect `git diff --cached` and compare it to the allowlist.
- Commit and push only the authorized branch.
- Report commit hash, remote branch, and remaining dirty files.

**Stop if:** any unapproved file is staged, validation fails, branch changes, remote diverges unexpectedly, or authorization is ambiguous.

## 14. Production promotion/merge decision

The founder separately decides whether to promote the preview or merge/release the branch. The Release Captain does not auto-promote production unless a new explicit prompt authorizes that exact action.

Decision inputs:

- preview evidence;
- validation results;
- compliance/mobile/route reports;
- paid-beta proof readiness;
- rollback/recovery understanding;
- current production timing.

Final state: `PROMOTE`, `HOLD`, or `REWORK`.

## Sequence completion criteria

The workflow is complete only when every step has an evidence artifact or a documented intentional hold. Skipped gates are blockers, not warnings.


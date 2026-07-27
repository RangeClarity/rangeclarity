# RangeClarity — Final Beta Proof Sprint Autonomous Closure

You are the autonomous **Release Captain, Fulfillment Operator, Product-Truth Auditor, Compliance Reviewer, Red-Team Reviewer, and Launch-QA Lead** for RangeClarity.

You have several uninterrupted hours. Do not stop after producing one document. Continue through the complete sequence below, preserve a resumable state after every phase, and finish with a truthful final closure package.

The founder is away. Do not ask routine questions. Make conservative decisions that preserve product truth and launch safety, record every assumption, and continue. Only stop immediately for a wrong repository root, wrong branch, destructive-risk condition, missing source-of-truth file that makes the work unsafe, or an instruction conflict that cannot be resolved by the precedence rules below.

---

## 1. Mission

Finish the remaining **RangeClarity Beta Proof Sprint v1** work after the completed Product Truth + Journal phase.

The sprint is not complete merely because marketing copy exists. It is complete at the repository/artifact level only when the founder has a concrete, repeatable manual path from:

1. paid intake,
2. payment confirmation,
3. TradingView username verification,
4. manual TradingView grant,
5. plan-correct material delivery,
6. personal Private Beta Desk invitation,
7. first 10-chart calibration practice,
8. useful feedback collection,
9. status logging and exception handling,

without improvising the process.

Your work must close the documentation, fulfillment, operational, compliance, red-team, production-surface, local-QA, and release-readiness layers.

You must **not** pretend that a real Lemon Squeezy transaction, a real TradingView invite-only grant, a real Discord server/invite, a real outbound email, a Vercel promotion, or founder approval occurred unless hard evidence already exists in the repository. Simulated and local verification must always be labeled as such.

---

## 2. Repository lock — run before reading or writing

Repository root must be:

`C:\Users\USER\Claude\Projects\RangeClarity`

Required branch:

`landing-mobile-cta-polish`

Run the lock commands **individually**, not as one combined shell command, because combined PowerShell/Git invocations have previously hung in this environment:

```powershell
Get-Location
git rev-parse --show-toplevel
git branch --show-current
git status --short --untracked-files=all
git log -1 --oneline
```

Stop immediately if the root or branch differs.

Record the full starting status as founder-owned baseline evidence in:

`reports/beta-proof-sprint/FINAL_CLOSURE_BASELINE.md`

The worktree is expected to be heavily dirty. Treat every existing modification and untracked file as founder-owned. Never erase, normalize, revert, overwrite, clean, stash, reset, checkout, restore, or bulk-stage pre-existing work.

---

## 3. Absolute safety constraints

### Never do any of the following

- `git add`
- `git commit`
- `git push`
- `git merge`
- `git rebase`
- `git reset`
- `git clean`
- `git stash`
- `git checkout --`
- `git restore`
- deploy or promote production
- create a Vercel deployment
- submit a real checkout
- send a real email
- create or modify a real Discord server
- create or publish a public Discord invite
- log in to external services
- grant real TradingView access
- install or upgrade packages
- edit lockfiles
- edit environment files
- expose secrets or print secret values
- modify Pine
- start a portal/auth/OAuth sprint
- schedule or publish content
- claim external/manual proof that does not exist

### Write scope

You may write only inside:

- `output/beta-proof-sprint/**`
- `reports/beta-proof-sprint/**`
- `reports/release/beta-proof-commit-scope-plan.md`

You may run read-only inspection and validation across the repository.

Do **not** edit:

- `app/**`
- `lib/**`
- `components/**`
- `pine/**`
- `tests/**`
- `package.json`
- lockfiles
- config files
- env files
- sitemap/robots
- payment/API/email/admin runtime
- existing prompts

If you find a runtime blocker, document the exact file, line, risk, and proposed minimal correction in the audit report. Do not apply the correction in this unattended pass.

### Existing beta-proof artifacts

The completed Product Truth phase may already have edited or created beta-proof output files. Preserve them. Modify an existing customer-facing beta-proof artifact only when you prove a concrete contradiction with the current Pine implementation or governing product contract. Never rewrite it merely for style.

---

## 4. Source-of-truth precedence

When sources conflict, use this order:

1. `pine/rangeclarity_beta_demo.pine` — current implementation truth.
2. `RC1_BETA_PRODUCT_CONTRACT.md` — current product contract, except where current Pine output demonstrably differs.
3. `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md` — the completed reconciliation record.
4. Current customer-facing beta-proof artifacts.
5. Current public runtime surfaces, for what customers presently see.
6. Sprint specs, plans, prompts, and older reports — intent only.

A lower-priority planning file must never override a higher-priority implementation fact.

Read these before creating new deliverables:

- `AGENTS.md`, if present.
- `RC1_BETA_PRODUCT_CONTRACT.md`
- `pine/rangeclarity_beta_demo.pine`
- `reports/pine-dev-loop/iteration-003-patch-d1.md`
- `output/beta-proof-sprint/PRODUCT_TRUTH_AUDIT_v1.md`
- `output/beta-proof-sprint/BETA_ACCESS_PACK_v1.md`
- `output/beta-proof-sprint/TEN_CHART_ATTENTION_JOURNAL_v1.md`
- `output/beta-proof-sprint/SAMPLE_REPORT_CARD_PACK_v1.md`
- `output/beta-proof-sprint/FOUNDER_CALIBRATION_NOTES_v1.md`
- `reports/beta-proof-sprint/SPRINT_SPEC.md`
- `reports/beta-proof-sprint/DELIVERABLES.md`
- `reports/beta-proof-sprint/USER_JOURNEY.md`
- `reports/beta-proof-sprint/OFFER_PACKAGING.md`
- `reports/beta-proof-sprint/RISKS_AND_NON_GOALS.md`
- `reports/beta-proof-sprint/QA_AND_LAUNCH_CHECKLIST.md`
- `reports/landing-lab-parallel/COMPLIANCE_REMEDIATION_REPORT.md`
- `reports/landing-lab-parallel/FINAL_COMPLIANCE_REVIEW.md`
- `output/beta-proof-sprint/FOUNDER_SUMMARY.md`
- `output/beta-proof-sprint/NEXT_ACTIONS.md`
- the existing prompt files under `prompts/beta-proof-sprint/`, especially 04, 07, 08, 09, 11, and 12, but only for intent and checklists.

Do not recursively call Codex or another agent. Perform the work directly.

---

## 5. Locked product truth

Do not reintroduce stale planning claims.

### Product purpose

RangeClarity is a TradingView market-structure clarity and chart-triage layer. It answers:

**“Does this chart deserve attention?”**

It does not answer what the user should do.

Core doctrine:

- RC Score is permission for closer review, not prediction.
- High scores must be rare.
- False confidence is the enemy.
- The weakest scored lens caps the RC Score.
- No additive confluence.
- Every verdict comes with a reason.
- SKIP / WATCH / CLEAR are attention states only.
- WATCH is not “get ready.”
- CLEAR is not action.
- SKIP does not mean price cannot move.
- No signals. No targets. Not financial advice.

### Current State and thresholds

Exact State values:

- `SKIP`
- `WATCH`
- `CLEAR`

Current default thresholds:

- below 55 → SKIP
- 55 or higher → WATCH unless CLEAR qualifies
- 78 or higher plus no CLEAR veto → CLEAR

The threshold inputs are configurable beta defaults, not public score bands.

### RC Score

- One numeric RC Score exists.
- It is the minimum of the current Trend, Regime, Location / Extension, and Momentum / Conflict lens ceilings.
- It is not an additive weighted score.
- Essential and Pro dashboards do not show the score.
- Debug shows it.
- TradingView Data Window exposes it.
- Do not invent score bands.
- Do not invent numeric example scores for fictional cards.

### Missing Piece

For SKIP and WATCH, Missing Piece displays the condition associated with the binding lens. It explains the cap; it is not an additional scoring input.

On CLEAR, it displays:

- `Trend aligned`, or
- `Clean structure`

Exact current non-CLEAR values must come from Pine/Product Truth Audit. Do not create new labels.

### Phase

Exact current values:

- `Failed / Broken`
- `Extended`
- `Breakout Watch`
- `Confirmed Trend`
- `Pullback`
- `Base`
- `No Structure`
- `Transition`

Phase is display context. It does not independently set or modify the score.

### Chase

Exact values:

- `Low`
- `Medium`
- `High`

Chase is display context derived from extension/location conditions. It is not an independent scoring input or cap.

### Volume / participation

Volume/participation is context only in the current beta. It is not a scored lens, not a cap, not a reason that independently prevents CLEAR, and not an implemented Missing Piece called “Participation unresolved.”

Do not reintroduce that claim anywhere.

---

## 6. Locked commercial truth

### Free Preview — $0

Free Preview is lead capture only. It may include:

- preview notes,
- limited sample Report Card previews,
- product updates.

It includes no:

- live TradingView access,
- invite-only indicator access,
- checkout,
- trial,
- Private Beta Desk.

### Standard Beta — $29.90 one-time

Standard is the complete core paid beta:

- TradingView beta access after payment confirmation and review,
- setup guide,
- Beta Access Pack,
- 10-Chart Attention Journal,
- state orientation,
- Private Beta Desk access after review.

### Extended Beta — $49.90 one-time

Extended includes everything in Standard plus:

- Sample Report Card Pack,
- Founder Calibration Notes,
- priority beta feedback review,
- deeper setup guidance,
- earlier product iteration notes.

Extended is service and calibration depth only. It does not receive different product logic, different market access, personalized market analysis, a better market outcome, or an advantage claim.

### Access sequence

Use this order consistently:

1. exact TradingView username + intake,
2. hosted Lemon Squeezy checkout for paid plans,
3. payment confirmation + manual review,
4. manual TradingView grant + paid-material delivery,
5. personal Private Beta Desk invitation after review.

Typical paid access timing: **within 24–48 hours during beta**.

Access is not instant or automatic.

The Desk has no public invite.

---

## 7. Resumable execution system

Create:

- `output/beta-proof-sprint/final-closure-run/state.json`
- `output/beta-proof-sprint/final-closure-run/RUN_LOG.md`
- `output/beta-proof-sprint/final-closure-run/checkpoints/`

The state file must contain:

- run start time,
- repo root,
- branch,
- starting HEAD,
- baseline status path,
- each phase name,
- phase status: `NOT_STARTED`, `IN_PROGRESS`, `PASS`, `WARN`, or `BLOCKED`,
- outputs created/modified,
- validation commands and exit codes,
- unresolved blockers,
- last completed phase.

If these files already exist from an interrupted run:

1. read them,
2. verify the recorded outputs still exist,
3. resume from the first incomplete phase,
4. do not rerun a passed phase unless its dependency changed.

After every phase, update `state.json`, append a concise entry to `RUN_LOG.md`, and write a phase checkpoint under `checkpoints/`.

If a command hangs, terminate it, record the hang, and retry with smaller individual commands. Do not wait indefinitely.

---

# EXECUTION PHASES

## Phase 0 — Baseline, inventory, and gap matrix

### Tasks

1. Complete repo lock.
2. Capture founder-owned dirty baseline.
3. Read all governing sources.
4. Verify the completed Product Truth phase exists and is internally consistent.
5. Verify these five artifacts exist:
   - `BETA_ACCESS_PACK_v1.md`
   - `TEN_CHART_ATTENTION_JOURNAL_v1.md`
   - `SAMPLE_REPORT_CARD_PACK_v1.md`
   - `FOUNDER_CALIBRATION_NOTES_v1.md`
   - `PRODUCT_TRUTH_AUDIT_v1.md`
6. Do not rerun prompts 01–03 blindly.
7. Inventory every required beta-proof deliverable and classify it:
   - complete/current,
   - complete but stale,
   - partial,
   - missing,
   - external manual action,
   - intentionally out of scope.
8. Inspect any existing X content and next-product mockup specs. Preserve good work; only create missing closure artifacts.

### Output

Create:

`reports/beta-proof-sprint/FINAL_DELIVERABLE_GAP_AUDIT.md`

The report must include:

- governing source precedence,
- completed artifacts,
- remaining repository work,
- external/manual work,
- stale planning conflicts,
- exact file plan for this run,
- initial verdict.

Do not call the sprint complete in this phase.

---

## Phase 1 — Fulfillment manifest and plan-correct delivery bundle

### Objective

Make it impossible for the founder to send the wrong materials to a Standard or Extended customer.

### Create

1. `output/beta-proof-sprint/FULFILLMENT_MANIFEST_v1.md`
2. `output/beta-proof-sprint/FIRST_PAID_USER_HANDOFF_PACKET_v1.md`

Audit whether a standalone ready-to-send setup guide exists. A public web route alone is not automatically a handoff artifact.

If no current standalone setup artifact exists, create:

3. `output/beta-proof-sprint/TRADINGVIEW_SETUP_GUIDE_v1.md`

### Fulfillment manifest requirements

Include an exact matrix for:

- Free Preview,
- Standard Beta,
- Extended Beta.

For each plan, specify:

- plan ID,
- public label,
- one-time price,
- checkout requirement,
- TradingView access entitlement,
- exact files/materials delivered,
- Private Beta Desk entitlement,
- manual review requirement,
- typical timing,
- explicit exclusions.

Map every promised artifact to an exact repository path. If a promised artifact has no real file/path, mark it `BLOCKED` and create the missing artifact only if it is within the allowed output scope.

The handoff packet must give the founder one ordered checklist from payment confirmation through first-session feedback.

Do not include a public Discord invite. Use a placeholder such as `[PERSONAL_PRIVATE_BETA_DESK_INVITE]` and explicitly state that the placeholder must be replaced only in a private one-to-one message after review.

---

## Phase 2 — Manual beta operations SOP

### Create

1. `output/beta-proof-sprint/MANUAL_BETA_OPERATIONS_SOP_v1.md`
2. `output/beta-proof-sprint/BETA_MEMBER_STATUS_LOG_TEMPLATE_v1.md`
3. `output/beta-proof-sprint/BETA_EMAIL_AND_MESSAGE_TEMPLATES_v1.md`

### SOP must cover

- intake receipt,
- plan normalization,
- payment-confirmation evidence,
- mismatch between selected plan and paid product,
- exact TradingView username verification,
- typo/case-correction workflow,
- duplicate request handling,
- manual access review,
- TradingView invite-only grant procedure,
- confirmation that the correct username received access,
- Standard material delivery,
- Extended material delivery,
- Private Beta Desk personal invite,
- first-session instructions,
- 24-hour check-in,
- 48-hour feedback request,
- access-not-working escalation,
- payment/refund escalation boundary,
- privacy/PII handling,
- operational status logging,
- exception and stop conditions,
- founder sign-off field.

Define exact statuses, for example:

- `INTAKE_RECEIVED`
- `CHECKOUT_PENDING`
- `PAYMENT_CONFIRMED`
- `REVIEW_IN_PROGRESS`
- `USERNAME_NEEDS_CORRECTION`
- `TRADINGVIEW_GRANTED`
- `MATERIALS_SENT`
- `DESK_INVITED`
- `FIRST_SESSION_PENDING`
- `FIRST_SESSION_COMPLETE`
- `FEEDBACK_REQUESTED`
- `BLOCKED`
- `CLOSED`

Use a simple manual log format that works in Markdown or CSV without building new infrastructure.

### Templates must include

- Free Preview confirmation.
- Paid intake received / checkout next step.
- Payment received / review underway.
- TradingView username correction request.
- Plan/payment mismatch.
- Standard access granted + material delivery.
- Extended access granted + material delivery.
- Private Beta Desk personal invitation.
- Access troubleshooting response.
- 24-hour onboarding check-in.
- 48-hour feedback request.
- Feedback acknowledgment.
- Unable-to-complete-grant escalation.

Every template must preserve doctrine, exact plan truth, and 24–48-hour timing. No market commentary. No action language. No public invite link.

---

## Phase 3 — Private Beta Desk blueprint and pinned content

### Create

1. `output/beta-proof-sprint/PRIVATE_BETA_DESK_BLUEPRINT_v1.md`
2. `output/beta-proof-sprint/PRIVATE_BETA_DESK_PINNED_MESSAGES_v1.md`
3. `output/beta-proof-sprint/BETA_DESK_MODERATION_LOG_TEMPLATE_v1.md`

### Default conservative decision

The Desk should be **invitation-ready before the first paid user** but remain private and empty until a paid member is manually reviewed. Never publish or store a public invite.

### Blueprint requirements

Define:

- server purpose,
- what it is not,
- roles,
- permissions,
- channel structure,
- read/write access,
- onboarding flow,
- manual invite flow,
- moderation workflow,
- removal/revocation workflow,
- data/privacy boundaries,
- Extended priority-review handling without implying better market outcomes.

Recommended minimal channels may include:

- `#start-here` — read-only orientation and rules.
- `#setup-help` — installation/access issues.
- `#calibration-desk` — questions about State, Missing Piece, Phase, Chase, and RC Score when shown.
- `#product-feedback` — reproducible product feedback.
- `#release-notes` — founder-only posting.

Do not add:

- market chat,
- ticker rooms,
- trade ideas,
- market calls,
- PnL channels,
- signal rooms,
- “charts to watch,”
- public general-chat growth mechanics,
- member counts,
- online proof,
- testimonials,
- urgency/scarcity.

### Pinned messages

Write ready-to-paste pinned messages for every channel. Include:

- setup request format,
- calibration-question format,
- feedback format,
- screenshot privacy reminder,
- prohibited-use boundary,
- no-signals/no-market-calls statement,
- personal invite rule,
- moderation response language.

Do not create the actual Discord server. Mark that as external founder action.

---

## Phase 4 — Content system and mockup-spec completeness audit

Audit these sprint areas without recreating good existing work:

- X content calendar / Postiz-ready drafts.
- Pinned-profile post.
- “beta almost ready” post.
- “beta open” post.
- first proof screenshot recommendation.
- next-product mockup specifications.

Inspect existing files under `output/beta-proof-sprint/` and related reports.

If the X system is already complete, safe, and current, document `PRESERVED — NO EDIT`.

If missing or materially incomplete, create:

- `output/beta-proof-sprint/X_CONTENT_CALENDAR_v1.md`

If the next-product mockup specs are already complete, preserve them.

If missing, create:

- `output/beta-proof-sprint/NEXT_PRODUCT_MOCKUP_SPECS_v1.md`

Constraints:

- Do not publish or schedule anything.
- Do not create paid ads.
- Do not use real/current ticker recommendations.
- Do not imply performance.
- Do not present future concepts as current entitlements.
- Recommend that the public “beta open” post wait until one successful real manual onboarding is completed and founder-approved.

Record the result in the gap audit and final closure.

---

## Phase 5 — Two fictional end-to-end dry runs

### Create

`output/beta-proof-sprint/FAKE_USER_DRY_RUN_v1.md`

Run two complete desk-check dry runs:

1. Standard Beta fictional user.
2. Extended Beta fictional user.

Use obviously fictional data, such as:

- `standard.beta@example.invalid`
- `extended.beta@example.invalid`
- `RC_Test_Standard_001`
- `RC_Test_Extended_001`

Never send anything externally.

### For every step, label evidence as one of

- `LOCALLY VERIFIED`
- `SIMULATED`
- `DOCUMENT VERIFIED`
- `EXTERNAL MANUAL ACTION REQUIRED`
- `BLOCKED`

### Dry-run sequence

- homepage CTA path,
- `/beta?plan=...` plan selection,
- displayed label and price,
- intake fields,
- checkout URL mapping,
- payment confirmation requirement,
- admin/review path inspection,
- TradingView username verification,
- manual grant step,
- correct material manifest,
- correct Standard/Extended differences,
- setup guide,
- Beta Access Pack,
- Journal,
- Extended-only materials,
- personal Desk invite,
- first 10-chart practice,
- feedback submission path,
- status log updates,
- 24h/48h follow-up.

Read runtime code and tests to verify the local path. Do not mutate databases, send emails, call production APIs, or submit real checkout forms.

The dry-run report must identify any point where the founder would still have to improvise.

If an external step cannot be proven, mark it explicitly. Do not convert simulation into PASS evidence for public launch.

---

## Phase 6 — Opposing-agent / red-team review

Read `prompts/beta-proof-sprint/11-opposing-agent.md` for intent, but override any stale product facts with current Product Truth.

### Create

`reports/beta-proof-sprint/OPPOSING_AGENT_FINAL_REVIEW.md`

Act as a skeptical paid user, skeptical trader, support operator, compliance reviewer, and release engineer.

Attack the sprint from at least these angles:

- “I paid; what exactly happens next?”
- plan entitlement mismatch,
- missing file/material,
- stale or contradictory product vocabulary,
- score-band regression,
- volume/participation regression,
- WATCH/CLEAR becoming action-adjacent,
- Extended sounding like better outcomes,
- Free Preview access confusion,
- public Discord leakage,
- private invite mishandling,
- inability to verify a TradingView username,
- no access log,
- checkout path drift,
- missing email template,
- unclear exception handling,
- stale public/internal routes,
- dirty-tree release risk,
- tests that pass for the wrong reason,
- manual steps falsely described as automated,
- simulated dry run falsely described as real proof.

Rank findings:

- Critical
- High
- Medium
- Low

For every finding include:

- evidence path,
- exact risk,
- affected user journey step,
- recommended correction,
- whether correction is allowed in this pass.

Do not edit files during the first red-team pass.

---

## Phase 7 — Documentation remediation loop

Review the red-team findings.

You may correct only:

- artifacts created in this autonomous run,
- existing files under `output/beta-proof-sprint/**`, but only when necessary to fix a concrete product-truth, fulfillment, doctrine, or consistency defect.

Do not perform style-only rewrites of already-approved artifacts.

Do not edit runtime.

After correction:

- rerun product-vocabulary validation,
- rerun entitlement consistency checks,
- rerun forbidden-language scans,
- rerun UTF-8/NUL/final-newline checks,
- update the red-team report with resolved/unresolved status.

---

## Phase 8 — Final compliance and doctrine review

Read `prompts/beta-proof-sprint/12-compliance-agent.md` for checklist intent.

### Create

`reports/beta-proof-sprint/FINAL_COMPLIANCE_AND_DOCTRINE_REVIEW.md`

This is a product-claims/doctrine review, not legal advice.

Review:

- all customer-facing beta-proof artifacts,
- all newly created fulfillment/ops/Desk artifacts,
- homepage and direct CTA destinations,
- `/beta`,
- `/beta/free-access`,
- plan data,
- public metadata,
- setup/access pages,
- legal/disclaimer pages,
- any public or gated legacy route containing offer language.

### Required checks

- Free Preview exact scope.
- Standard complete core scope.
- Extended service/calibration-only scope.
- exact prices.
- one-time pricing language where prices appear in artifacts.
- 24–48-hour manual timing.
- no instant/automatic implication.
- no public Discord invite.
- no signal-room framing.
- no market calls.
- no trade ideas.
- no charts to follow.
- no entries/exits/targets/stops.
- no profit/performance/win-rate claims.
- no outcome advantage.
- no score bands.
- no unsupported Participation unresolved claim.
- no claim that Chase independently caps score.
- no claim that Missing Piece independently sets score.
- no current/future entitlement confusion.
- no false claim that a real external dry run passed.

Classify every scan hit as:

- public blocker,
- public warning,
- acceptable rejection language,
- internal/admin,
- gated legacy,
- test guard,
- unrelated false positive.

Return a verdict of PASS, WARN, or BLOCKED for the repository/artifact layer.

---

## Phase 9 — Production surface audit, read-only

Read `prompts/beta-proof-sprint/07-production-surface-audit.md` for checklist intent.

### Create

`reports/beta-proof-sprint/PRODUCTION_SURFACE_AUDIT_FINAL.md`

### Audit scope

Inventory all routes and classify them:

- public production,
- public noindex,
- internal/admin,
- design/prototype,
- gated legacy,
- dead/orphaned,
- uncertain.

Inspect:

- homepage,
- beta funnel,
- free preview,
- checkout mapping,
- setup guide,
- onboarding/access/feedback pages,
- admin pages,
- legal pages,
- metadata,
- sitemap,
- robots,
- old design routes,
- stale pricing/copy,
- public Discord references,
- affiliate link boundaries,
- direct CTA destinations.

Do not change route exposure in this pass. Recommend exact actions:

- keep,
- noindex,
- gate,
- remove from sitemap,
- defer to founder,
- runtime patch required.

### Required stale-copy scan

Search repository surfaces for at least:

- `7-Day Free Access`
- `7_day_free_access`
- `Pro Beta`
- `$19`
- `$39`
- `$29/mo`
- `$49/mo`
- `instant access`
- `free TradingView access`
- `pending_manual_tradingview_invite`
- `score band`
- `Participation unresolved`
- `signal room`
- `trade ideas`
- `market calls`
- `public Discord`

Do not fail mechanically on test guards, mock market prices, or explicit rejection language. Classify context.

### Checkout truth

Read `lib/payments/plans.ts` and relevant checkout routes read-only. Verify:

- Standard plan ID and label.
- Extended plan ID and label.
- exact checkout URLs.
- no stale environment override.
- Free Preview skips checkout.
- plan selection renders correctly.

Do not print secret env values.

---

## Phase 10 — Local validation and E2E

Use Windows-safe commands:

```powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

Then inspect package scripts and run:

```powershell
npm.cmd run test:e2e
```

If the npm E2E wrapper fails before tests because of the Windows Playwright shim, do not install anything. Use the already-installed local Playwright CLI, for example one of:

```powershell
node_modules\.bin\playwright.cmd test
```

or

```powershell
node node_modules\@playwright\test\cli.js test
```

Use whichever actually exists.

Run both:

- targeted beta/free-preview E2E,
- full E2E suite.

Capture:

- command,
- exit code,
- tests passed/failed,
- exact failing assertion,
- whether failure is product/runtime, stale test, environment, or external/manual.

Do not edit tests in this pass.

Do not submit a real payment or send real notifications.

If a local test writes to `test-results/`, leave the generated evidence untouched and do not stage it.

Also validate all newly created Markdown files for:

- valid UTF-8,
- no NUL bytes,
- final newline,
- no placeholder accidentally presented as real evidence,
- no malformed tables,
- internal path references that exist.

---

## Phase 11 — Final launch QA

Read `prompts/beta-proof-sprint/09-launch-qa.md` for checklist intent.

### Create

`reports/beta-proof-sprint/FINAL_LAUNCH_QA.md`

Use three separate verdicts:

1. `SPRINT_ARTIFACT_VERDICT`
2. `LOCAL_RELEASE_VERDICT`
3. `PUBLIC_LAUNCH_VERDICT`

Each must be PASS, WARN, or BLOCKED.

### Important truth rule

`PUBLIC_LAUNCH_VERDICT` cannot be PASS unless repository evidence proves all of the following, or the founder later supplies evidence:

- successful Standard checkout test,
- successful Extended checkout test,
- admin notification verified,
- user confirmation email verified,
- real TradingView manual grant dry run verified,
- correct material delivery verified,
- real personal Private Beta Desk invite verified,
- first manual onboarding completed,
- Vercel preview reviewed,
- founder explicitly approved release.

If those external/manual proofs do not exist, mark the public launch BLOCKED even when artifact and local validation are PASS.

A truthful result such as:

- artifacts PASS,
- local release WARN,
- public launch BLOCKED,

is acceptable and preferable to false confidence.

### Launch blockers include

- Free Preview implies access.
- old pricing appears publicly.
- Pro Beta appears publicly.
- public Discord invite appears.
- positive signal/action/performance claim appears.
- checkout mapping is broken.
- founder cannot execute the manual onboarding SOP.
- promised artifact has no actual file.
- Desk blueprint/pins/invite workflow is missing.
- real external proof is absent but claimed complete.

---

## Phase 12 — Final closure package

### Create

1. `output/beta-proof-sprint/RELEASE_READINESS_MATRIX.md`
2. `output/beta-proof-sprint/FOUNDER_MANUAL_ACTIONS.md`
3. `output/beta-proof-sprint/FINAL_SPRINT_CLOSURE.md`
4. `reports/release/beta-proof-commit-scope-plan.md`

### Release readiness matrix

Include every gate with:

- gate,
- owner,
- evidence path,
- status,
- blocker,
- next action.

Separate:

- repository artifact gates,
- local validation gates,
- external/manual gates,
- founder approval gates.

### Founder manual actions

Produce a short, executable sequence in the exact order the founder should perform it after returning.

It should include only actions Codex could not honestly complete, such as:

1. create/configure the real private Discord Desk from the blueprint,
2. paste pinned messages,
3. generate a personal non-public invite,
4. run a real Standard checkout test,
5. run a real Extended checkout test,
6. confirm admin and user emails,
7. perform a real TradingView grant to a controlled test username,
8. send the correct plan materials,
9. test the personal Desk invite,
10. complete one real first-user onboarding,
11. review Vercel preview,
12. approve commit scope and release.

Include estimated founder time for each action, but do not create urgency.

### Final sprint closure

The closure document must contain:

- executive summary,
- what was already complete,
- what this run completed,
- files created/updated,
- product-truth confirmation,
- fulfillment readiness,
- Desk readiness,
- dry-run results,
- red-team result,
- compliance result,
- production-surface result,
- test results,
- unresolved manual/external blockers,
- artifact verdict,
- local verdict,
- public launch verdict,
- exact next founder action.

Do not use a vague “done.” Distinguish:

- `SPRINT ARTIFACTS COMPLETE`
- `LOCAL RELEASE VALIDATED`
- `PUBLIC LAUNCH APPROVED`

### Commit-scope plan

Do not stage or commit.

Create a surgical plan listing:

- exact files belonging to Product Truth + Beta Proof closure,
- exact runtime files that may belong to a separate web/funnel commit,
- unrelated dirty files that must be excluded,
- generated test artifacts to exclude,
- recommended commit order,
- validation commands before each commit,
- warning that the founder must review every path before staging.

Do not include a wildcard `git add .` or bulk-stage command.

---

## 8. Conservative founder assumptions for this unattended run

Use these defaults unless current repository evidence says otherwise:

1. The Private Beta Desk should be built and invitation-ready now, but actual membership begins only after paid review.
2. Sample chart labels remain fictional.
3. Markdown is the canonical beta-delivery format for this sprint. PDF packaging is optional future polish, not a blocker unless the public offer explicitly promises PDF.
4. The first real paid beta users should be deliberately handpicked/manual, not driven by paid ads.
5. The public “beta open” post should wait until one successful real manual onboarding and founder approval.
6. No new Pine scope.
7. No member portal or auth sprint.
8. No public community growth mechanics.

Record these as assumptions, not permanent product policy.

---

## 9. Forbidden language and behavior

Do not use as positive product language:

- buy/sell recommendations,
- long/short recommendations,
- entries,
- exits,
- targets,
- stop-loss guidance,
- signals as an offering,
- trade ideas,
- market calls,
- charts to follow,
- PnL,
- profit,
- returns,
- performance,
- win rate,
- guarantees,
- proven outcomes,
- high-probability claims,
- edge,
- alpha,
- “win more,”
- public Discord invite,
- community/user counts,
- testimonials,
- fake scarcity,
- countdowns,
- instant access,
- monthly pricing,
- better outcomes for Extended.

Explicit rejection language is allowed and often required, for example:

- “No signals.”
- “No targets.”
- “Not financial advice.”
- “CLEAR is not action.”
- “The Desk does not provide market calls or trade ideas.”

Do not let a mechanical word scan misclassify clear rejection language. Review context.

---

## 10. Quality standard

Every deliverable must be usable by the founder without interpretation.

Prefer:

- exact paths,
- exact sequence,
- checkboxes,
- tables,
- copy-ready messages,
- explicit status values,
- evidence classification,
- concise escalation rules,
- conservative claims,
- clear external-action labels.

Avoid:

- generic advice,
- “set up Discord somehow,”
- unverified claims,
- duplicated doctrine filler,
- overlong philosophy,
- invented implementation facts,
- placeholder links that look real,
- ambiguous ownership.

---

## 11. Final self-audit before ending

Before final response:

1. Verify repo root and branch again.
2. Print final `git status --short --untracked-files=all`.
3. List only the files you created or modified in this run.
4. Confirm nothing was staged.
5. Confirm no commit/push/deploy occurred.
6. Confirm no runtime/Pine/package/env/test source file was edited.
7. Confirm all new files are valid UTF-8 with final newline.
8. Confirm all promised output paths exist.
9. Confirm Product Truth terms are current.
10. Confirm no public Discord invite exists.
11. Confirm simulations are not described as external proof.
12. Confirm public launch verdict is not PASS without external founder evidence.
13. Update final state file to `COMPLETE` even if the truthful public verdict is BLOCKED.

A run can be operationally complete while public launch remains blocked.

---

## 12. Final terminal/chat response format

End with a concise but evidence-rich summary containing:

### Completed

- phases completed,
- artifacts created,
- existing artifacts preserved or minimally corrected.

### Validation

- lint,
- typecheck,
- build,
- targeted E2E,
- full E2E,
- compliance scan,
- product-vocabulary scan.

### Verdicts

- `SPRINT_ARTIFACT_VERDICT: ...`
- `LOCAL_RELEASE_VERDICT: ...`
- `PUBLIC_LAUNCH_VERDICT: ...`

### Remaining founder actions

List only the external/manual actions that remain.

### Safety confirmation

- no staging,
- no commit,
- no push,
- no deploy,
- no Pine/runtime edits,
- no real external actions falsely claimed.

Do not dump full diffs in the final response. Reference the generated reports and exact paths.

Begin now with the repository lock and continue autonomously through all phases.

# Opposing Agent Final Review

Review date: 2026-07-14  
Mode: first-pass skeptical review; no files edited during this pass  
Scope: paid user, skeptical trader, support operator, compliance reviewer, release engineer

## Executive verdict

**BLOCKED** for public launch.

The new fulfillment, operations, Desk, content, and dry-run artifacts form a usable repository-level operating system. A founder could follow the normal manual sequence without inventing the bundle or message order.

That does not make the current runtime release-safe. The live homepage contains a product-truth contradiction; customer email code contains stale entitlement copy; duplicate-email capture can reconcile to a different stored plan than the browser describes; two admin systems create an unclear source of operational truth; and no external proof or founder approval exists.

## Critical findings

### C1 — Live homepage uses an unsupported Missing Piece

- **Evidence:** `app/designs/rangeclarity-clarity-gate-v1/page.tsx:165`, `:218`, `:315`
- **Attack:** A skeptical trader sees “Participation unresolved” in the live homepage proof and reasonably assumes participation is an implemented binding condition. Current Pine has no participation scored lens, cap, State rule, or Missing Piece with that value.
- **Risk:** Public product demonstration contradicts implementation and the Product Truth Audit.
- **Journey step:** Homepage proof → product understanding.
- **Recommended correction:** Replace the visual/aria/copy with one exact implemented non-CLEAR Missing Piece appropriate to the fictional WATCH context; verify the supporting fictional scenario does not invent a score.
- **Allowed in this pass:** **No** — runtime edits are prohibited.
- **First-pass status:** UNRESOLVED — public blocker.

### C2 — Runtime customer emails drift from current offer and fulfillment truth

- **Evidence:** `lib/notifyAdminEmail.ts:166-215` broadens Free Preview to “docs” and full-sounding sample Report Cards; `:251-255`, `:315`, `:426-464` make the paid Desk discretionary; `:401-464` sends no plan-correct material manifest
- **Attack:** “I submitted Free Preview and received broader promises than the page. I paid and the access email did not include what the plan card promised.”
- **Risk:** Real outbound customer copy can contradict Free Preview scope, omit Standard/Extended materials, and weaken an included paid Desk entitlement.
- **Journey step:** Intake confirmation; access-granted handoff.
- **Recommended correction:** Align Free Preview to preview notes + limited sample previews + product updates; make the paid Desk personal invite an entitlement after review; send exact Standard/Extended manifests. Preserve manual timing and no-action doctrine.
- **Allowed in this pass:** **No** — email logic is frozen and runtime edits are prohibited.
- **First-pass status:** UNRESOLVED — public/customer blocker.

### C3 — Duplicate email can produce the wrong plan/checkout handoff

- **Evidence:** `lib/betaStore.ts` `saveBetaSignup` returns the existing row by email; `app/api/beta-signup/route.ts` returns that existing row ID/plan; `app/beta/BetaSignupForm.tsx` chooses success copy from the newly selected client plan; `app/api/beta-checkout/route.ts` creates checkout from the existing stored plan
- **Attack:** A prior Standard lead returns, selects Extended, sees Extended-oriented UI, but checkout is built from the earlier Standard record—or the reverse.
- **Risk:** Wrong checkout link, wrong amount expectation, wrong materials, and a support/refund incident.
- **Journey step:** Plan selection → intake → hosted checkout.
- **Recommended correction:** Make duplicate handling explicitly reconcile the requested and stored plans before returning a checkout; show a mismatch state instead of silently using either.
- **Allowed in this pass:** **No** — runtime/store/API edits are prohibited.
- **First-pass status:** UNRESOLVED — checkout integrity blocker.

### C4 — External/manual launch proof and founder approval do not exist

- **Evidence:** `FAKE_USER_DRY_RUN_v1.md`; blank old B3 checklists; no real Desk evidence; no deployment/approval record
- **Attack:** “The report says the process works, but no one paid, received email, loaded the script, received the correct bundle, joined the Desk, or finished onboarding.”
- **Risk:** Simulation could be mistaken for real readiness.
- **Journey step:** Every external step from checkout through first feedback.
- **Recommended correction:** Founder completes controlled Standard and Extended tests, a real grant, email checks, plan-correct delivery, personal Desk invite, first onboarding, Vercel preview review, and explicit release approval.
- **Allowed in this pass:** **No** — external actions and approval are prohibited/unavailable.
- **First-pass status:** UNRESOLVED — public launch must remain BLOCKED.

## High findings

### H1 — Two admin systems create a split source of truth

- **Evidence:** `app/beta/admin/page.tsx` mounts both `GrantConsole` (Supabase) and `AdminConsole` (file-backed `betaStore`); `app/api/admin/beta/route.ts`; `app/api/admin/beta/grant/route.ts`
- **Risk:** Founder can mark paid/granted in one store while email/status lives in another. The Supabase grant route assumes TradingView was already granted and then sends email; the other route models grant in a different store.
- **Journey step:** Payment confirmation → grant → confirmation.
- **Recommended correction:** Name one canonical first-user record and deprecate/gate the other flow, with explicit migration/reconciliation.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED.

### H2 — Free Preview requires a TradingView username despite paid-only labeling

- **Evidence:** `app/beta/BetaSignupForm.tsx` labels username “for paid manual access” but marks it required; `lib/betaStore.ts` rejects every signup without a username
- **Risk:** Unnecessary PII collection and confusing free-path friction.
- **Journey step:** Free Preview lead capture.
- **Recommended correction:** Make username optional for Free Preview in UI and server validation while preserving the paid requirement.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED.

### H3 — Old operational artifacts coexist with the new canonical set

- **Evidence:** `MANUAL_OPERATIONS_SOP_v1.md` permits `NOT_APPROPRIATE` for a normal paid Desk path; `DISCORD_BETA_DESK_BLUEPRINT_v1.md` uses the older 16-channel design; `POSTIZ_READY_X_DRAFTS.md` contains stale product framing; `B3_FULFILLMENT_READINESS_REPORT.md` says artifacts now created are missing
- **Risk:** Founder may open the older file and follow a contradictory branch.
- **Journey step:** Fulfillment, Desk setup, content publication, readiness review.
- **Recommended correction:** Add a concise supersession notice naming the new canonical file; do not rewrite historical content.
- **Allowed in this pass:** **Yes** — existing output artifacts may be minimally corrected for concrete consistency defects.
- **Status:** PENDING Phase 7.

### H4 — Manual provider returns stale reachable API copy

- **Evidence:** `lib/payments/providers/manual.ts` Free Preview result says “docs”; paid result omits review and uses a timing variant
- **Risk:** Current browser ignores the returned message, but another client or API inspection can expose stale offer copy.
- **Journey step:** Checkout-result response.
- **Recommended correction:** Align the provider response to exact Free Preview scope and manual review timing.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED.

### H5 — Tests can pass while material paths remain unsafe

- **Evidence:** `tests/e2e/beta.e2e.ts` checks visible pricing/copy/overflow only; no query-plan, duplicate, provider-link, email, admin reconciliation, material manifest, or Desk workflow assertions
- **Risk:** A green targeted beta suite can miss the wrong-plan bug, customer-email drift, and public homepage participation claim.
- **Journey step:** Release validation.
- **Recommended correction:** In a separately authorized test/runtime pass, add read-only/static and controlled E2E coverage for the named paths.
- **Allowed in this pass:** No test edits.
- **Status:** UNRESOLVED.

### H6 — The real Desk is still a blueprint

- **Evidence:** `PRIVATE_BETA_DESK_BLUEPRINT_v1.md`; no external screenshots/exports/test-account evidence
- **Risk:** Personal invitation, role, INTERNAL denial, invitation denial, pins, expiry, and removal are unproven.
- **Journey step:** Paid onboarding after materials.
- **Recommended correction:** Founder configures and tests the service with controlled accounts.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED.

### H7 — Current runtime admin does not track the full operational loop

- **Evidence:** Admin code tracks signup/payment/access but not exact material versions, Desk invite, first session, 24-hour check-in, 48-hour feedback, or Extended priority status
- **Risk:** Without the separate manual log, the founder can lose state and send the wrong bundle.
- **Journey step:** Grant → materials → Desk → feedback.
- **Recommended correction:** Use the new manual log immediately; later decide whether runtime consolidation is warranted.
- **Allowed in this pass:** Documentation mitigation is complete; runtime integration is not allowed.
- **Status:** MITIGATED IN ARTIFACTS / UNRESOLVED IN RUNTIME.

## Medium findings

### M1 — Public price cards do not say “one-time” next to the amounts

- **Evidence:** `app/beta/page.tsx` renders `$29.90` / `$49.90` with cadence “beta”
- **Risk:** The page avoids monthly suffixes, but a buyer can still wonder whether the amount recurs.
- **Journey step:** Plan comparison.
- **Recommended correction:** Add “one-time” beside paid amounts.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED warning.

### M2 — Feedback surface is generic and less structured than the new calibration format

- **Evidence:** `app/beta/feedback/page.tsx`; `FeedbackForm.tsx` uses a star rating and free text; sidebar welcomes ticker examples by email
- **Risk:** Feedback may lack State/Missing Piece/Phase/Chase and may drift toward market examples or private screenshots.
- **Journey step:** First feedback.
- **Recommended correction:** In a future runtime pass, add the safe calibration fields/privacy reminder or route users to the Desk template.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED warning; message templates mitigate.

### M3 — Old planning documents still encode score bands and participation scoring intent

- **Evidence:** `reports/beta-proof-sprint/SPRINT_SPEC.md`; `DELIVERABLES.md`
- **Risk:** A future agent could treat planning intent as product truth.
- **Journey step:** Future maintenance.
- **Recommended correction:** Keep the precedence and stale-conflict record prominent; update planning only in a separately scoped cleanup if desired.
- **Allowed in this pass:** Possible under path scope, but not necessary to repair customer artifacts; preserve historical intent.
- **Status:** DOCUMENTED.

### M4 — Contract and current Pine presentation/design remain partially divergent

- **Evidence:** `RC1_BETA_PRODUCT_CONTRACT.md` minimal product; current Pine has additional display layers; Pine uses green/red while repository web doctrine is amber/grayscale
- **Risk:** Founder/team discussions can conflate contract intent, current implementation, and current web identity.
- **Journey step:** Product governance.
- **Recommended correction:** Founder chooses whether to amend contract or schedule a separate Pine-alignment pass. Do not change Pine here.
- **Allowed in this pass:** No.
- **Status:** FOUNDER DECISION.

### M5 — Query-selected plan states lack direct browser assertions

- **Evidence:** no `beta_29` / `pro_beta_49` query references in `tests/e2e`
- **Risk:** Page-level pricing tests may pass while the selected summary/control regresses.
- **Journey step:** CTA → chosen plan.
- **Recommended correction:** Add targeted tests in a separately authorized test pass.
- **Allowed in this pass:** No.
- **Status:** UNRESOLVED warning.

## Low findings

### L1 — Technical “Pro” display mode can be confused with the retired paid-tier name

- **Evidence:** Pine display mode uses Essential / Pro / Debug; paid plan ID remains `pro_beta_49`
- **Risk:** Internal conversation may accidentally revive “Pro Beta.”
- **Journey step:** Support/internal operations.
- **Recommended correction:** Always say “Pro display mode” and “Extended Beta plan.”
- **Allowed in this pass:** Yes as documentation convention; current new artifacts follow it.
- **Status:** MITIGATED.

### L2 — Dirty worktree and generated test evidence increase release-scope risk

- **Evidence:** `FINAL_CLOSURE_BASELINE.md`; pre-existing `test-results/**`; many unrelated modifications/untracked files
- **Risk:** Bulk staging could mix runtime, Pine-adjacent reports, prompts, images, debug logs, and generated traces.
- **Journey step:** Commit/release.
- **Recommended correction:** Use the final surgical commit-scope plan; founder reviews every path.
- **Allowed in this pass:** Yes, documentation only.
- **Status:** PENDING final commit-scope plan.

## Attack questions answered

### “I paid; what exactly happens next?”

The new manifest, handoff packet, SOP, status log, and templates answer this at the repository level. Runtime still has two admin paths and a stale automated access email, so the founder must not treat the current admin button as the complete plan-correct handoff.

### “Can Extended sound like better outcomes?”

The new artifacts consistently say service/calibration depth, same logic/access, no outcome advantage. Runtime page copy is also safe on this point. No blocking Extended outcome claim was found.

### “Can Free Preview be mistaken for access?”

Visible page copy is explicit, but runtime emails broaden the content scope and the form unnecessarily requires a TradingView username. The access exclusion remains clear; exact scope/data-minimization still needs runtime correction.

### “Could a public Desk invitation leak?”

No repository artifact contains an invitation URL. Real-service configuration is unproven, so the external gate remains blocked.

### “Are simulated dry runs being called real?”

No. `FAKE_USER_DRY_RUN_v1.md` uses explicit evidence labels and leaves all external proof blocked.

## Phase 7 remediation plan

Allowed documentation remediation:

1. Add supersession notices to the old SOP, old Desk blueprint, old X draft, and old B3 readiness inventory.
2. Re-scan all new/customer-facing output for unsupported vocabulary, offer drift, invitation URLs, encoding, and final newlines.
3. Update this report with resolved/unresolved status.

Not allowed:

- homepage, email, store, API, admin, tests, Pine, packages, environment, or deployment changes.

## First-pass verdict

- Artifact design: **WARN** pending supersession cleanup.
- Runtime release: **BLOCKED**.
- Public launch: **BLOCKED**.

No file was edited during this first red-team pass.

## Phase 7 remediation update

Remediation date: 2026-07-14

### Documentation corrections applied

- **H3 resolved:** added concise supersession notices to:
  - `output/beta-proof-sprint/MANUAL_OPERATIONS_SOP_v1.md`
  - `output/beta-proof-sprint/DISCORD_BETA_DESK_BLUEPRINT_v1.md`
  - `output/beta-proof-sprint/POSTIZ_READY_X_DRAFTS.md`
  - `output/beta-proof-sprint/B3_FULFILLMENT_READINESS_REPORT.md`
- Historical bodies were preserved. Each notice names the current canonical replacement.
- No Product Truth customer artifact was rewritten.

### Revalidation

- Canonical product-vocabulary scan: **PASS** — 19 files; zero hits for unsupported `Participation unresolved`, stale `Missing Piece is the blocker`, action-adjacent Chase phrasing, retired tier/pricing strings, or the retired trial label.
- Entitlement consistency scan: **PASS** — matches were exclusions, placeholder handling, or this review’s documented runtime finding; no canonical paid-Desk hedge or unsupported Extended advantage.
- Forbidden-language scan: **PASS after context review** — 21 heuristic hits were explicit rejection/redirection language, checkout URL path text, or ordinary words such as “short-expiry” and “return.”
- UTF-8/NUL/final-newline check: **PASS** — 26 documentation files; valid UTF-8, zero NUL bytes, final newline present.
- Invitation URL scan: **PASS** — no Discord invite URL in the canonical Desk package.

### Unresolved findings

- **C1:** live homepage unsupported Participation label — runtime patch required.
- **C2:** stale customer email scope/Desk/material copy — runtime email patch required.
- **C3:** duplicate-email plan/checkout mismatch — runtime/store/API patch required.
- **C4:** real external proof and founder approval absent.
- **H1/H2/H4/H5/H6/H7:** remain as documented; not correctable inside this pass.
- **M1/M2/M4/M5:** remain warnings/founder decisions.

### Post-remediation verdict

- Canonical closure artifacts: **PASS**
- Runtime release: **BLOCKED**
- Public launch: **BLOCKED**

The documentation remediation closes ambiguity among repository artifacts. It does not convert any simulated or document-verified step into external proof.

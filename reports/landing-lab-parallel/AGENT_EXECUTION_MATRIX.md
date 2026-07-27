# RangeClarity Agent Execution Matrix

## Global operating rules

- Every agent runs the repo lock before repo work and stops on the wrong root or branch.
- Existing dirty work belongs to the founder unless ownership is explicitly assigned.
- No agent may touch Pine, payments, APIs, stores, email logic, package files, env files, or checkout URLs unless a future founder prompt explicitly overrides that scope.
- No agent may use `git add -A`, reset, clean, unstage, amend, or hide unrelated changes.
- Only the Release Captain may stage, commit, or push, and only after all gates and explicit founder authorization.
- Production promotion/merge remains a separate founder decision.

## Workstream matrix

| Agent | Role and when it runs | Inputs | Required outputs | Allowed files | Forbidden files/actions | Success criteria | Failure conditions | Mode | Commit permission |
|---|---|---|---|---|---|---|---|---|---|
| Mockup Builder | Day 1; builds three comparable, non-runtime responsive concepts | Master spec, page strategy, mockup plan, fixed offer truth | Static mockups, 1440/430/390 captures, builder report | `output/landing-lab-parallel/mockups/**`, `output/landing-lab-parallel/mockup-screenshots/**`, designated builder report | All `app/**`, Pine, payments, APIs, packages, env, production config; no homepage replacement | Three variants use identical truth; all viewports readable; zero-CLEAR state exists | Runtime edit, missing variant, offer drift, unlabeled illustrative scan, future/current confusion | Sequential after Day 0; may parallel beta-proof material work | None |
| AntiGravity Visual Reviewer | Day 2 after all captures exist; review only | Three mockups/captures, decision checklist, doctrine guardrails | Scored review, winner/hold recommendation, exact polish list | One designated report under `reports/landing-lab-parallel/` | No mockup or runtime edits; no new features, performance proof, testimonials, urgency, public community | Scores all variants consistently; identifies comprehension, conversion, mobile, and doctrine risks | Picks on taste alone, ignores mobile, recommends scope expansion, or omits no-winner option | Sequential after Mockup Builder | None |
| Founder Decision Synthesizer | Day 3 after AntiGravity and founder feedback | Review report, founder checklist, source mockups, page strategy | Winner synthesis, frozen copy/visual hierarchy, implementation allowlist | Planning files under the three landing-lab directories | No runtime edits; no invented compromise; no implementation before explicit founder selection | One direction frozen; dissent and rejected changes recorded; open decisions visible | Blends all variants into a cluttered page, changes offer truth, or claims selection without founder input | Sequential | None |
| Homepage Implementation Agent | Day 4 only after winner freeze | Winner synthesis, approved annotated mockup, exact copy, file allowlist | Uncommitted homepage candidate, captures, changed-file handoff | Default: only `app/designs/rangeclarity-clarity-gate-v1/page.tsx` and `clarityGate.module.css`; any expansion requires founder approval | `app/page.tsx` metadata/re-export pattern, all beta/payment/API/store/email/Pine/package/env files, checkout URLs; no staging/commit/push | Matches approved hierarchy and mobile behavior; preserves architecture and CTA destinations; small file set | Unowned dirty overlap, out-of-allowlist need, metadata/indexing change, doctrine/offer drift, unrelated cleanup | Sequential after selection | None |
| Compliance Final Reviewer | Day 5 after implementation; read-only review | Candidate files, rendered captures, fixed offer matrix, doctrine list | Blocker/warning table, exact safe rewrites, PASS/WARN/BLOCKED report | One designated compliance report | No app/runtime edits; no legal conclusions; no new offer design | Reviews visible copy, imagery, alt text, mobile states, offer, Desk, roadmap, metadata; no blocker on PASS | Misses action implication, offer drift, Free Preview confusion, public invite, or future overpromise | May run in parallel with Mobile QA if both remain read-only | None |
| Mobile QA Agent | Day 5 after implementation; read-only at 390/430 | Candidate, approved mobile mockup, CTA destinations | Viewport evidence, issue list by severity, PASS/WARN/BLOCKED report | One designated mobile QA report and screenshots under output | No app edits, no dependency install, no staging/commit/push | Three-second message, proof visual, CTAs, pricing, FAQ, roadmap labels work at both widths | Horizontal overflow, hidden CTA, illegible visual, misleading sticky CTA, desktop-only reasoning | May run in parallel with Compliance Reviewer | None |
| Release Captain | Final stage after all written approvals | Approved file allowlist, validation reports, preview URL/evidence, founder authorization, commit message | Repo lock, validations, exact staged diff, commit, push, release report | Only the exact founder-approved changed-file list; release report | No `git add -A`; no unrelated dirty file; no reset/clean/amend; no Pine/payment/API/package/env unless explicitly approved; no production merge/promotion | All gates pass; staged diff exactly matches approval; commit/push succeeds; hashes reported | Any validation failure, unreviewed diff, dirty overlap, missing approval, push mismatch | Strictly sequential and last | **Yes—only with explicit founder authorization** |
| X Content Publisher | Days 6–7 after page and fulfillment readiness | Approved copy, approved visual, current launch status, X calendar | Published/scheduled post record or held-post recommendation | Approved content artifacts and authorized X surface only | No beta-open post before end-to-end readiness; no live chart calls, outcomes, public Desk link, fake urgency/social proof | Post and image are jointly compliant; link resolves; claim matches current availability | Publishes unapproved draft, premature “open,” action-adjacent visual, or inaccessible link | Parallel with outreach only after readiness | None in repo |
| Beta Proof Materials Agent | Parallel Days 1–5; complete proof before release | Beta-proof spec/prompts, fixed tier matrix, doctrine guardrails | Real Beta Access Pack, Journal, Extended materials, Desk blueprint/pins, SOP, readiness manifest | Only explicitly assigned beta-proof planning/output files; any operational external setup needs founder authorization | No runtime/Pine/payment/API/package edits; no public Desk invite; no invented tier service | Every sold artifact exists for its tier; Standard/Extended dry runs succeed; materials are safe | Placeholder sold as real, tier drift, market commentary, undefined priority/setup process | Parallel with mockups and implementation, converges before release | None |
| Production Surface Audit Agent | Day 5 after candidate and before release; read-only | Route tree, sitemap/robots, public copy, internal-gating rules | Route classification, stale-copy classification, blocker list, PASS/WARN/BLOCKED | One designated audit report | No fixes, route edits, staging, commit, push, dependency install | Accounts for every public/gated/admin surface; separates public blockers from gated legacy | Unclassified route/hit, assumes gated means safe without evidence, or edits during audit | Parallel with validation preparation; must finish before Release Captain | None |

## Sequential control points

1. Mockup Builder finishes all three variants.
2. AntiGravity reviews the complete set.
3. Founder selects or rejects.
4. Founder Decision Synthesizer freezes one direction.
5. Homepage Implementation Agent changes runtime files.
6. Compliance and Mobile QA review the same candidate.
7. Fixes, if any, return to the implementation agent and both affected reviews re-run.
8. Local validation, preview, founder approval, and surface audit complete.
9. Release Captain receives explicit authorization and an exact file list.

No downstream agent may infer that an upstream `PASS` authorizes release beyond its own gate.

## Parallel work allowed

- Beta Proof Materials Agent may work while mockups are built and reviewed.
- Compliance and Mobile QA may run concurrently on an unchanged candidate.
- Production audit preparation may run while local validation runs, but its final verdict must use the final candidate.
- X drafting may occur earlier; publishing may not.

## Required handoff format for every agent

1. Repo lock result.
2. Inputs used.
3. Files created/changed/read.
4. Decisions made.
5. Open decisions.
6. Blockers and warnings.
7. Explicit statement of files not touched.
8. Verdict: PASS / WARN / BLOCKED.


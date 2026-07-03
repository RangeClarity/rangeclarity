# RangeClarity — Custom Skills Recommendation v1

Date: 2026-07-02 · Sprint: Custom Skills Discovery v1 · Status: RECOMMENDATION ONLY
(no skills implemented; drafts below await founder approval, then use
`prompts/templates/create-approved-skill.md` to build one at a time).

---

## 1. Inventory of the existing agent system

**Exists:**
- `AGENTS.md` — project constitution (doctrine, business truth, repo lock, hard
  rules, Clarity Gate design state, validation expectations). Current and strong.
- `CLAUDE.md` — thin loader: `@AGENTS.md` + Claude workflow rules + skill index.
- `docs/agent/README.md` — layer overview, skill table, nightly-chain safety rules.
- `.claude/skills/` — six skills: `route-census-qa` (read-only audit),
  `cosmetic-polish` (scoped visual fixes), `playwright-tooling` (approval-gated
  e2e), `commit-scope` (planning only), `offer-integration` (approval-gated offer
  rollout), `rangeclarity-neural-map-maintainer` (pre-existing, docs/architecture
  map upkeep).
- Playwright e2e gate: `tests/playwright.config.ts` + `tests/e2e/*.e2e.ts` with a
  negation-aware truth scanner (`tests/e2e/utils.ts`).

**Missing (referenced by the operating model but not on disk):**
- `docs/agent/context-map.md` and `docs/agent/prompt-header.md`
- `.agents/skills/` (Codex-side mirror of the skill set)
- `prompts/templates/` (this sprint creates the first file there)
- `reports/swarm/`, `reports/war-room/`
- Any night-runner script/config/doc.

**Overlaps / generic risk:** `route-census-qa` and `cosmetic-polish` share the
banned-strings grep (fine — audit vs fix). Nothing currently automates the
*chained* pre-release judgment, visual evidence capture, offer-content
production, or nightly orchestration — those are the gaps below.

**Where agents still repeat work manually:** repo lock + validation boilerplate
(now solved by AGENTS.md), release-readiness chaining (manual every time),
screenshot packs for AntiGravity review (manual), internal-route gate checks
(manual — STATUS 2026-07-02: the "ungated /command-center" finding was TRUE
against committed code (HEAD has no gate); the gate + noindex/noarchive +
force-dynamic were added to the working tree the same day and verified
complete. Commit it. The episode proves the audit must be automated),
Codex prompts restating doctrine (no `.agents/skills` mirror yet).

**Should NOT become skills:** one-off fixes (e.g. gating a single route is a
15-line scoped edit — do it in a normal pass, then `release-captain` audits it
forever; `/command-center` itself turned out to already be gated); Pine patches (explicitly frozen; deliberate one-off founder prompts
are safer than a reusable "edit Pine" pathway); beta acquisition/social content
(founder voice + doctrine nuance; keep as prompt templates, never unattended);
a standalone stale-copy scanner (already embedded in census + e2e utils —
would be duplication).

---

## 2. Repeated high-value workflow map

| Workflow | Frequency | Risk cut | Encodable | Approval | Mode | Overnight |
| --- | --- | --- | --- | --- | --- | --- |
| Release readiness (chained gates) | every release candidate | very high | high | no | read-only | safe |
| Route census / funnel QA | weekly+ | high | done (`route-census-qa`) | no | read-only | safe |
| Visual evidence pack + token drift | after every visual pass | high | high | no | read-only | safe |
| Internal route gating audit | every release | very high | high (as check) | no | read-only | safe |
| Weekly Clarity Brief production | weekly ×4 (if offer approved) | high (doctrine) | medium | YES (offer pending) | edit (new files only) | never |
| Offer integration | rare | high | done (`offer-integration`) | yes | edit | never |
| Playwright suite upkeep | monthly | medium | done (`playwright-tooling`) | for packages | edit | run-only safe |
| Commit planning | every merge window | high | done (`commit-scope`) | no | plan-only | safe |
| Nightly chain orchestration | nightly (once built) | medium | medium | design once | plan/run read-only | by design |
| Visual polish | ad hoc | medium | done (`cosmetic-polish`) | no | edit | never |
| Pine/TradingView manual QA | rare, founder-led | medium | low (human on chart) | YES | read-only checklist | never |
| Beta acquisition content | recurring later | doctrine-risky | low | YES | draft-only | never |

---

## 3. Ranked recommendations (build in this order)

### 3.1 `release-captain` — BUILD FIRST

1. **Name:** `release-captain` (`.claude/skills/release-captain/SKILL.md`, mirrored to `.agents/skills/release-captain/SKILL.md`).
2. **Why:** every release currently requires a human to remember ~8 separate
   gates. The `/command-center` scare (a false "ungated" reading that cost a
   full verification cycle) is exactly the class of uncertainty this removes:
   the gate audit runs the same way every time, against authoritative reads.
   One trigger phrase produces a defensible GO/NO-GO.
3. **Triggers:** "run release captain", "are we ready to ship", "release
   readiness check", "pre-release gate".
4. **Default mode:** read-only. It never fixes; it verdicts and delegates.
5. **Required context:** `AGENTS.md`; `docs/agent/context-map.md` (when it
   exists); latest `reports/` QA verdicts if present; `robots.ts`/`sitemap.ts`;
   the `/designs` + `/ops` gate implementations as reference patterns.
6. **Allowed files:** none (report output under `reports/release/` only).
   **Forbidden:** all edits to app/lib/tests/package/Pine/env.
7. **Workflow:** repo lock → CR-safe change inventory → **internal-route gate
   audit** (every route under `app/` classified public/gated/noindex; FAIL if
   an internal console — command-center, ops, admin UIs, designs — is reachable
   ungated) → banned-strings grep + classification → doctrine spot-check of
   changed public copy → `npm run lint` + `typecheck` → local `npm run build`
   → Playwright suite (`npm run test:e2e`) → commit-readiness handoff
   (recommend running `commit-scope`) → single verdict.
8. **Validation commands:** the above; all read-only.
9. **Report:** gate-by-gate table (gate → result → evidence) + blocking list +
   **PASS / WARN / BLOCKED**.
10. **Overnight:** safe (read-only) — ideal as the nightly chain's spine.
11. **Not covered today:** `route-census-qa` audits routes but does not chain
    build/e2e/gating/commit-readiness into one release verdict; this is the
    orchestrator the night runner needs.

### 3.2 `visual-regression-pack`

1. **Name:** `visual-regression-pack`.
2. **Why:** AntiGravity/founder reviews need consistent screenshot evidence,
   and design drift (teal remnants, glow >8px, illustrated fox, off-system
   colors) keeps re-entering via new code. Token drift is checkable by grep;
   evidence packs are automatable via the existing Playwright setup.
3. **Triggers:** "capture the visual pack", "screenshot review pack",
   "check design drift", "token drift scan".
4. **Default mode:** read-only (writes only new artifacts under
   `reports/visual/<date>/`).
5. **Required context:** `AGENTS.md` (design-state section = canonical tokens);
   `clarityGate.module.css` + `beta.module.css` as token sources.
6. **Allowed:** `reports/visual/**` artifacts only. **Forbidden:** all source
   edits; never adds `toHaveScreenshot` assertions.
7. **Workflow:** repo lock → token extraction (canonical: base #0B0D10 family,
   amber #E8A13D, bronze WATCH, gray SKIP) → drift grep across `app/**` for
   non-system color literals/glow radii/legacy fox png in live chrome, each hit
   classified (live vs gated legacy) → run the Playwright screenshot spec
   (desktop+mobile, `/`, `/beta`, `/beta/free-access`, `/tradingview-setup`) →
   assemble `reports/visual/<date>/index.md` linking shots + drift table.
8. **Validation:** `npm run test:e2e -- screenshots` (or the screenshot spec
   filter); greps.
9. **Report:** drift table + artifact index + **PASS / WARN / BLOCKED**.
10. **Overnight:** safe.
11. **Not covered today:** census checks copy/links; `cosmetic-polish` fixes.
    Nothing *captures evidence* or diffs the token system — this feeds both.

### 3.3 `clarity-brief-producer` — requires founder approval of the Extended add-on

1. **Name:** `clarity-brief-producer`.
2. **Why:** if the pending Extended Beta add-on ships (4 weekly RC Clarity
   Briefs, Report Card Vault, Founder Calibration Notes), brief production
   becomes a weekly doctrine-critical deliverable. A skill guarantees the
   format never drifts into advice.
3. **Triggers:** "prepare Weekly Clarity Brief", "draft this week's brief",
   "produce brief #N".
4. **Default mode:** edit allowed for NEW files under `reports/briefs/` only;
   requires founder-approved offer AND founder-supplied chart notes per issue.
5. **Required context:** `AGENTS.md`; the approved offer text; founder's raw
   notes for the week (symbols, states, reasons); prior briefs for continuity.
6. **Allowed:** `reports/briefs/<year>-w<week>-clarity-brief.md` (+ email-ready
   variant). **Forbidden:** app/lib/tests/Pine/package; publishing anywhere.
7. **Workflow:** verify approval precondition → ingest founder notes (never
   invent a read; if a field is missing, ask — a brief with fabricated reads is
   BLOCKED) → render fixed template: scan summary (n SKIP · n WATCH · n CLEAR),
   per-chart Report Card lines (State/Missing Piece/Phase/Chase), calibration
   note verbatim from founder, standing disclaimer block → doctrine self-scan
   (banned-strings + trade-action grep with negation awareness) → output files.
8. **Validation:** the self-scan; word-level check that every read traces to a
   founder note line.
9. **Report:** brief file paths + self-scan results + **PASS / WARN / BLOCKED**.
10. **Overnight:** never (content + founder inputs required).
11. **Not covered today:** `offer-integration` changes offer *copy on the
    site*; nothing produces the recurring *fulfillment content*.

### 3.4 `night-runner-conductor`

1. **Name:** `night-runner-conductor`.
2. **Why:** the operating model calls for a night runner with PASS/WARN/BLOCKED
   gates, but no chain definition exists. This skill designs/validates the
   chain and produces the morning digest — keeping automation inside the
   "nights observe, mornings change" rule.
3. **Triggers:** "plan tonight's run", "build the nightly chain", "morning
   digest from last night".
4. **Default mode:** plan/read-only execution. It may only chain read-only
   skills (`release-captain`, `visual-regression-pack`, `route-census-qa`,
   e2e runs); any chain step that edits files is refused by construction.
5. **Required context:** `AGENTS.md`; `docs/agent/README.md` nightly rules;
   the skill inventory; last night's artifacts.
6. **Allowed:** `reports/night/<date>/**` artifacts + a chain manifest under
   `docs/agent/night-chain.md` (first creation needs founder sign-off).
   **Forbidden:** source edits, package/Pine/env, git operations, and
   scheduling any editing skill.
7. **Workflow:** compose chain (ordered read-only steps, stop-on-BLOCKED) →
   dry-run validation (each step's preconditions exist) → execute or emit the
   runnable checklist → collect artifacts → morning digest: one screen, gates
   table, deltas since last run, top 3 recommended (human) actions.
8. **Validation:** chain steps' own validations; nothing else.
9. **Report:** digest + chain health + **PASS / WARN / BLOCKED** per gate.
10. **Overnight:** by design — but only because every step is read-only.
11. **Not covered today:** README states the nightly *policy*; nothing builds,
    validates, or digests an actual chain.

---

## 4. Draft SKILL.md content

### 4.1 `release-captain/SKILL.md`

```markdown
---
name: release-captain
description: Chained pre-release readiness gate for RangeClarity — internal-route gating audit, banned-copy scan, doctrine spot-check, lint/typecheck/build, Playwright suite, commit-readiness — one GO/NO-GO verdict. Use for "run release captain", "are we ready to ship", "release readiness". Read-only; never edits.
---

# Release Captain (read-only orchestrator)

Never edits files. Output = a release report under reports/release/.

## Gates, in order (stop early only on hard failure)

1. Repo lock per AGENTS.md; CR-safe change inventory
   (`git -c core.autocrlf=true diff --stat`).
2. INTERNAL ROUTE GATING: classify every `app/**/page.tsx` route as
   public / env-gated / noindex. FAIL if any internal surface
   (command-center, ops, admin consoles, designs gallery) is reachable
   without the `RC_INTERNAL_PAGES_ENABLED` gate or equivalent. Check
   robots.ts + sitemap.ts still expose only `/`.
3. Banned-strings grep from AGENTS.md; classify every hit; any
   public-risk hit = BLOCKED.
4. Doctrine spot-check of public copy changed since last release
   (attention framing only; rejection language allowed).
5. `npm run lint` and `npm run typecheck` — must be clean.
6. `npm run build` — must pass locally.
7. `npm run test:e2e` — truth specs must be green (a red truth spec
   means the SITE is wrong; never suggest editing the test).
8. Commit readiness: recommend `commit-scope` and flag risky files
   (homepage mount, lockfile, production-critical routes).

## Report

reports/release/<date>-release-captain.md: gate table (gate → result →
evidence), blocking list, deltas since previous report, verdict
**PASS / WARN / BLOCKED** + smallest fix list. Safe overnight.
```

### 4.2 `visual-regression-pack/SKILL.md`

```markdown
---
name: visual-regression-pack
description: Capture the RangeClarity visual evidence pack (desktop+mobile screenshots of the live funnel) and scan for design-system drift (off-system colors, glow >8px, legacy fox art, teal remnants). Use for "visual pack", "screenshot review pack", "design drift scan". Read-only; writes only report artifacts.
---

# Visual Regression Pack (read-only)

Canonical tokens (from AGENTS.md design state): base #0B0D10 family,
amber #E8A13D (conversion/CLEAR/seal eyes), bronze WATCH, desaturated
SKIP gray; glow ≤ 8px; geometric FoxSeal only in live chrome.

## Steps

1. Repo lock.
2. Drift grep over `app/**` (exclude gated legacy /designs routes, but
   list them separately): non-system accent literals, box-shadow blur
   above 8px, illustrated fox png in live chrome, retired-teal values.
   Classify each hit: live-risk vs gated-legacy vs comment/token-name.
3. Screenshots via the existing Playwright screenshot spec (desktop +
   mobile projects): `/`, `/beta`, `/beta/free-access`,
   `/tradingview-setup`. Never add pixel-snapshot assertions.
4. Assemble `reports/visual/<date>/index.md`: artifact links + drift
   table + notes for AntiGravity review.

## Output

Artifact folder + index + verdict **PASS / WARN / BLOCKED**
(BLOCKED only for live-risk drift). Safe overnight.
```

### 4.3 `clarity-brief-producer/SKILL.md`

```markdown
---
name: clarity-brief-producer
description: Produce the weekly RC Clarity Brief for Extended Beta (once the founder approves that add-on) from founder-supplied chart notes — fixed doctrine-safe format, never invents reads. Use for "prepare Weekly Clarity Brief". Writes new files under reports/briefs/ only. Founder approval + founder notes are hard preconditions.
---

# Clarity Brief Producer (approval-gated)

HARD PRECONDITIONS: (1) the Extended Beta content add-on is
founder-approved; (2) this issue's chart notes come from the founder.
Missing either → stop with BLOCKED. Never fabricate a read, symbol,
state, or reason. Attention framing only: SKIP / WATCH / CLEAR.

## Fixed template

1. Header: issue number, date, beta cohort line.
2. Scan summary: "n charts · n SKIP · n WATCH · n CLEAR" (CLEAR may be 0).
3. Per chart: symbol/timeframe + Report Card lines
   (State / Missing Piece / Phase / Chase) + one founder reason.
4. Founder Calibration Note: founder's words, lightly edited only.
5. Standing block: what the brief is NOT (no signals, no targets, no
   predictions, not financial advice; RC Score is permission, not
   prediction) + manual-access truth if access is mentioned.

## Steps

Verify preconditions → ingest notes (ask on any gap) → render template
→ doctrine self-scan (banned-strings + trade-action grep, negation-
aware) → write `reports/briefs/<year>-w<week>-clarity-brief.md` (+
email-ready variant) → report file paths + scan results + verdict.
Never publishes, never edits site code. Never runs overnight.
```

### 4.4 `night-runner-conductor/SKILL.md`

```markdown
---
name: night-runner-conductor
description: Design, validate, and digest the RangeClarity nightly chain — ordered read-only gates (release-captain, visual-regression-pack, route-census-qa, e2e) with stop-on-BLOCKED and a one-screen morning digest. Use for "plan tonight's run", "morning digest". May only chain read-only steps; refuses editing steps.
---

# Night Runner Conductor (read-only chains only)

Rule: nights observe, mornings change. Any chain step that would edit
source, touch package/Pine/env, or run git is refused by construction.

## Steps

1. Repo lock. Load docs/agent/README.md nightly policy + skill inventory.
2. Compose/refresh the chain manifest (docs/agent/night-chain.md —
   first creation requires founder sign-off): ordered steps, each with
   preconditions, artifacts, and gate semantics; stop-on-BLOCKED.
   Default chain: release-captain → visual-regression-pack →
   route-census-qa deltas → e2e full run.
3. Dry-run validation: each step's preconditions exist (server
   available for e2e, browsers installed, skill files present).
4. Execute (or emit the runnable checklist for the runner), collecting
   artifacts under reports/night/<date>/.
5. Morning digest (one screen): gates table with PASS/WARN/BLOCKED,
   deltas vs previous night, top 3 recommended human actions.
```

---

## 5. Existing skills — keep / merge / upgrade

- **Keep as-is:** `cosmetic-polish`, `commit-scope`, `offer-integration`,
  `playwright-tooling`, `rangeclarity-neural-map-maintainer`.
- **Upgrade:** `route-census-qa` — add one line delegating visual evidence to
  `visual-regression-pack` artifacts instead of ad-hoc description, and add the
  internal-route gating table (or accept that `release-captain` owns gating and
  census stays copy/link-focused — preferred).
- **Do not build:** standalone stale-copy scanner (duplicates census + e2e
  utils); internal-route-gater as a skill (one-off fix + `release-captain`
  audits it); Pine patch skill (frozen area; deliberate one-off prompts only);
  beta-acquisition-content skill (founder voice; use prompt templates, never
  unattended).

## 6. Sequencing

1. ~~Fix `/command-center` gating~~ — RESOLVED in the working tree 2026-07-02
   (`notFound()` gate + noindex/noarchive + force-dynamic verified complete;
   HEAD still lacks it, so this uncommitted fix MUST be in the next commit).
2. Build `release-captain` (highest leverage, read-only, unlocks nightly).
3. Build `visual-regression-pack` (feeds AntiGravity loop).
4. Build `night-runner-conductor` once 2–3 exist.
5. Build `clarity-brief-producer` only after the founder approves the Extended
   add-on wording.
```

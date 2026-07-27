# RC-1 Pine Development Loop — State Machine v0.1

A repeatable, LangGraph-style workflow for iterating on **`pine/rangeclarity_beta_demo.pine`**.
No LangGraph, no dependencies, no infra — this is a docs + prompts + artifacts protocol executed by
Claude (and by Dean's review tools) by hand. Think of it as a graph of explicit **states**, connected
by **gates**, emitting **artifacts** at each step.

> Guardrail: this loop **never** implements a Pine patch on its own. Implementation (STATE 6) runs
> **only** after an explicit human approval recorded in the iteration report. Baseline and planning
> passes are always allowed.

---

## 0. Vocabulary

- **Issue** — a single normalized problem or goal entering the loop (compile error, screenshot mismatch, product concern, etc.).
- **Iteration** — one pass through the graph for one issue, numbered `iteration-NNN`.
- **Gate** — a hard stop with a yes/no condition. A red gate halts the loop and requires human approval.
- **Artifact** — a file written to `docs/pine-dev-loop/**`, `reports/pine-dev-loop/**`, or `prompts/pine-dev-loop/**`.
- **Target file** — `pine/rangeclarity_beta_demo.pine` (and nothing else that is code).

---

## 1. Graph overview

```
        ┌──────────────────────────────────────────────────────────────┐
        │                        (human feedback)                       │
        ▼                                                                │
 S0 Intake → S1 Repo Lock → S2 Doctrine Load → S3 Classify → S4 Reference
        │            │                                          │
     (unsafe)     (unsafe)                                       ▼
        ▼            ▼                                    S5 Patch Plan
      STOP         STOP                                          │
                                                     ┌───────────┴───────────┐
                                                (approval req?)          (no approval req)
                                                     ▼                        │
                                              [APPROVAL GATE]                 │
                                                 │      │                     │
                                              (no)     (yes)                  │
                                                 ▼      └──────────┬──────────┘
                                               STOP                ▼
                                                          S6 Implementation
                                                                   ▼
                                                          S7 Static Validation
                                                                   ▼
                                                          S8 TradingView QA Pack
                                                                   ▼
                                             S9 Codex Prompt → S10 AntiGravity Prompt
                                                                   ▼
                                                          [MANUAL QA WAIT]  ← Dean runs TV
                                                                   ▼
                                                          S11 Result Gate
                                                         │                 │
                                                     (pass)             (fail)
                                                        ▼                 ▼
                                                  FINAL REPORT      back to S3
                                                  (commit after     (max 3 auto
                                                   Dean approval)     iterations)
```

---

## 2. States

### STATE 0 — Intake
**Purpose:** turn any raw input into one normalized issue brief.

**Accepts:** user goal · compile error · screenshot review · visual mismatch · product concern ·
false-confidence issue · performance/object-limit issue.

**Emits (into the iteration report):**
- `issue_id` and one-line title
- raw input (verbatim error text / screenshot filename / quote)
- normalized problem statement
- **severity**: `blocker` | `major` | `minor` | `polish`
- **target file**: must be `pine/rangeclarity_beta_demo.pine` or "docs/prompts only"
- **implementation_allowed**: `yes` | `no` | `needs-approval`

**Exit:** always proceeds to S1.

### STATE 1 — Repo Lock
**Purpose:** never operate on the wrong repo/branch/tree.

**Checks (run and record):**
```
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
```
**Green conditions:** root is `C:\Users\USER\Claude\Projects\RangeClarity` **and** branch is
`landing-mobile-cta-polish`. Record the count of unrelated dirty files; they are **left untouched**.

**Red gate:** wrong root or wrong branch → **STOP**, report, do nothing else.

### STATE 2 — Doctrine Load
**Purpose:** re-anchor on the product before touching anything.

Load and restate, in the iteration report, the binding constraints:
- **RC Score is permission, not prediction.** High scores are rare. False confidence is the enemy.
- The product answers **"Does this chart deserve attention?" → SKIP / WATCH / CLEAR.**
- **No** buy/sell/long/short/entry/exit, no arrows, no targets, no profit/win-rate claims, no financial advice.
- Current **Patch C** state (dashboard is primary readout; Clarity Mark demoted to a dot; score muted to Debug; spine optional/faint; strip transition-focused; status line clean).
- Allowed scope (target file + the three loop folders) and forbidden scope (see §4).

### STATE 3 — Mismatch Classification
**Purpose:** assign the issue to one or more taxonomy categories (A–L). See
[`mismatch-taxonomy.md`](./mismatch-taxonomy.md). Classification drives reference selection (S4) and
the success gates that will judge it (S11). An issue may carry multiple categories; record all.

### STATE 4 — Reference Selection
**Purpose:** decide *what to consult* per category and actually consult it (or record that it must be
consulted later). Governed by [`reference-policy.md`](./reference-policy.md).

- If web search is available: prefer **official TradingView Pine Script docs**; record every URL used.
- If web search is unavailable: write a **"Reference queries needed"** block with exact queries; do
  **not** claim references were checked.

### STATE 5 — Patch Planning
**Purpose:** produce a concrete plan without editing code.

**Emits:** exact issue · root-cause hypothesis · proposed fix · files to edit · Pine sections to edit ·
**score logic changed? yes/no** · risk level · manual-QA-required? · **approval required? yes/no**.

**APPROVAL GATE (red) — stop and ask Dean if any is true:**
- score/decision logic changes (LENS caps, thresholds, veto, `rcScore`, `rcState`)
- a new feature begins (any Patch D candidate)
- Patch D starts at all
- more than the single target Pine file must change
- a production Pine file would be touched (`RangeClarity_Core.pine`, `pine/rangeclarity_ultimate_core.pine`)
- any website/payment file would be touched

If none are true and `implementation_allowed = yes`, proceed to S6. Otherwise STOP with the plan.

### STATE 6 — Implementation
**Only when approved.** Rules: edit only `pine/rangeclarity_beta_demo.pine`; keep the patch minimal;
no unrelated cleanup; no buy/sell/signal language; no arrows/targets; no score-logic changes unless the
approval explicitly authorized them; preserve Patch C improvements unless the issue requires changing them.

### STATE 7 — Static Validation
Run the checks in [`success-gates.md`](./success-gates.md) §"Static gates":
`git status --short`, `git diff -- pine/rangeclarity_beta_demo.pine`, forbidden-term grep (doctrine
comments excluded), only-allowed-files check, production-Pine-untouched check, score-logic-change
confirmation, and object/mode inspection (`label.new`, `table`, `plotshape`, `line`/`polyline`/`box`,
object-count risk, Essential/Pro/Debug gating).

### STATE 8 — TradingView QA Pack
Generate the manual test pack per [`tradingview-qa-protocol.md`](./tradingview-qa-protocol.md): the
symbol matrix, expected state behavior, what to screenshot, fail criteria, compile instructions, error
capture format, screenshot naming, and the feedback template.

### STATE 9 — Codex Review Prompt
Regenerate [`../../prompts/pine-dev-loop/codex-review-latest.md`](../../prompts/pine-dev-loop/codex-review-latest.md)
for the current diff (review-only; never edit).

### STATE 10 — AntiGravity Visual Review Prompt
Regenerate [`../../prompts/pine-dev-loop/antigravity-visual-review-latest.md`](../../prompts/pine-dev-loop/antigravity-visual-review-latest.md)
for screenshot/premium-feel review (never writes code).

**MANUAL QA WAIT:** the loop pauses here for Dean to compile in TradingView, capture screenshots/errors,
and return feedback. That feedback re-enters at STATE 0/STATE 3.

### STATE 11 — Result Gate
Judge against [`success-gates.md`](./success-gates.md).
- **Pass:** write the final iteration report; recommend commit **only after Dean approves** (loop never commits).
- **Fail:** re-classify (S3). **Max 3 automatic iterations per issue**; after the 3rd failure, STOP and ask Dean.

---

## 3. State file

Machine-readable status lives in [`../../reports/pine-dev-loop/state.json`](../../reports/pine-dev-loop/state.json):
`current_iteration`, `target_file`, `last_status`, `open_mismatches`, `approvals_needed`, `next_action`.
Update it at the end of every pass.

## 4. Scope (hard)

**Allowed:** `pine/rangeclarity_beta_demo.pine` (only under an approved patch), `docs/pine-dev-loop/**`,
`reports/pine-dev-loop/**`, `prompts/pine-dev-loop/**`.

**Forbidden:** `RangeClarity_Core.pine`, `pine/rangeclarity_ultimate_core.pine`, `app/**`,
`lib/payments/**`, `package.json`, `package-lock.json`, Agent Box / marketing files, any unrelated
dirty file. **Never** `git add -A`, commit, push, or force-push from inside the loop.

## 5. Git rules

Do not `git add -A`; do not commit; do not push; do not touch unrelated dirty files or Website/Payments.
Staging (when a patch is eventually approved and Dean asks) uses explicit paths only.

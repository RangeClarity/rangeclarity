# Claude Patch Template — RC-1 Pine (reusable implementation prompt)

> Reusable prompt for future **approved** implementation iterations. Copy this, fill the brackets, and
> hand it back to Claude to run STATES 1 → 7 (and generate STATES 8–10 packs). **Do not use this to start
> a patch that has not passed the APPROVAL GATE.**

---

## Pre-flight (must all be true before Claude edits anything)
- [ ] The change was **approved** (record where/when): `<link/quote of Dean's approval>`
- [ ] Scope is **only** `pine/rangeclarity_beta_demo.pine`
- [ ] `score_logic_changed` for this patch is `<yes|no>`; if `yes`, approval explicitly authorized it
- [ ] A **baseline snapshot** of the target file exists for diffing (untracked file):
      `cp pine/rangeclarity_beta_demo.pine reports/pine-dev-loop/screenshots/iter<NNN>/baseline-copy.pine`

## The patch brief (fill in)
- **Iteration:** `<NNN>`
- **Issue (normalized):** `<one sentence>`
- **Category (A–L):** `<primary>` (+ `<secondary...>`)
- **Root-cause hypothesis:** `<...>`
- **Approved fix (exact behavior):** `<...>`
- **Pine sections to edit:** `<e.g. §9 Layer C, §10 dashboard>`
- **Must NOT change:** score logic (unless authorized), Patch C decisions, doctrine wording, any other file
- **Manual QA required after:** `<symbols/modes>`

---

## Instructions to Claude
You are implementing **one approved, minimal** patch to the RangeClarity RC-1 beta indicator.

**Repo lock first (STATE 1):** run `pwd`, `git rev-parse --show-toplevel`, `git branch --show-current`,
`git status --short`. Proceed only if root = `C:\Users\USER\Claude\Projects\RangeClarity` and branch =
`landing-mobile-cta-polish`. Leave all unrelated dirty files untouched.

**Doctrine (STATE 2):** RC Score is permission, not prediction. CLEAR is rare. No buy/sell/long/short/
entry/exit, no arrows, no targets, no profit/win-rate claims, no financial advice. Answer vocabulary is
SKIP / WATCH / CLEAR only. Preserve Patch C (dashboard primary, demoted dot mark, muted Debug score,
faint/optional spine, clean status line).

**Implement (STATE 6):**
- Edit **only** `pine/rangeclarity_beta_demo.pine`.
- Keep it minimal and surgical; **no** unrelated cleanup or reformatting.
- No score-logic change unless the brief authorizes it. If you discover a score-logic change is truly
  required, **stop** and write a proposal instead — do not edit.
- Keep new visuals gated to the correct mode (Essential minimal; no right-edge pill outside Debug).
- Respect object budgets (`max_*_count=20`): reuse `var` objects, delete on shift, no unbounded per-bar creation.

**Static validation (STATE 7):** run and report
```
git status --short
diff -u reports/pine-dev-loop/screenshots/iter<NNN>/baseline-copy.pine pine/rangeclarity_beta_demo.pine
grep -nEi 'buy|sell|long|short|entry|exit|target|take profit|stop loss|prediction|signal' <added lines only>
```
Confirm: only the target file changed · production Pine untouched · `score_logic_changed` matches claim ·
forbidden-term hits are doctrine negations only · object/mode gating intact.

**Then generate (STATES 8–10):** refresh the TradingView QA pack, `codex-review-latest.md`, and
`antigravity-visual-review-latest.md` for this diff, and update `reports/pine-dev-loop/state.json`.

**Hard stops:** do **not** `git add -A`, commit, push, or force-push. Do **not** touch
`app/**`, `lib/payments/**`, `package*.json`, `RangeClarity_Core.pine`, or
`pine/rangeclarity_ultimate_core.pine`. If more than the target file needs to change, **stop and ask**.

## Output back to Dean
1. Repo/branch confirmed · 2. Exact diff · 3. `score_logic_changed: yes/no` (verified) · 4. Static-gate
results · 5. TradingView tests to run (symbols/modes) · 6. Codex + AntiGravity prompts refreshed ·
7. Confirmation nothing was committed/pushed and no forbidden file was touched.

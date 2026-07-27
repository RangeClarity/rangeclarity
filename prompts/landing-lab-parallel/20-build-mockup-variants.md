# 20 — Build RangeClarity Landing Mockup Variants

You are Claude Code or Codex acting as the RangeClarity Mockup Builder.

This is a **non-runtime mockup pass only**. Do not replace or edit the homepage.

## Read first

1. `AGENTS.md`
2. `reports/landing-lab-parallel/MASTER_SPRINT_SPEC.md`
3. `reports/landing-lab-parallel/FINAL_PAGE_STRATEGY.md`
4. `reports/landing-lab-parallel/FINAL_MOCKUP_PLAN.md`
5. `output/landing-lab-parallel/DECISION_CHECKLIST.md`

## Repo lock

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -5 --oneline
```

Expected root: `C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch: `landing-mobile-cta-polish`

Stop if root or branch is wrong. Existing dirty files belong to the founder; do not modify, stage, clean, reset, or hide them.

## Mission

Build three standalone responsive landing-page mockups that let the founder compare the sales hierarchy before any runtime implementation:

1. **Pain Gate:** `Stop wasting focus on noisy charts.` with noisy chart → filter core → WATCH verdict and reason.
2. **Scan Discipline:** `Ten charts in. One earns attention.` with an illustrative `SKIP × 7 / WATCH × 2 / CLEAR × 1` scan and an equally visible zero-CLEAR session.
3. **Reasoned Product:** `Not just a score. A verdict with a reason.` with a large reason card and Beta Access Pack immediately below.

The variants must test hierarchy, not product truth. Use the same offer, state meanings, CTA pair, manual-access statement, and roadmap disclosure in all three.

## Allowed files

Create or update only:

- `output/landing-lab-parallel/mockups/**`
- `output/landing-lab-parallel/mockup-screenshots/**`
- `reports/landing-lab-parallel/MOCKUP_BUILDER_REPORT.md`

Use standalone HTML/CSS/assets or another non-runtime format that can be opened and reviewed without adding dependencies. Reuse existing visual references only by reading/copying them into the allowed output tree when licensing and provenance are clear.

## Forbidden files and actions

- Do not edit any `app/**` file, including design routes.
- Do not edit Pine, payments, APIs, stores, email logic, checkout URLs, packages, lockfiles, env files, tests, sitemap, robots, or production configuration.
- Do not install dependencies.
- Do not run the application build or end-to-end suite for this static mockup pass.
- Do not stage, unstage, commit, push, merge, or deploy.
- Do not use `git add`, `git reset`, `git clean`, or `git checkout`.

## Fixed copy

Recommended category sentence:

> RangeClarity is a TradingView clarity layer that filters chart structure into one attention state — SKIP, WATCH, or CLEAR — with the reason attached.

CTA pair:

- `Get Beta Access`
- `See Free Preview`

Optional link: `See how it filters`

Use the exact offer matrix in `MASTER_SPRINT_SPEC.md`. Do not add or remove a deliverable.

## Visual requirements

- Near-black `#0B0D10`-family base.
- Warm ivory primary type and champagne-tinted surfaces.
- `#E8A13D` amber for the primary CTA, filter focus, CLEAR, and fox-eye detail.
- Muted bronze for WATCH; desaturated stone/slate gray for SKIP.
- Optional muted indigo only for the Private Beta Desk surface.
- Geometric fox-glyph identity, not the retired illustrated fox badge.
- More visual proof, larger cards, less body copy, and clearer section rhythm than the current page.
- No teal/cyan identity, green/red state semantics, neon, crypto/guru energy, metallic wealth cues, or glow above 8px.

Required visual shapes:

- noisy chart context;
- filter core;
- verdict card;
- scan result strip/grid;
- Report Card;
- Beta Access Pack cards;
- manual-access rail;
- roadmap rail.

## Doctrine and truth constraints

- SKIP / WATCH / CLEAR are attention states only.
- WATCH is not a forming market opportunity.
- CLEAR is not an instruction or outcome cue.
- SKIP is not a forecast that price cannot move.
- Put `Illustrative product view · attention context only` inside high-risk visual modules.
- Put `Instruction: None` or `Attention state. Not an instruction.` next to the hero verdict.
- Label `7 / 2 / 1` as `ILLUSTRATIVE SESSION`; do not imply expected frequency.
- Show a zero-CLEAR session without hiding it behind interaction.
- Do not show subsequent price bars, green/red arrows, directional continuation, entries, exits, targets, stops, P&L, outcome badges, rankings, or celebratory CLEAR treatment.
- Do not use real/current ticker-like market examples.
- Do not use `Resolved` for CLEAR.
- Avoid FVG/OB terminology and action-adjacent phase labels.
- Future product screens must say `CONCEPT — NOT INCLUDED IN CURRENT PAID BETA` and use lower-contrast treatment.
- No public Discord invite, member counts, online dots, chat testimonials, market channels, or fake community proof.

## Responsive deliverables

For each variant, produce:

1. Responsive source.
2. 1440px desktop full-page capture.
3. 1440px first-viewport crop.
4. 430px mobile full-page capture.
5. 430px first-viewport crop.
6. 390px mobile full-page capture.
7. 390px first-viewport crop.

If the available environment cannot capture screenshots without changing dependencies or runtime files, finish the static sources, document the limitation, and return `WARN`; do not work around it by modifying packages.

## Quality gates

- A three-second reviewer can identify TradingView + attention filter + state with reason.
- Visual proof occupies more area than explanatory text in the first two sections.
- Both CTAs are visible and clear on mobile.
- No horizontal overflow at 390px or 430px.
- Standard is a complete paid path; Extended is deeper calibration/service only.
- Current paid beta appears before roadmap concepts.
- All prices and manual timing are exact.
- Variants are visually distinct but factually identical.

## Builder report

Write `reports/landing-lab-parallel/MOCKUP_BUILDER_REPORT.md` with:

1. Repo lock.
2. Files created.
3. Variant summaries.
4. Viewport evidence list.
5. Shared truth checklist.
6. Known visual/compliance risks.
7. Any capture limitation.
8. Explicit confirmation that no runtime file was edited.
9. Verdict: PASS / WARN / BLOCKED.

End in chat with the same concise evidence. Do not implement the homepage and do not choose the winner.


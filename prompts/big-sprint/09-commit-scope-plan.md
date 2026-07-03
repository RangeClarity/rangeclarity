# RangeClarity Big Sprint 09 - Commit Scope Plan

Use `AGENTS.md` as the project constitution.
Use commit-scope context if available.

This is READ-ONLY commit planning.

Do not edit code.
Do not stage.
Do not commit.
Do not push.
Do not install dependencies.
Do not use `git add -A`.
Do not touch Pine.

## REPO LOCK

Run and report:

```powershell
pwd
git rev-parse --show-toplevel
git branch --show-current
git status --short
git log -1 --oneline
```

Expected repo:
`C:\Users\USER\Claude\Projects\RangeClarity`

Expected branch:
`landing-mobile-cta-polish`

If repo or branch does not match, STOP and report.

## Inventory Commands

Run:

```powershell
git status --short
git diff --name-only
git diff --stat
```

Also inspect untracked production-critical files.

Do not stage anything.

## Required Commit Splits

Produce exact manual staging groups for:

1. `web/funnel`
   - Clarity Gate homepage mount and production-critical homepage files.
   - Beta funnel/public access desk files.
   - TradingView setup public support files.

2. `internal route/legal cleanup`
   - `/command-center` gate.
   - legal pages.
   - social brand assets.
   - indicator-guide gate/update.
   - waitlist endpoint decision.

3. `agent docs`
   - `AGENTS.md`
   - `CLAUDE.md`
   - `.claude/skills/**`
   - `.agents/skills/**`
   - `docs/agent/**`
   - `prompts/templates/**`
   - `prompts/big-sprint/**`
   - `scripts/nightly/**`

4. `Playwright tooling`
   - `package.json`
   - `package-lock.json`
   - `tests/playwright.config.ts`
   - `tests/e2e/**`

5. `offer integration`
   - Only if founder-approved offer copy was actually changed.
   - Keep separate from tooling and agent docs.

## Rules

- Never recommend `git add -A`.
- Every staging command must name explicit files.
- Identify production-critical untracked files.
- Identify generated artifacts to exclude.
- Identify files that should remain uncommitted.
- Do not mix Pine with web commits.
- Do not mix package/tooling with website copy commits unless explicitly justified.
- Do not recommend committing broken validation.

## Validation Context

Before recommending commit-ready, use latest known results or ask for:

```powershell
npm run lint
npm run build
npm run typecheck
```

If Playwright tooling is included, require Playwright result or mark WARN.

## Final Response

Return:

1. Repo lock output.
2. Current dirty tree summary.
3. Commit group table.
4. Exact manual `git add <file> ...` commands for each group.
5. Recommended commit messages.
6. Files to exclude.
7. Production-critical untracked files.
8. Validation required before each commit.
9. Risks and ordering.
10. Final verdict: `PASS / WARN / BLOCKED`.

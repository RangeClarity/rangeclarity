# RangeClarity agent infrastructure

How the persistent agent instruction layer fits together.

## The files

- **`AGENTS.md`** (repo root) — the single source of truth every coding agent
  (Codex, Claude Code, automation) must follow: product doctrine, business
  truth, repo lock ritual, hard rules (no commits/pushes/`git add -A`, no Pine
  during web work, no package changes without approval), current Clarity Gate
  design state, offer direction, and validation expectations. Update it when a
  decision changes truth — not per task.
- **`CLAUDE.md`** (repo root) — Claude Code project memory. Intentionally thin:
  it imports `@AGENTS.md` and adds Claude workflow rules (inspect before edit,
  targeted diffs, read-only QA makes no edits, PASS/WARN/BLOCKED endings, use
  the skills below).
- **`CLAUDE.local.example.md`** — template for machine-local notes (Windows
  repo path, Mac Agent Box path, personal loops). Copy to `CLAUDE.local.md`
  for real use and add that filename to `.gitignore` first — the real file
  must never be committed.

## The skills (`.claude/skills/<name>/SKILL.md`)

| Workflow | Skill | Gate |
| --- | --- | --- |
| Full-site audit / pre-release QA / route census | `route-census-qa` | Read-only — never edits |
| Small visual consistency fixes, contrast, stray teal | `cosmetic-polish` | No redesign/pricing/checkout/Pine/package changes |
| E2E install/config/spec work | `playwright-tooling` | Explicit founder approval when package files are involved |
| Planning what to commit | `commit-scope` | Plans only; never runs git; `git add -A` forbidden |
| Rolling an approved offer change across surfaces | `offer-integration` | Requires founder-approved offer text; never invents features |

Invoke by asking for the workflow ("run the route census", "plan the commits")
or naming the skill. Each skill starts with the repo lock and ends with a
PASS/WARN/BLOCKED verdict.

## Nightly / unattended chains

Safe to run overnight (read-only, reversible):
- `route-census-qa` report generation.
- Playwright test runs + trace/screenshot collection (`npm run test:e2e`)
  against a local server.
- Banned-strings grep + classification reports.

Never automate overnight (require an awake founder):
- Anything that edits files — especially offer/pricing/checkout/email surfaces.
- Package or dependency changes; lockfile regeneration.
- Git operations of any kind (committing, staging, pushing, branch moves).
- Homepage mount changes (`app/page.tsx`) or `/designs` gate changes.
- "Fixing" a red truth test by editing the test.

Rule of thumb: nights are for *observing* the site, mornings are for changing it.

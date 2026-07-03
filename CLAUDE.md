# RangeClarity — Claude Code project memory

@AGENTS.md

## Claude-specific workflow

- Run the repo lock first, every session. STOP on mismatch.
- Inspect before edit: read the target file and its consumers before changing it.
- Make targeted, surgical changes — smallest diff that satisfies the mission.
  Never sweep-edit, never reformat unrelated code, never "fix" line endings
  (tree is CRLF on Windows).
- Read-only QA means NO edits: census/review/audit passes produce a report only.
- End every pass with a verdict line: **PASS / WARN / BLOCKED**, plus files
  changed and remaining risks.
- Prefer the repo skills in `.claude/skills/` for recurring workflows:
  - `route-census-qa` — full-route read-only QA sweep
  - `cosmetic-polish` — small visual consistency fixes
  - `playwright-tooling` — e2e install/config/run (needs founder approval)
  - `commit-scope` — plan commit splits (never executes git)
  - `offer-integration` — integrate a founder-approved offer change
- Machine-local paths and founder-only notes belong in `CLAUDE.local.md`
  (see `CLAUDE.local.example.md`) — never commit real local notes.

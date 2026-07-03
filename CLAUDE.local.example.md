# CLAUDE.local.md — EXAMPLE (copy to CLAUDE.local.md; do not commit the real one)

Machine-local, founder-only notes. Claude Code auto-loads `CLAUDE.local.md`
when present. This example is safe to commit; the real file is not.

## Local paths

- Windows repo (primary): `C:\Users\USER\Claude\Projects\RangeClarity`
- Mac Agent Box mirror (example — replace): `/Users/<you>/AgentBox/RangeClarity`
- Node: use the version in `.nvmrc`.

## Local-only notes (examples — replace with yours)

- Vercel production tracks `main`; deploy previews come from PR branches.
- Local build/verify loop: `npm run health && npm run build`.
- Playwright browsers are installed per-machine: `npx playwright install chromium`.
- Git runs locally in PowerShell (autocrlf=true). Agents never commit.

## If you use the real file

Add it to `.gitignore` first (it is NOT ignored by default in this repo):

```
CLAUDE.local.md
```

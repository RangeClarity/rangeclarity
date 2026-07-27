# Phase 0 — Tooling and Skills Audit

## Mission

Audit the available design tools before building.

Do not install or modify anything yet.

## Check

1. Claude Code version and bundled skills.
2. Claude Code Agent Teams / subagents / worktree support.
3. Codex CLI version and project skill directories.
4. Impeccable availability in Claude Code and Codex.
5. Refero MCP availability and authentication.
6. Framer availability and whether external-agent connection is enabled.
7. Browser / Playwright availability.
8. AntiGravity access and expected input/output format.
9. Existing project-local `.claude/skills`, `.agents/skills`, `.codex`, `PRODUCT.md`, `DESIGN.md`.
10. Current repo root, branch and dirty state.

## Preferred design skill

Use Impeccable as the primary design skill for both Claude Code and Codex.

Do not combine it with Anthropic `frontend-design` in the same design session.

Recommended installation only after founder approval:

```powershell
npx impeccable install --providers=claude,codex --scope=project
```

Because the worktree is dirty, first print the exact files that the installer intends to create or modify. Do not proceed unless every path is understood and founder-approved.

After installation, use:

```text
/impeccable init
```

to create product/design context.

## Refero

Confirm whether Refero MCP is connected.

If unavailable, do not block the sprint. Use Refero Styles manually and record exact reference URLs/screenshots in the reference ledger.

## Output

Create only:

`reports/attention-desk-visual-forge-v1/TOOLING_AND_SKILLS_AUDIT.md`

End with:

```text
CLAUDE_CODE_READY: YES / NO
CODEX_READY: YES / NO
IMPECCABLE_READY: YES / NO
REFERO_READY: YES / NO
FRAMER_READY: YES / NO
ANTIGRAVITY_READY: YES / NO
INSTALLATION_APPROVAL_REQUIRED: YES / NO
NEXT_AUTHORIZED_STEP: FOUNDER_TOOLING_APPROVAL
```

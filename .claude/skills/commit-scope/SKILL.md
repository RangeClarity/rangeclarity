---
name: commit-scope
description: Plan commit splits for the uncommitted working tree — group related changes, order them, draft messages, flag risky files. Use for "commit plan", "what should I commit", "split these changes". NEVER runs git write commands; the founder commits by hand.
---

# Commit Scope Planner (planning only)

**This skill never executes `git add`, `git commit`, `git push`, or staging of
any kind. `git add -A` is forbidden everywhere in this repo — every commit must
name an explicit file list.**

## Steps

1. Repo lock, then build the real change inventory with a CR-safe diff
   (`git -c core.autocrlf=true diff --stat` or `--ignore-cr-at-eol`) so CRLF
   phantom noise doesn't pollute the plan.
2. Group files into coherent commits by concern (e.g. design-system, funnel
   truth/copy, backend safety, tooling/tests, docs/agent-infra). Never mix
   Pine, package files, or env files into web commits.
3. For each commit output: exact file list (copy-pasteable
   `git add <file> <file> …` line), a conventional message
   (`web: …`, `qa: …`, `docs: …`), rationale, and risk notes
   (e.g. "production-critical: homepage mount", "package-lock regenerate
   locally first", "verify local build before this one").
4. Order commits so each leaves the tree buildable; call out anything that
   should be verified locally between commits (build, e2e run).
5. Flag leftovers that should NOT be committed (scratch files, local configs).

## Output

Numbered commit plan + explicit add-lists + messages + risk flags + what to run
between commits. End with **PASS / WARN / BLOCKED** on commit readiness.

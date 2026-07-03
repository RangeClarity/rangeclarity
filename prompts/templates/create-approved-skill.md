# TEMPLATE — Create ONE founder-approved skill

Copy, fill the <angle> fields, and run as a single sprint. One skill per run.

---

FOUNDER APPROVAL: I approve creating the skill `<skill-name>` exactly as specced
in docs/agent/custom-skills-recommendation-v1.md (or with the amendments below).
Amendments: <none | list>

REPO LOCK:
pwd
git rev-parse --show-toplevel   # must be C:\Users\USER\Claude\Projects\RangeClarity
git branch --show-current       # must be <branch>
git status --short
git log -1 --oneline
STOP if repo/branch mismatch.

You are doing RangeClarity Skill Creation Sprint — `<skill-name>`.
This is agent-infrastructure documentation only.

Load first, state what you loaded:
- AGENTS.md (constitution — doctrine, business truth, hard rules)
- CLAUDE.md
- docs/agent/README.md
- docs/agent/context-map.md if present
- docs/agent/custom-skills-recommendation-v1.md (the approved spec)
- existing .claude/skills/* and .agents/skills/* (avoid duplication/conflicts)

Create exactly:
1. .claude/skills/<skill-name>/SKILL.md
2. .agents/skills/<skill-name>/SKILL.md  (Codex mirror; same guardrails,
   tool-agnostic wording)
3. Update docs/agent/README.md skill table (one row).

Requirements for the SKILL.md content:
- Frontmatter: name + trigger-rich description.
- Repo lock first; PASS / WARN / BLOCKED verdict last.
- Explicit allowed-files / forbidden-files lists.
- Default mode (read-only / edit / approval-gated) exactly per the approved spec.
- Doctrine + business-truth invariants restated only by reference to AGENTS.md.

Hard rules for this sprint:
- Do NOT change runtime website code (app/**, lib/**, tests/** runtime).
- Do NOT touch Pine files.
- Do NOT touch package.json / package-lock.json / install anything.
- Do NOT touch .env files or unrelated dirty files.
- Do NOT commit, push, or stage anything. Never `git add -A`.

Validation:
- git status --short (only the three files above may appear).
- Banned-strings self-check over the new files (use the dotted-regex form from
  AGENTS.md so docs never match their own ban list); classify any hits.

Final report:
1. Repo lock output. 2. Loaded context. 3. Exact files created/changed.
4. Skill summary + triggers + mode. 5. Validation results.
6. Confirmations: no runtime code, no Pine, no package files, no git ops.
7. Verdict: PASS / WARN / BLOCKED.

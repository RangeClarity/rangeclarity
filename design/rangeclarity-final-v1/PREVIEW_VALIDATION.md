# PREVIEW_VALIDATION

**Hosted Vercel preview: BLOCKED from this environment** — no GitHub push credentials
(clone is anonymous HTTPS; push prompts for auth) and the MCP file-based deploy cannot
carry the full source+fonts+lockfile payload from this session. No untraceable-zip
deploy was attempted, per brief §1.

Validated instead on a **local production build** (`next build` + `next start` — the same
build pipeline Vercel runs): all functional, visual, accessibility and claim gates below.

**Founder path to the real preview (≈2 min):**
```bash
git fetch /path/to/rangeclarity-redesign-branch.bundle redesign/homepage-mockup-1to1:redesign/homepage-mockup-1to1
git push origin redesign/homepage-mockup-1to1
# Vercel auto-builds → https://rangeclarity-git-redesign-homepage-mockup-1to1-<team>.vercel.app
```
Then run the smoke checklist in PRODUCTION_APPROVAL.md against that URL. Environment
note: no env vars are required for the homepage; funnel POSTs (signup/free-access) may
be limited on preview if file-store persistence is unavailable — unchanged from current
behavior, out of scope for this sprint.

---
name: route-census-qa
description: Read-only census + QA sweep of every public RangeClarity route — copy truth, doctrine compliance, visual-system consistency, link integrity. Use for "audit the site", "QA the funnel", "route census", or pre-release review. Produces a report; makes NO edits.
---

# Route Census QA (read-only)

**Mode: READ-ONLY. This skill never edits files.** If a fix is needed, report it
and recommend the right skill (usually `cosmetic-polish`) or a founder prompt.

## Steps

1. Repo lock (per AGENTS.md). STOP on mismatch.
2. Enumerate routes: every `page.tsx` under `app/` (note which are gated by the
   `/designs` layout via `RC_INTERNAL_PAGES_ENABLED`, which are `robots: noindex`,
   and which are public). Confirm `robots.ts` / `sitemap.ts` still only expose `/`.
3. For each PUBLIC route, check:
   - Business truth: pricing ($29.90 / $49.90, no monthly), Lemon Squeezy hosted
     checkout, manual grant after payment confirmation + review, Free Preview =
     preview only (no live TradingView access, no invite-only indicator access).
   - Doctrine: no signals/targets/predictions/profit/win-rate/performance claims
     outside rejection language; SKIP/WATCH/CLEAR framing only.
   - Visual system: near-black base, amber #E8A13D accent, geometric FoxSeal (no
     illustrated fox in live chrome), no teal identity, no green/red trade colors.
   - Links: CTAs resolve (`/beta?plan=…`, `/beta/free-access`, in-page anchors
     like `#join` exist), no dead hrefs.
4. Run the banned-strings grep from AGENTS.md and classify every hit
   (public risk / internal-admin / legacy gated route / acceptable token /
   email fallback / rejection language).
5. If the dev server is available, run the Playwright suite read-only:
   `npm run test:e2e` (never modify tests in this skill).

## Output

A single report: route table (route → status → issues), classified grep results,
test results if run, then a verdict line **PASS / WARN / BLOCKED** with the
smallest recommended fix list. No edits, no commits, no staging.

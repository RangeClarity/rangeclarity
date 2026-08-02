# FUNCTIONAL_QA — The Gate v1 (2026-08-02)

Environment: production build (`next build` + `next start`), Chromium via Playwright.

## Repo verification gate

| Check | Result |
|---|---|
| `npm run lint` (eslint 9) | PASS, clean |
| `npm run typecheck` (tsc strict) | PASS, clean |
| `npm run build` (next build, 29 routes) | PASS |
| `npm run test:e2e` — desktop project, full suite (32 tests: home, flow, beta, attention-desk-proof, screenshots) | **32/32 PASS** |
| e2e — mobile project (WebKit/iPhone) | **NOT RUN — environment limitation**: WebKit browser cannot be installed in this sandbox. Run locally: `npx playwright install webkit && npm run test:e2e`. Mobile layout was validated with Chromium at 390/430/768 instead (see RESPONSIVE_QA). |

Baseline comparison (clean `origin/handoff/agent-deck-20260727` worktree, same environment):
29/30 pass; the single failure was `home.e2e.ts` "loads with the core thesis" — **pre-existing**
(base H1 never matched the test's expected thesis line). This branch fixes it: the new H1 is the
thesis headline and the test was updated to the approved copy.

## Interaction sweep (custom harness, prod build)

row-select · glyph-toggles · tab-watchlist · tab-settings · rescan · share-copy ·
export-download · walkthrough-modal (open/next/esc) · resources-menu · anchor-nav ·
faq-accordion · links-resolve (10/10 internal links → 200) · keyboard-focus ·
reduced-motion — **14/14 PASS, zero console/page errors**.

## Commercial path checks (no real payment completed)

- `/beta?plan=beta_29` and `/beta?plan=pro_beta_49` load the access desk with the correct
  plan preselected (covered by `flow.e2e.ts` + `beta.e2e.ts`).
- `/beta/free-access` loads the Free Preview form ("Join the Free Preview" present).
- Lemon Squeezy links in `lib/payments/plans.ts` untouched (`git diff` confirms no changes
  under `lib/`, `app/api/`, or any env file).

## Known limitations

- WebKit e2e project requires a local run (above).
- `Scanned Xm ago` uses client time after hydration; server render shows the static
  "2m ago" baseline (no hydration mismatch — value is state-driven post-mount).

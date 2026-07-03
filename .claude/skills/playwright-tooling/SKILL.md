---
name: playwright-tooling
description: Install, configure, or extend the Playwright e2e gate (config at tests/playwright.config.ts, specs in tests/e2e). Use for "e2e", "playwright", "browser tests". REQUIRES explicit founder approval in the prompt because setup may touch package.json/package-lock.json.
---

# Playwright Tooling (approval-gated)

**Precondition: the founder's prompt must EXPLICITLY approve package-file
changes if installation is involved.** Without that sentence, running this
skill for install work is forbidden — extend specs only.

## Current state (don't re-do)

- `@playwright/test` is already a devDependency; config at
  `tests/playwright.config.ts` (desktop 1440 + iPhone-12 projects, trace
  retain-on-failure, webServer defaults to `npm run build && npm run start`,
  override with `PW_WEB_SERVER_COMMAND="npm run dev"`).
- Specs live in `tests/e2e/*.e2e.ts` (the suffix keeps vitest away). Shared
  truth-scan helpers in `tests/e2e/utils.ts` (negation-aware forbidden-copy scan).
- Scripts: `test:e2e`, `test:e2e:headed`, `test:e2e:ui`, `test:e2e:trace`.
- Browsers are per-machine: `npx playwright install chromium`.

## Rules

- Never remove or weaken the truth/stale-copy assertions to make a run green —
  a red truth test means the SITE is wrong, not the test.
- No brittle pixel snapshots (`toHaveScreenshot`) unless explicitly requested;
  artifact screenshots via `page.screenshot` are the standard.
- Keep tests independent of Pine, payments internals, and email delivery.
- Traces: `npx playwright show-trace <trace.zip>`; report: `npx playwright show-report`.

## Output

Files changed, dependencies touched (if approved), how to run, test results
(or the documented environment blocker), verdict **PASS / WARN / BLOCKED**.

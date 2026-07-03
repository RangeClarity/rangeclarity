import { defineConfig, devices } from "@playwright/test";

/**
 * RangeClarity e2e QA gate.
 *
 * One-time local setup:
 *   npm i -D @playwright/test
 *   npx playwright install chromium
 *
 * Default web server BUILDS + STARTS PROD so the /designs internal-page gate
 * (RC_INTERNAL_PAGES_ENABLED off) is exercised exactly like production.
 * For a faster loop against the dev server:
 *   PW_WEB_SERVER_COMMAND="npm run dev" npm run test:e2e
 * Or run against an already-running server (reuseExistingServer is on):
 *   npm run dev   (in one terminal)
 *   npm run test:e2e   (in another)
 *
 * Debugging: traces are retained on failure. Open one with:
 *   npx playwright show-trace test-results/<test-dir>/trace.zip
 * Or browse the full HTML report:
 *   npx playwright show-report
 */

const PORT = Number(process.env.PW_PORT ?? 3000);
const BASE_URL = process.env.PW_BASE_URL ?? `http://localhost:${PORT}`;

export default defineConfig({
  testDir: "./e2e",
  // Playwright specs use the .e2e.ts suffix so vitest (test:unit) never
  // collects them by accident.
  testMatch: /.*\.e2e\.ts/,
  timeout: 45_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"], ["html", { open: "never", outputFolder: "../playwright-report" }]],
  outputDir: "../test-results",
  use: {
    baseURL: BASE_URL,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } },
    },
    {
      // Mobile funnel gate (~390px) — every spec also runs here.
      name: "mobile",
      use: { ...devices["iPhone 12"] },
    },
  ],
  webServer: {
    command: process.env.PW_WEB_SERVER_COMMAND ?? "npm run build && npm run start",
    url: BASE_URL,
    timeout: 240_000,
    reuseExistingServer: true,
  },
});

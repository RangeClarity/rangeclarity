import { test } from "@playwright/test";

/**
 * Reference screenshots — captured as artifacts, NOT snapshot assertions
 * (no toHaveScreenshot, so nothing here is brittle). Each project (desktop
 * + mobile) produces its own set inside its per-test output directory:
 * test-results/<test-slug>/screens/<project>-<name>.png
 * (outputPath must stay INSIDE the per-test dir — Playwright rejects "../").
 */

const SHOTS: { name: string; path: string }[] = [
  { name: "home", path: "/" },
  { name: "beta", path: "/beta" },
];

for (const shot of SHOTS) {
  test(`screenshot: ${shot.name}`, async ({ page }, testInfo) => {
    await page.goto(shot.path);
    // Let fonts/late layout settle briefly; animations on the homepage run
    // once and settle on their final state.
    await page.waitForTimeout(1200);
    await page.screenshot({
      path: testInfo.outputPath(`screens/${testInfo.project.name}-${shot.name}.png`),
      fullPage: true,
    });
  });
}

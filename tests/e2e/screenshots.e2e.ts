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
    const path = testInfo.outputPath(`screens/${testInfo.project.name}-${shot.name}.png`);
    const isMobileProject = testInfo.project.name.toLowerCase().includes("mobile");

    if (isMobileProject) {
      const viewport = page.viewportSize();
      if (!viewport) {
        throw new Error("Mobile screenshot requires a viewport size.");
      }
      const documentHeight = await page.evaluate(() =>
        Math.max(document.documentElement.scrollHeight, document.body.scrollHeight),
      );

      await page.screenshot({
        path,
        clip: {
          x: 0,
          y: 0,
          width: viewport.width,
          height: Math.min(viewport.height * 3, documentHeight),
        },
      });
      return;
    }

    await page.screenshot({ path, fullPage: true });
  });
}

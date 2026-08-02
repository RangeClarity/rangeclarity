import { test, expect } from "@playwright/test";
import { bodyText, scanForbidden, HARD_FORBIDDEN, CLAIM_PATTERNS, horizontalOverflow } from "./utils";

test.describe("homepage smoke", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("loads with the core thesis and primary CTA", async ({ page }) => {
    await expect(
      page.getByRole("heading", { level: 1, name: /Most charts do\s*not deserve your\s*attention today/i }),
    ).toBeVisible();

    // Primary CTA (hero) — amber button linking into the beta funnel.
    const cta = page.getByRole("link", { name: /Start 7-Day Full Access|Get Beta Access/i }).first();
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute("href", /\/beta/);

    // Manual-access truth is visible above the fold copy block.
    await expect(page.getByText(/granted manually after payment confirmation/i).first()).toBeVisible();
  });

  test("contains no stale pricing/access copy", async ({ page }) => {
    const text = await bodyText(page);
    const hits = scanForbidden(text, HARD_FORBIDDEN, { allowNegated: false });
    expect(hits, JSON.stringify(hits, null, 2)).toHaveLength(0);
  });

  test("makes no un-negated trade/performance claims", async ({ page }) => {
    const text = await bodyText(page);
    const hits = scanForbidden(text, CLAIM_PATTERNS);
    expect(hits, JSON.stringify(hits, null, 2)).toHaveLength(0);
  });

  test("first viewport is not empty and does not overflow horizontally", async ({ page }) => {
    // Something meaningful must render within the initial viewport.
    await expect(page.getByRole("heading", { level: 1 })).toBeInViewport();
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(1);
  });
});

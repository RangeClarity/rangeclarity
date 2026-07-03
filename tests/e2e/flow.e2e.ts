import { test, expect } from "@playwright/test";

test.describe("homepage → beta CTA flow", () => {
  test("Get Beta Access lands on the beta access desk", async ({ page }) => {
    await page.goto("/");

    // Click the hero primary CTA (first visible "Get Beta Access").
    await page.getByRole("link", { name: /Get Beta Access/i }).first().click();
    await expect(page).toHaveURL(/\/beta/);

    // The access desk renders pricing paths and the intake form.
    await expect(page.getByText("$29.90").first()).toBeVisible();
    await expect(page.getByText("$49.90").first()).toBeVisible();
    const join = page.locator("#join");
    await join.scrollIntoViewIfNeeded();
    await expect(join).toBeVisible();
    await expect(page.getByRole("button", { name: /Request|Join the Free Preview/i })).toBeVisible();
  });

  test("See Free Preview lands on the Free Preview page", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: /See Free Preview/i }).first().click();
    await expect(page).toHaveURL(/\/beta\/free-access/);
    await expect(page.getByRole("button", { name: /Join the Free Preview/i })).toBeVisible();
  });
});

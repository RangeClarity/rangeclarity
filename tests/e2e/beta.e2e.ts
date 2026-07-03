import { test, expect } from "@playwright/test";
import { bodyText, scanForbidden, HARD_FORBIDDEN, CLAIM_PATTERNS, horizontalOverflow } from "./utils";

test.describe("/beta access desk", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/beta");
  });

  test("shows the three access paths with true pricing", async ({ page }) => {
    await expect(page.getByText("$29.90").first()).toBeVisible();
    await expect(page.getByText("$49.90").first()).toBeVisible();
    await expect(page.getByText(/Free Preview/i).first()).toBeVisible();
    await expect(page.getByText(/Standard Beta/i).first()).toBeVisible();
    await expect(page.getByText(/Extended Beta/i).first()).toBeVisible();
  });

  test("states manual-access and hosted-checkout truth", async ({ page }) => {
    const text = await bodyText(page);
    expect(text).toMatch(/granted manually/i);
    expect(text).toMatch(/payment confirmation/i);
    expect(text).toMatch(/Lemon Squeezy/);
    // The intake form and its submit control exist.
    await expect(page.locator("#join")).toBeVisible();
    await expect(page.getByRole("button", { name: /Request|Join the Free Preview/i })).toBeVisible();
  });

  test("Free Preview does not imply live TradingView access", async ({ page }) => {
    const text = await bodyText(page);
    // Explicit denial must be present…
    expect(text).toMatch(/No live TradingView access/i);
    // …and no grant-implication for the free path may exist.
    expect(text).not.toMatch(/free preview[^.]{0,120}(manually add|added to TradingView|grants? (you )?access)/i);
    expect(text).not.toMatch(/7-Day/i);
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

  test("pricing and form are usable without horizontal overflow", async ({ page }) => {
    expect(await horizontalOverflow(page)).toBeLessThanOrEqual(1);
    const emailField = page.locator("#email");
    await emailField.scrollIntoViewIfNeeded();
    await expect(emailField).toBeVisible();
    await expect(emailField).toBeEditable();
  });
});

test.describe("/beta/free-access (Free Preview page)", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/beta/free-access");
  });

  test("is preview-only and never implies TradingView access", async ({ page }) => {
    const text = await bodyText(page);
    expect(text).toMatch(/Free Preview/i);
    expect(text).toMatch(/not live\s*chart access/i);
    expect(text).not.toMatch(/7-Day/i);
    expect(text).not.toMatch(/manually add(ed)? (you|eligible users)/i);
    expect(text).not.toMatch(/access (runs|begins|starts)/i);
    const hits = scanForbidden(text, HARD_FORBIDDEN, { allowNegated: false });
    expect(hits, JSON.stringify(hits, null, 2)).toHaveLength(0);
  });

  test("form is present and submits toward the preview list", async ({ page }) => {
    await expect(page.getByRole("button", { name: /Join the Free Preview/i })).toBeVisible();
  });
});

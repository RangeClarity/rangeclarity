import { test, expect, type Page } from "@playwright/test";
import { horizontalOverflow, bodyText, scanForbidden, HARD_FORBIDDEN, CLAIM_PATTERNS } from "./utils";

/**
 * Targeted proof coverage for the isolated Attention Desk product proof route.
 * The route is server-rendered on demand; every spec here sets its own viewport
 * so it behaves identically under both the desktop and mobile Playwright
 * projects. This route is NOT connected to live markets — all evidence is
 * bounded historical fixture data.
 */

const ROUTE = "/product-lab/attention-desk-v1";
const ZERO = `${ROUTE}?scenario=zero`;

const DESKTOP = { width: 1440, height: 1024 };
const MOBILE = { width: 430, height: 932 };

async function waitReady(page: Page) {
  await expect(page.getByTestId("chart-canvas")).toHaveAttribute(
    "data-chart-ready",
    "true",
    { timeout: 20_000 },
  );
}

function visibleNext(page: Page) {
  return page.locator('button[aria-label="Next chart"]:visible').first();
}
function visiblePrev(page: Page) {
  return page.locator('button[aria-label="Previous chart"]:visible').first();
}

function collectErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    if (/favicon|Failed to load resource/i.test(text)) return;
    errors.push(text);
  });
  page.on("pageerror", (e) => errors.push(String(e)));
  return errors;
}

test("route renders with visible classification and noindex metadata", async ({ page }) => {
  const errors = collectErrors(page);
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);

  await expect(page.getByText(/PRODUCT PROOF/)).toBeVisible();
  await expect(page.getByText(/NOT A LIVE MARKET CONNECTION/)).toBeVisible();

  const robots = await page.locator('meta[name="robots"]').getAttribute("content");
  expect(robots).toMatch(/noindex/);
  expect(robots).toMatch(/nofollow/);

  await waitReady(page);
  expect(errors, `console/page errors: ${errors.join(" | ")}`).toEqual([]);
});

test("exactly one display-scale State for the selected chart", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);
  const state = page.getByTestId("gate-state");
  await expect(state).toHaveCount(1);
  await expect(state).toHaveText(/^(SKIP|WATCH|CLEAR)$/);
});

test("State and Missing Piece visible in the first mobile viewport", async ({ page }) => {
  await page.setViewportSize(MOBILE);
  await page.goto(ROUTE);
  await waitReady(page);

  const state = page.getByTestId("gate-state");
  const missing = page.getByTestId("gate-missing");
  await expect(state).toBeVisible();
  await expect(missing).toBeVisible();

  for (const loc of [state, missing]) {
    const box = await loc.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.y + box!.height).toBeLessThanOrEqual(MOBILE.height);
  }
});

test("chart is the largest surface (larger than the State Gate)", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);
  const chart = await page.getByTestId("chart-canvas").boundingBox();
  const gate = await page.getByTestId("state-gate").boundingBox();
  expect(chart).not.toBeNull();
  expect(gate).not.toBeNull();
  expect(chart!.width * chart!.height).toBeGreaterThan(gate!.width * gate!.height);
});

test("mobile chart begins high and holds a dominant share of the viewport", async ({ page }) => {
  await page.setViewportSize(MOBILE);
  await page.goto(ROUTE);
  await waitReady(page);
  const chart = await page.getByTestId("chart-canvas").boundingBox();
  expect(chart).not.toBeNull();
  expect(chart!.y / MOBILE.height).toBeLessThanOrEqual(0.46);
  expect(chart!.height / MOBILE.height).toBeGreaterThanOrEqual(0.34);
});

test("Session Result stays unchanged when the selected chart changes", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);
  const headline = page.getByTestId("dossier-session-headline");
  const before = await headline.textContent();
  await visibleNext(page).click();
  await visibleNext(page).click();
  expect(await headline.textContent()).toBe(before);
  expect(before).toMatch(/^\d+ of \d+ charts earned CLEAR$/);
});

test("Previous / Next changes all selected-chart fields together", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);

  const snapshot = async () => ({
    state: await page.getByTestId("gate-state").textContent(),
    missing: await page.getByTestId("gate-missing").textContent(),
    detail: await page.getByTestId("dossier-detail").textContent(),
    gateLabel: await page.getByTestId("state-gate").getAttribute("aria-label"),
  });

  const before = await snapshot();
  await visibleNext(page).click();
  await waitReady(page);
  const after = await snapshot();

  // The selected identity always changes; state/missing/detail move as a set.
  expect(after.gateLabel).not.toBe(before.gateLabel);
  expect(after.detail).not.toBe(before.detail);

  // Prev returns to the original chart.
  await visiblePrev(page).click();
  await waitReady(page);
  expect((await snapshot()).gateLabel).toBe(before.gateLabel);
});

test("Queue opens, Escape closes it, and focus returns to the trigger", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);

  const trigger = page.getByTestId("queue-trigger");
  await trigger.click();
  await expect(page.getByTestId("queue-panel")).toBeVisible();
  await expect(page.getByTestId("queue-layer")).toHaveAttribute("data-open", "true");

  await page.keyboard.press("Escape");
  await expect(page.getByTestId("queue-layer")).toHaveAttribute("data-open", "false");
  await expect(trigger).toBeFocused();
});

test("Queue selection transaction updates the chart and returns focus to the Gate", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);

  const beforeLabel = await page.getByTestId("state-gate").getAttribute("aria-label");
  await page.getByTestId("queue-trigger").click();
  await expect(page.getByTestId("queue-panel")).toBeVisible();

  await page.locator('[data-row-index="6"]').click();
  await expect(page.getByTestId("queue-layer")).toHaveAttribute("data-open", "false");
  await waitReady(page);

  const afterLabel = await page.getByTestId("state-gate").getAttribute("aria-label");
  expect(afterLabel).not.toBe(beforeLabel);
  await expect(page.getByTestId("state-gate")).toBeFocused();
});

test("mobile Queue bottom sheet opens and closes without obstructing the chart", async ({ page }) => {
  await page.setViewportSize(MOBILE);
  await page.goto(ROUTE);
  await waitReady(page);

  await page.getByTestId("queue-trigger").click();
  const panel = page.getByTestId("queue-panel");
  await expect(panel).toBeVisible();

  await page.keyboard.press("Escape");
  await expect(page.getByTestId("queue-layer")).toHaveAttribute("data-open", "false");
  // Chart remains present and unobstructed after closing.
  await expect(page.getByTestId("chart-canvas").locator("canvas").first()).toBeVisible();
});

test("no horizontal overflow across the required breakpoints", async ({ page }) => {
  await page.goto(ROUTE);
  await waitReady(page);
  for (const width of [1440, 1180, 900, 430, 390, 360]) {
    await page.setViewportSize({ width, height: 900 });
    await page.waitForTimeout(120);
    const overflow = await horizontalOverflow(page);
    expect(overflow, `overflow at ${width}px`).toBeLessThanOrEqual(1);
  }
});

test("primary touch targets meet 44x44", async ({ page }) => {
  await page.setViewportSize(MOBILE);
  await page.goto(ROUTE);
  await waitReady(page);
  const targets = [
    page.getByTestId("queue-trigger"),
    visibleNext(page),
    visiblePrev(page),
    page.getByRole("button", { name: /Why not higher/ }),
  ];
  for (const t of targets) {
    const box = await t.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.height).toBeGreaterThanOrEqual(44);
    expect(box!.width).toBeGreaterThanOrEqual(44);
  }
});

test("reduced-motion: evidence still resolves and selection works", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors = collectErrors(page);
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);
  const before = await page.getByTestId("state-gate").getAttribute("aria-label");
  await visibleNext(page).click();
  await waitReady(page);
  expect(await page.getByTestId("state-gate").getAttribute("aria-label")).not.toBe(before);
  expect(errors).toEqual([]);
});

test("chart renders a real canvas and no error state", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);
  await expect(page.getByTestId("chart-canvas").locator("canvas").first()).toBeVisible();
  await expect(page.getByText(/Chart evidence unavailable/)).toHaveCount(0);
});

test("zero-CLEAR scenario earns zero CLEAR and lands on a SKIP", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ZERO);
  await waitReady(page);
  await expect(page.getByTestId("dossier-session-headline")).toHaveText(
    "0 of 10 charts earned CLEAR",
  );
  await expect(page.getByTestId("gate-state")).toHaveText("SKIP");
});

test("doctrine: no forbidden pricing/claim copy leaks (rejection language allowed)", async ({ page }) => {
  await page.setViewportSize(DESKTOP);
  await page.goto(ROUTE);
  await waitReady(page);
  const text = await bodyText(page);
  expect(scanForbidden(text, HARD_FORBIDDEN, { allowNegated: false })).toEqual([]);
  expect(scanForbidden(text, CLAIM_PATTERNS)).toEqual([]);
});

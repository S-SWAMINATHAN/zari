import { expect, test } from "@playwright/test";

test("homepage has a working cinematic transition and complete editorial sections", async ({ page }) => {
  await page.goto("/", { waitUntil: "domcontentloaded" });
  await expect(page.getByTestId("cinematic-stage")).toBeVisible();
  await expect(page.getByRole("heading", { name: "The quiet drama of fabric." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Clothing and fabric, considered together." })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fabric in motion" })).toBeAttached();

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(horizontalOverflow).toBe(false);

  await page.getByRole("button", { name: "Next collection" }).click();
  await expect(page.getByTestId("cinematic-stage")).toHaveAttribute("data-active-index", "1", {
    timeout: 4_000,
  });

  await page.screenshot({
    path: `../.reanimate/stage5/${test.info().project.name}-homepage.png`,
    fullPage: true,
  });
});

test("animation lab exposes controls and fabric scene", async ({ page }) => {
  await page.goto("/animation-lab");
  await expect(page.getByText("Engineering lab")).toBeVisible();
  await expect(page.getByRole("heading", { name: "Fabric in motion" })).toBeVisible();

  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.getByTestId("cinematic-stage")).toHaveAttribute("data-active-index", "1", {
    timeout: 4_000,
  });

  await page.getByText("Rendering quality").scrollIntoViewIfNeeded();
  await page.getByRole("button", { name: "high", exact: true }).click();
  await expect(page.getByRole("button", { name: "high", exact: true })).toHaveClass(/active/);

  const horizontalOverflow = await page.evaluate(
    () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
  );
  expect(horizontalOverflow).toBe(false);

  await page.screenshot({
    path: `../.reanimate/stage5/${test.info().project.name}-animation-lab.png`,
    fullPage: true,
  });
});

test("keyboard and reduced-motion paths remain usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForFunction(() => Boolean(window.__ZARI_LAB));
  await page.keyboard.press("ArrowRight");
  await expect(page.getByTestId("cinematic-stage")).toHaveAttribute("data-active-index", "1");
  await expect(page.getByRole("tab", { name: "Fabric Stories" })).toHaveAttribute("aria-selected", "true");
});

test("major responsive widths have no horizontal overflow", async ({ page }) => {
  for (const viewport of [
    { width: 320, height: 568 },
    { width: 360, height: 640 },
    { width: 390, height: 844 },
    { width: 430, height: 932 },
    { width: 768, height: 1024 },
    { width: 844, height: 390 },
    { width: 1024, height: 768 },
    { width: 1440, height: 900 },
    { width: 1920, height: 1080 },
  ]) {
    await page.setViewportSize(viewport);
    await page.goto("/", { waitUntil: "domcontentloaded" });
    await expect(page.getByTestId("cinematic-stage")).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    );
    expect(overflow, `${viewport.width}x${viewport.height}`).toBe(false);
  }
});

test("deterministic lab interface is exposed", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByTestId("cinematic-stage")).toBeVisible();
  await page.waitForFunction(() => Boolean(window.__ZARI_LAB));
  await page.evaluate(() => window.__ZARI_LAB?.goTo(3));
  await expect(page.getByTestId("cinematic-stage")).toHaveAttribute("data-active-index", "3", {
    timeout: 4_000,
  });
});

import { expect, test } from "@playwright/test";

test("CoursePilot case study and return navigation", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('#work a[href="/projects/coursepilot"]')).toHaveCount(0);
  await page.goto("/projects/coursepilot");
  await expect(page).toHaveURL(/\/projects\/coursepilot$/);
  await expect(page).toHaveTitle(/CoursePilot case study/);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("CoursePilot");
  await expect(page.getByText("Sharing a course across instructors")).toBeVisible();
  await expect(page.getByRole("link", { name: /Visit CoursePilot/ })).toHaveAttribute("href", "https://cp.apmexitsolutions.com/");
  await page.evaluate(() => [...document.images].forEach((image) => image.loading = "eager"));
  await expect.poll(() => page.evaluate(() => [...document.images]
    .filter((image) => !image.naturalWidth).map((image) => image.currentSrc || image.src))).toEqual([]);
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.evaluate(() => Promise.all([...document.images].map((image) => image.decode())));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.screenshot({ path: `test-results/coursepilot-${width}.png`, fullPage: true });
  }
  await page.getByRole("link", { name: "Back to selected work" }).click();
  await expect(page).toHaveURL(/\/#work$/);
  expect((await page.goto("/projects/missing"))?.status()).toBe(404);
});

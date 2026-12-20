import { expect, test } from "@playwright/test";
import { profile } from "../content/profile";

for (const width of [360, 768, 1440]) {
  test(`static home at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await expect(page).toHaveTitle(profile.name);
    const heading = page.getByRole("heading", { level: 1 });
    await expect(heading).toHaveText(profile.headline.join(" "));
    await expect(heading.locator("em")).toHaveCSS("color", "rgb(66, 101, 59)");
    await expect(page.locator("#experience article")).toHaveCount(11);
    const career = page.locator("#experience");
    await expect(page.locator("#about + #work + #experience + #expertise + #education + #contact")).toHaveCount(1);
    await expect(career.locator("details")).not.toHaveAttribute("open");
    await career.locator("summary").click();
    const earlyRoles = career.locator("details article");
    await expect(earlyRoles).toHaveCount(6);
    const columns = await earlyRoles.evaluateAll((roles) =>
      new Set(roles.map((role) => role.getBoundingClientRect().left)).size
    );
    expect(columns).toBe(width >= 768 ? 2 : 1);
    const panel = await career.locator("details").boundingBox();
    expect(panel?.width).toBeCloseTo(Math.min(1200, width - 2 * Math.max(18, width * 0.0417)), 0);
    await expect(earlyRoles.first().locator("p").last()).toHaveCSS("font-size", "16px");
    await expect(earlyRoles.first().locator("p").last()).toHaveCSS("line-height", "26px");
    await career.screenshot({ path: `test-results/career-${width}.png` });
    await expect(page.locator("#work article")).toHaveCount(4);
    await expect(page.getByText("Send me an email")).toHaveAttribute("href", `mailto:${profile.email}`);
    await page.evaluate(() => [...document.images].forEach((image) => image.loading = "eager"));
    await page.waitForFunction(() => [...document.images].every((image) => image.naturalWidth > 0));
    const promos = page.locator("#work article:has(dl) img");
    await expect(promos).toHaveCount(3);
    const preview = page.getByRole("link", { name: "View full-size AI UI/UX Evaluator preview" });
    await expect(preview).toHaveAttribute("href", "/projects/ui-ux-evaluator.png");
    await expect(preview.locator("img")).toBeVisible();
    await expect(page.getByRole("heading", { name: "SENTRIX" })).toBeVisible();
    for (const promo of await promos.all()) {
      const ratio = await promo.evaluate((image: HTMLImageElement) => image.naturalWidth / image.naturalHeight);
      expect(ratio).toBeCloseTo(1672 / 941, 1);
    }
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(width);
    await page.screenshot({ path: `test-results/home-${width}.png`, fullPage: true });
    if (width < 1024) {
      await page.locator("nav summary").click();
      await expect(page.locator("nav details a:visible")).toHaveCount(5);
      await page.screenshot({ path: `test-results/menu-${width}.png` });
    }
  });
}

test.describe("navigation and disclosures", () => {
  test.use({ javaScriptEnabled: true, viewport: { width: 360, height: 800 } });
  test("menu dismisses outside and resets across breakpoints", async ({ page }) => {
    await page.goto("/");
    const toggle = page.locator("nav summary");
    const panel = page.locator("nav details");
    await toggle.click();
    await expect(toggle).toHaveAccessibleName("Close");
    await page.locator("figure").getByRole("img", { name: profile.name, exact: true }).click();
    await expect(panel).not.toHaveAttribute("open");
    await toggle.click();
    await page.keyboard.press("Shift+Tab");
    await expect(panel).not.toHaveAttribute("open");
    await toggle.click();
    await page.setViewportSize({ width: 1440, height: 900 });
    await expect(toggle).toBeHidden();
    await expect(panel).not.toHaveAttribute("open");
    await page.setViewportSize({ width: 768, height: 320 });
    await toggle.click();
    await page.getByRole("link", { name: "Contact", exact: true }).click();
    await expect(page).toHaveURL(/#contact$/);
  });
  test("keyboard navigation and mobile menu", async ({ page }) => {
    await page.goto("/");
    const menu = page.locator("nav summary");
    await menu.press("Enter");
    await page.keyboard.press("Tab");
    await expect(page.locator("nav details a").first()).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(page.locator("nav details")).not.toHaveAttribute("open");
    await menu.click();
    await page.getByRole("link", { name: "Experience", exact: true }).click();
    await expect(page).toHaveURL(/#experience$/);
    await expect(page.locator('nav a[href="#experience"][aria-current="location"]')).toHaveCount(2);
    await expect(page.locator("nav details")).not.toHaveAttribute("open");
    await expect(page.getByText("SyntaxLab")).toBeHidden();
    await page.locator("#experience summary").press("Enter");
    await expect(page.getByText("SyntaxLab")).toBeVisible();
    await page.locator("#experience summary").press("Space");
    await expect(page.getByText("SyntaxLab")).toBeHidden();
    const education = page.locator("#education");
    const training = education.locator("li:visible");
    await expect(training).toHaveCount(4);
    await expect(training.first()).toContainText("Introduction to Data Science with R Training");
    await expect(training.first()).not.toContainText("hours");
    await expect(education).toContainText("9 documented activities · 96 documented training hours");
    await expect(education.locator("article")).toHaveCount(2);
    await education.locator("summary").press("Enter");
    await expect(training).toHaveCount(9);
    await expect(training.filter({ hasText: "CHED RankEd" })).toHaveCount(1);
    await expect(page.getByText("Google DevFest 2023")).toBeVisible();
    await education.locator("summary").press("Space");
    await expect(training).toHaveCount(4);
    for (const link of await page.locator('a[href^="#"]').all()) {
      await expect(page.locator((await link.getAttribute("href"))!)).toHaveCount(1);
    }
  });
});

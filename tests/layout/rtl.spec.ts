// Right to left from 3.1 (step 8): Arabic and Urdu pages read right to left, never pan
// sideways, mirror the header (logo at the right, language menu at the left), and the
// white paper's contents list sits on the right, the start side (Darren, 7 December 2026).
// Runs only on a build with v31 on; until then these pages do not exist.
import { expect, test } from "../support/browser";
import { reached } from "../support/release";

test.skip(!reached("v31"), "Arabic and Urdu pages are built from v31");

const PAGES = ["", "features/", "pricing/", "download/", "support/", "privacy/", "roadmap/", "security/"];

for (const code of ["ar", "ur"]) {
  for (const path of PAGES)
    test(`${code}/${path}: right to left, no sideways panning`, async ({ page }) => {
      await page.goto(`/${code}/${path}`);
      await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
      const pans = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
      expect(pans, "the page pans sideways").toBe(false);
    });

  test(`${code}: the header is mirrored`, async ({ page }) => {
    await page.goto(`/${code}/`);
    const width = page.viewportSize()!.width;
    const logo = await page.locator("header a").first().boundingBox();
    const menu = await page.locator(".lang-switch summary").boundingBox();
    expect(logo!.x + logo!.width / 2, "the logo is on the right half").toBeGreaterThan(width / 2);
    expect(menu!.x + menu!.width / 2, "the language menu is on the left half").toBeLessThan(width / 2);
  });

  test(`${code}: the language menu opens on the start side`, async ({ page }) => {
    await page.goto(`/${code}/`);
    await page.locator(".lang-switch summary").click();
    const panel = await page.locator(".lang-switch .panel").boundingBox();
    expect(panel!.x + panel!.width, "the panel stays on screen").toBeLessThanOrEqual(page.viewportSize()!.width + 1);
    expect(panel!.x).toBeGreaterThanOrEqual(-1);
  });
}

test("ar: the white paper's contents list is on the right on a laptop screen", async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/ar/security/white-paper/");
  const contents = await page.locator(".contents").boundingBox();
  const text = await page.locator(".paper").first().boundingBox();
  expect(contents!.x, "contents to the right of the text").toBeGreaterThan(text!.x);
  expect(contents!.height, "the list fits the screen").toBeLessThanOrEqual(800);
});

test("ur: the Urdu font is loaded, and only on Urdu pages", async ({ page }) => {
  await page.goto("/ur/");
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(1);
  await page.goto("/ar/");
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(0);
});

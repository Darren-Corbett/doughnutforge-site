// The first-contact page /hello (src/views/HelloPage.astro), where a shared contact
// card links. Built once its own switch is on ("hello" in src/data/release.json;
// scripts/check-held-urls.mjs fails the build if it is built earlier). Unlisted:
// noindex, no hreflang, no page counter; the language menu keeps the reader on /hello.
import { expect, test } from "../support/browser";
import { reached, uiNow } from "../support/release";

test.skip(!reached("hello"), "/hello is built once its switch is on");

for (const [code, path] of [
  ["en", "/hello/"],
  ["de", "/de/hello/"],
  ["ja", "/ja/hello/"],
] as const) {
  test(`hello (${code}): what the app is, who sent the card, what to do next, and the store buttons`, async ({ page }) => {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveText(await uiNow(code, "hello.title"));
    await expect(page.locator(".page-hero")).toContainText(await uiNow(code, "home.lead"));
    await expect(page.locator("main")).toContainText(await uiNow(code, "hello.card"));
    await expect(page.locator("main h2")).toHaveText(await uiNow(code, "hello.next"));
    await expect(page.locator('main .card[data-platform="ios"] a').first()).toBeVisible();
    await expect(page.locator("main")).toContainText(await uiNow(code, "download.availability"));
  });
}

test("hello: unlisted, with no page counter and no hreflang", async ({ page }) => {
  await page.goto("/hello/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  await expect(page.locator("link[hreflang]")).toHaveCount(0);
  await expect(page.locator("script[data-counter]")).toHaveCount(0);
});

test("hello: the language menu keeps the reader on /hello", async ({ page }) => {
  await page.goto("/hello/");
  await expect(page.locator('.lang-switch .panel a[hreflang="de"]')).toHaveAttribute("href", "/de/hello/");
});

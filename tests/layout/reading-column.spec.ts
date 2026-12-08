// The long reading pages on wide screens (owner, 2 December 2026). From 1024px a blog
// post's title, date and text share one centred 720px column, with the text straight on
// the page in 18px. From 1200px the white paper adds a sticky "On this page" list beside
// the text, centred together, that marks the section being read. The other long text
// pages that had a card (stats, privacy, legal, and the answered questions and known
// issues) read the same way from 1024px, their tables filling the column (owner,
// 8 December 2026). Phones and tablets keep their layout.
import { type Page } from "@playwright/test";
import { readFileSync } from "node:fs";
import { siteLanguages } from "../../src/i18n/site-languages";
import { expect, test } from "../support/browser";
import { reached } from "../support/release";

const POST = "/blog/whats-new-in-doughnut-forge-3-0/";
const PAPERS = ["/security/white-paper/", "/de/security/white-paper/"];
const WIDE = [1280, 1440];

const rect = async (page: Page, selector: string) => {
  const box = await page.locator(selector).first().boundingBox();
  if (!box) throw new Error(`${selector} is not shown`);
  return { left: Math.round(box.x), width: Math.round(box.width), right: Math.round(box.x + box.width), top: Math.round(box.y) };
};
const open = async (page: Page, path: string, width: number) => {
  await page.setViewportSize({ width, height: 900 });
  await page.goto(path);
};
const style = (page: Page, selector: string, property: string) =>
  page.locator(selector).first().evaluate((el, p) => getComputedStyle(el).getPropertyValue(p), property);

for (const width of WIDE) {
  test(`blog post at ${width}px: title and text in one centred 720px column, no card`, async ({ page }) => {
    await open(page, POST, width);
    const text = await rect(page, ".prose");
    expect(text.width).toBe(720);
    expect(Math.abs(text.left - (width - text.right))).toBeLessThanOrEqual(2);
    expect((await rect(page, "h1")).left).toBe(text.left);
    expect((await rect(page, ".byline")).left).toBe(text.left);
    expect(await style(page, ".prose", "border-top-width")).toBe("0px");
    expect(await style(page, ".prose", "background-color")).toBe("rgba(0, 0, 0, 0)");
    expect(await style(page, ".prose p", "font-size")).toBe("18px");
    expect(parseFloat(await style(page, ".prose p", "line-height"))).toBeCloseTo(18 * 1.7, 0);
    expect((await rect(page, ".cta")).width).toBe(720);
  });
}

test("blog post on phone and tablet: the layout of before", async ({ page }) => {
  await open(page, POST, 360);
  expect(await rect(page, ".prose")).toMatchObject({ left: 16, width: 328 });
  expect(await style(page, ".prose p", "font-size")).toBe("17px");
  await open(page, POST, 768);
  expect(await rect(page, ".prose")).toMatchObject({ left: 24, width: 672 });
  expect(await style(page, ".prose", "border-top-width")).toBe("2px");
});

// The issue pages exist only when a list has an issue (src/data/issues.json, or ISSUES_FILE)
type Item = { slug: string };
const issues = JSON.parse(readFileSync(process.env.ISSUES_FILE ?? new URL("../../src/data/issues.json", import.meta.url).pathname, "utf8")) as Record<"answered" | "known", Item[]>;
const ISSUE_PAGES = (
  [
    ["answered", "/support/answered/"],
    ["known", "/support/known-issues/"],
  ] as const
).flatMap(([list, path]) => (issues[list].length ? [path, `${path}${issues[list][0]!.slug}/`] : []));
// The pages that had a card on every width ("always") keep it on phones; the others ("wide") had none there
const CARD_ON_PHONES = new Set(ISSUE_PAGES);
const READING_PAGES = ["/stats/", "/privacy/", "/legal/", "/de/privacy/", ...ISSUE_PAGES];

for (const path of READING_PAGES) {
  for (const width of WIDE) {
    test(`${path} at ${width}px: title and text in one centred 720px column, no card`, async ({ page }) => {
      await open(page, path, width);
      const text = await rect(page, ".prose");
      expect(text.width).toBe(720);
      expect(Math.abs(text.left - (width - text.right))).toBeLessThanOrEqual(2);
      expect((await rect(page, "h1")).left).toBe(text.left);
      expect(await style(page, ".prose", "border-top-width")).toBe("0px");
      expect(await style(page, ".prose", "background-color")).toBe("rgba(0, 0, 0, 0)");
      expect(await style(page, ".prose p", "font-size")).toBe("18px");
    });
  }

  test(`${path} on phone and tablet: the layout of before`, async ({ page }) => {
    const card = CARD_ON_PHONES.has(path);
    await open(page, path, 360);
    expect(await style(page, ".prose", "border-top-width")).toBe(card ? "2px" : "0px");
    expect(await style(page, ".prose p", "font-size")).toBe("17px");
    expect(await rect(page, ".prose")).toMatchObject({ left: 16, width: 328 });
    await open(page, path, 768);
    expect(await rect(page, ".prose")).toMatchObject({ left: 24, width: 672 });
    expect(await style(page, ".prose", "border-top-width")).toBe("2px");
  });
}

// The stats tables fill the text column, as the white paper's do (shown once the numbers load)
test("/stats/ at 1280px: the tables fill the text column", async ({ page }) => {
  await open(page, "/stats/", 1280);
  await page.locator("section.numbers").evaluateAll((all) => all.forEach((s) => s.removeAttribute("hidden")));
  const text = await rect(page, ".prose");
  const tables = await page.locator("table.totals").evaluateAll((all) =>
    all.map((t) => {
      const b = t.getBoundingClientRect();
      return { left: Math.round(b.left), right: Math.round(b.right) };
    }),
  );
  expect(tables.length).toBeGreaterThan(0);
  for (const table of tables) expect(table).toEqual({ left: text.left, right: text.right });
});

test.describe("white paper", () => {
  // The paper is published once every store sells 3.0
  test.skip(!reached("all3"), "the white paper is published once every store sells 3.0");

  for (const path of PAPERS) {
    for (const width of WIDE) {
      test(`${path} at ${width}px: contents list beside a 720px text column, centred together`, async ({ page }) => {
        await open(page, path, width);
        const list = await rect(page, "nav.contents");
        const text = await rect(page, ".paper .prose");
        expect(list.width).toBe(240);
        expect(text.width).toBe(720);
        expect(text.left - list.right).toBe(48);
        expect(Math.abs(list.left - (width - text.right))).toBeLessThanOrEqual(2);
        expect((await rect(page, "h1")).left).toBe(list.left);
        expect((await rect(page, ".pdf a")).left).toBe(text.left);
        expect(await style(page, ".paper .prose", "border-top-width")).toBe("0px");
        expect(await style(page, ".paper .prose p", "font-size")).toBe("18px");
        // One link per section of the paper
        const sections = await page.locator(".paper h2[id]").count();
        await expect(page.locator("nav.contents a")).toHaveCount(sections);
      });
    }

    test(`${path}: the list stays in view and marks the section being read`, async ({ page }) => {
      await open(page, path, 1280);
      const fifth = page.locator(".paper h2[id]").nth(4);
      const id = await fifth.getAttribute("id");
      await fifth.evaluate((h) => h.scrollIntoView({ behavior: "instant" }));
      await expect(page.locator(`nav.contents a[href="#${id}"]`)).toHaveAttribute("aria-current", "location");
      await expect(page.locator("nav.contents a[aria-current]")).toHaveCount(1);
      expect((await rect(page, "nav.contents")).top).toBe(24);
    });

    test(`${path}: code blocks keep space above and below on wide screens`, async ({ page }) => {
      await open(page, path, 1280);
      const gaps = await page.locator(".paper pre").first().evaluate((pre) => {
        const box = pre.getBoundingClientRect();
        return {
          above: box.top - pre.previousElementSibling!.getBoundingClientRect().bottom,
          below: pre.nextElementSibling!.getBoundingClientRect().top - box.bottom,
        };
      });
      expect(gaps.above).toBeGreaterThanOrEqual(16);
      expect(gaps.below).toBeGreaterThanOrEqual(16);
    });

    test(`${path} on phone and tablet: no contents list, the layout of before`, async ({ page }) => {
      await open(page, path, 360);
      await expect(page.locator("nav.contents")).toBeHidden();
      expect(await rect(page, ".paper .prose")).toMatchObject({ left: 16, width: 328 });
      await open(page, path, 768);
      await expect(page.locator("nav.contents")).toBeHidden();
      expect(await rect(page, ".paper .prose")).toMatchObject({ left: 24, width: 672 });
      expect(await style(page, ".paper .prose", "border-top-width")).toBe("2px");
    });
  }

  // Tables fill the text column on wide screens, and none runs past it, in any language
  for (const lang of siteLanguages) {
    const path = lang.code === "en" ? "/security/white-paper/" : `/${lang.path}/security/white-paper/`;
    test(`${path}: tables fill the text column at 1280px`, async ({ page }) => {
      await open(page, path, 1280);
      const text = await rect(page, ".paper .prose");
      const tables = await page.locator(".paper table").evaluateAll((all) =>
        all.map((t) => {
          const b = t.getBoundingClientRect();
          return { left: Math.round(b.left), right: Math.round(b.right) };
        }),
      );
      expect(tables.length).toBeGreaterThan(0);
      for (const table of tables) expect(table).toEqual({ left: text.left, right: text.right });
    });
  }
});

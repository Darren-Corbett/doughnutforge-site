// The white paper page (src/views/WhitePaperPage.astro): one h1, an overview
// first, each "How this is checked" note folded away, and a PDF of the same text
// to download, served from this site.
import { existsSync, readdirSync } from "node:fs";
import languageData from "../../src/i18n/languages.json" with { type: "json" };
import { expect, test } from "../support/browser";
import { each } from "../support/each";
import { reached } from "../support/release";

// The paper is published once every store sells 3.0 (tests/layout/release-stages.spec.ts
// checks it is absent before then)
test.skip(!reached("all3"), "the white paper is published once every store sells 3.0");

test("white paper: overview first, notes folded away, PDF from this site", async ({ page }) => {
  await page.goto("/security/white-paper/");
  await expect(page.locator("h1")).toHaveCount(1);
  await expect(page.locator("main h2").first()).toHaveText("Overview");
  const notes = page.locator("main details.checked");
  expect(await notes.count()).toBeGreaterThan(5);
  for (const note of await each(notes)) expect(await note.getAttribute("open")).toBeNull();
  await expect(notes.first().locator("summary")).toHaveText("How this is checked");
  const pdf = page.locator('a[href="/security/white-paper/doughnut-forge-white-paper-en.pdf"]');
  await expect(pdf).toHaveCount(1);
  const res = await page.request.get("/security/white-paper/doughnut-forge-white-paper-en.pdf");
  expect(res.status()).toBe(200);
  expect(res.headers()["content-type"]).toBe("application/pdf");
});

test("white paper: opening a note shows how that section is checked", async ({ page }) => {
  await page.goto("/security/white-paper/");
  const note = page.locator("main details.checked").first();
  await note.locator("summary").click();
  await expect(note).toHaveAttribute("open", "");
  await expect(note.locator("p").first()).toBeVisible();
});

// Line-break markup (src/middleware.ts) is HTML, so it must never reach SVG text:
// a <span> there pushes the labels out of the drawing
test("white paper: diagram labels stay inside the drawing", async ({ page }) => {
  await page.goto("/security/white-paper/");
  const svg = page.locator("figure.diagram svg").first();
  await expect(svg.locator("span")).toHaveCount(0);
  await expect(svg.locator("text").first()).toHaveText("24 recovery words");
  const box = (await svg.boundingBox())!;
  for (const rect of await each(svg.locator("rect"))) {
    const r = (await rect.boundingBox())!;
    expect(r.y + r.height, "box inside the drawing").toBeLessThanOrEqual(box.y + box.height + 1);
  }
});

// At 320px too: a long code word (the 32-character contact-code alphabet in
// section 6) may wrap at any character (owner, 19 November 2026)
for (const width of [320, 360])
  test(`white paper: no sideways scrolling on a ${width}px phone`, async ({ page }) => {
    await page.setViewportSize({ width, height: 800 });
    await page.goto("/security/white-paper/");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
  });

// Every language links to the white paper from the footer, Security and
// Technical details: to its own translation once there is one, otherwise to the
// English paper, marked as English (hreflang), as the footer does for the blog
const languages = languageData.languages.filter((l) => !process.env.LANGS || process.env.LANGS.split(",").includes(l.path));
const texts = "src/content/white-paper";
const translated = new Set(existsSync(texts) ? readdirSync(texts).map((f) => f.replace(/\.md$/, "")) : []);
for (const lang of languages)
  test(`white paper linked from footer, Security and Technical details ${lang.code}`, async ({ page }) => {
    const base = lang.code === "en" ? "" : `/${lang.path}`;
    const own = translated.has(lang.code);
    const href = `${own ? base : ""}/security/white-paper/`;
    for (const path of ["/security/", "/security/technical-details/"]) {
      await page.goto(`${base}${path}`);
      const links = page.locator(`main a[href="${href}"], footer a[href="${href}"]`);
      expect(await links.count(), `${path}: links to ${href}`).toBeGreaterThanOrEqual(2);
      for (const link of await each(links)) {
        await expect(link).toHaveText(/\S/);
        if (!own) await expect(link).toHaveAttribute("hreflang", "en");
      }
    }
  });

// Each translation says the English paper is the reference, and links to it
// US English is English with US spelling, not a translation: no reference line (owner, 27 November 2026)
for (const lang of languages.filter((l) => l.code !== "en" && l.code !== "en-US" && translated.has(l.code)))
  test(`white paper ${lang.code}: names the English version as the reference`, async ({ page }) => {
    await page.goto(`/${lang.path}/security/white-paper/`);
    const note = page.locator("main .reference");
    await expect(note).toHaveCount(1);
    await expect(note.locator('a[href="/security/white-paper/"][hreflang="en"]')).toHaveText("English");
  });

// A wide table that scrolls sideways can be reached by keyboard, from its own script file;
// a table that fits gets no extra stop (owner, 27 November 2026)
test("white paper: a table or diagram that scrolls is focusable, one that fits is not", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto("/security/white-paper/");
  await expect(page.locator("script:not([src])", { hasText: "tabIndex" })).toHaveCount(0);
  // Diagrams scroll sideways in their own box on a phone too
  for (const selector of ["main .paper table", "main .paper figure.diagram"]) {
    const boxes = await page.locator(selector).evaluateAll((ts) =>
      ts.map((t) => ({ scrolls: t.scrollWidth > t.clientWidth, tabindex: t.getAttribute("tabindex") })),
    );
    expect(boxes.some((t) => t.scrolls), `some ${selector} scrolls at 320px`).toBe(true);
    for (const t of boxes) expect(t.tabindex, `${selector} ${JSON.stringify(t)}`).toBe(t.scrolls ? "0" : null);
  }
});

test("white paper en: no reference note on the English paper itself", async ({ page }) => {
  await page.goto("/security/white-paper/");
  await expect(page.locator("main .reference")).toHaveCount(0);
});

// Every language with a paper text gets its page, including the codes with a
// capital letter (en-US, es-MX, pt-BR, zh-CN, zh-TW): Astro lowercases content
// ids unless told not to, and the page then finds no text (found 19 November 2026)
test("white paper: every language's page builds", async ({ request }) => {
  const codes = [...translated];
  expect(codes.length, "paper texts").toBeGreaterThan(1);
  for (const code of codes) {
    const lang = languageData.languages.find((l) => l.code === code);
    expect(lang, `${code} is a site language`).toBeTruthy();
    const path = code === "en" ? "/security/white-paper/" : `/${lang!.path}/security/white-paper/`;
    expect((await request.get(path)).status(), path).toBe(200);
  }
});

// Social preview images and PDFs in Arabic, Hebrew, Persian and Urdu (from 3.1, step 8):
// build-fonts/ holds Noto Sans Arabic, Noto Sans Hebrew and the app's Noto Nastaliq Urdu,
// each with its licence, and every title character is in its font
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url).pathname;
const og = async () => (await import(`${root}scripts/og-fonts.mjs`)) as {
  loadFonts: (dir?: string) => Map<string, unknown>;
  familiesFor: (lang: string) => string[];
  missingGlyphs: (fonts: Map<string, unknown>, families: string[], text: string) => string[];
};

test("the three right-to-left build fonts and their licences", async () => {
  for (const f of ["OFL-NotoSansArabic.txt", "OFL-NotoSansHebrew.txt", "OFL-NotoNastaliqUrdu.txt"])
    expect(readFileSync(`${root}build-fonts/${f}`, "utf8"), f).toContain("Open Font License");
  const { familiesFor } = await og();
  expect(familiesFor("ar")[0]).toBe("Noto Sans Arabic");
  expect(familiesFor("fa")[0]).toBe("Noto Sans Arabic");
  expect(familiesFor("he")[0]).toBe("Noto Sans Hebrew");
  expect(familiesFor("ur")[0]).toBe("Noto Nastaliq Urdu");
});

for (const code of ["ar", "he", "fa", "ur"])
  test(`${code}: every character of its page titles is in its build fonts`, async () => {
    const { loadFonts, familiesFor, missingGlyphs } = await og();
    const ui = (await import(`${root}src/i18n/ui/${code}.ts`)).default as Record<string, string>;
    const titles = Object.entries(ui).filter(([k]) => /title$/.test(k)).map(([, v]) => v).join(" ");
    expect(missingGlyphs(loadFonts(), familiesFor(code), titles)).toEqual([]);
  });

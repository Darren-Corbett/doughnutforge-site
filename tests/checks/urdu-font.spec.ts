// Urdu pages (from 3.1) use the app's own font, Noto Nastaliq Urdu (step 8): self-hosted,
// cut down to the characters the Urdu pages use (scripts/make-urdu-font.mjs), with its OFL
// licence, loaded on Urdu pages only, with a taller line height for Nastaliq
import { expect, test } from "@playwright/test";
import { existsSync, readFileSync, statSync } from "node:fs";

const root = new URL("../../", import.meta.url).pathname;
const FONT = `${root}src/assets/fonts/noto-nastaliq-urdu-subset.ttf`;

test("the cut-down Urdu font and its licence are in the repo", () => {
  expect(existsSync(FONT)).toBe(true);
  expect(statSync(FONT).size).toBeLessThan(280_000);
  expect(readFileSync(`${root}public/fonts/OFL-NotoNastaliqUrdu.txt`, "utf8")).toContain("SIL OPEN FONT LICENSE");
});

test("it draws every character of the Urdu strings", async () => {
  const { loadFonts, missingGlyphs } = await import(`${root}scripts/og-fonts.mjs`);
  const fonts = loadFonts(`${root}src/assets/fonts`);
  const ui = (await import(`${root}src/i18n/ui/ur.ts`)).default as Record<string, string>;
  // Latin letters, digits and ASCII signs (%, @) fall back to the system font
  const text = Object.values(ui).join(" ").replace(/[\x00-\x7F]/g, "");
  expect(missingGlyphs(fonts, ["Noto Nastaliq Urdu"], text)).toEqual([]);
});

test("only Urdu pages load it, with a taller line height", () => {
  const base = readFileSync(`${root}src/layouts/Base.astro`, "utf8");
  expect(base).toMatch(/lang\.code === "ur"/);
  expect(base).toContain("Noto Nastaliq Urdu");
  expect(base).toMatch(/line-height:\s*2/);
});

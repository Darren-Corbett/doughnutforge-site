// Every language the site can build, held ones included, has every app screenshot:
// its own, or the language named for it in src/data/screen-fallback.json. Without one,
// the build stops on the first page that shows the missing screen.
import { expect, test } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";
import languageData from "../../src/i18n/languages.json" with { type: "json" };

const root = new URL("../../", import.meta.url).pathname;
const shots = `${root}src/assets/app/v2`;
// The screens the pages show (the Screen type in src/data/screens.ts)
const screens = ["iphone-files-dark", "iphone-text-dark", "iphone-identity-dark", "iphone-encrypt-light", "iphone-progress-light", "ipad-files-light"].map((n) => `${n}.webp`);

test("every site language has every app screenshot, its own or a named fallback", () => {
  const fallbackFile = `${root}src/data/screen-fallback.json`;
  expect(existsSync(fallbackFile), "src/data/screen-fallback.json").toBe(true);
  const fallback: Record<string, string> = JSON.parse(readFileSync(fallbackFile, "utf8"));
  for (const { code } of languageData.languages) {
    const folder = fallback[code] ?? code;
    for (const file of screens) expect(existsSync(`${shots}/${folder}/${file}`), `${code}: ${folder}/${file}`).toBe(true);
  }
});

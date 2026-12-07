// Store copy for the four 3.1 languages (Darren, 7 December 2026): they have no Mac
// listing (phone only), so Arabic, Hebrew and Urdu take theirs from the App Store
// listing and Persian from Google Play (the App Store has no Persian)
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url).pathname;
const store = (code: string) => JSON.parse(readFileSync(`${root}src/i18n/store/${code}.json`, "utf8"));

for (const [code, source] of [
  ["ar", "fastlane/metadata/ios/ar-SA"],
  ["he", "fastlane/metadata/ios/he"],
  ["ur", "fastlane/metadata/ios/ur-PK"],
  ["fa", "fastlane/metadata/android/fa"],
] as const)
  test(`${code}: store copy from ${source}`, () => {
    const s = store(code);
    expect(s._source).toContain(source);
    expect(s.mac.parts.headline.trim()).not.toBe("");
    expect(s.mac.parts.never.trim()).not.toBe("");
    expect(s.mac.closing.trim()).not.toBe("");
    expect(s.mac.features.length).toBe(8);
    expect(s.ios.features.length).toBe(8);
  });

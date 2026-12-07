// Right to left from 3.1 (step 8): the home page's sample animation uses logical
// sides, so in Arabic, Hebrew, Persian and Urdu the scan line sweeps from the
// start of the line and the text hides and appears in the same direction.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const home = readFileSync(new URL("../../src/views/HomePage.astro", import.meta.url), "utf8");
const style = home.slice(home.indexOf("<style"));

test("the home page's styles use no physical left or right position", () => {
  expect(style).not.toMatch(/(?<![-\w])(left|right)\s*:/);
  expect(style).toMatch(/inset-inline-start:\s*0/);
});

test("right to left mirrors the sample's hide and show animations", () => {
  expect(style).toMatch(/@keyframes hide-plain-rtl/);
  expect(style).toMatch(/@keyframes show-cipher-rtl/);
  expect(style).toMatch(/\[dir="rtl"\][^{]*\.layer-plain[^{]*\{\s*animation-name:\s*hide-plain-rtl/);
  expect(style).toMatch(/\[dir="rtl"\][^{]*\.layer-cipher[^{]*\{\s*animation-name:\s*show-cipher-rtl/);
});

// Inside right-to-left text, code, file names, keys, versions and code blocks stay
// left to right and are kept apart from the text around them (step 8); in
// left-to-right pages the rule changes nothing
test("code and code blocks stay left to right, isolated, on every page", () => {
  const css = readFileSync(new URL("../../src/styles/global.css", import.meta.url), "utf8");
  expect(css).toMatch(/:where\(code, kbd, samp, pre\)\s*\{[^}]*direction:\s*ltr;[^}]*unicode-bidi:\s*isolate;/);
});

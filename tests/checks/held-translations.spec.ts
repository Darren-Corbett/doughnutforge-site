// Which unstamped translations fail the deploy (scripts/translation-sources.mjs,
// used by check-translations.mjs --strict). A line held back by a switch that is
// still off ("v31" or "hello" in src/data/release.json, through src/i18n/gated.ts)
// is shown nowhere yet, so it may wait for its review; the moment its switch is
// on, it must be stamped or the deploy fails (Darren, 7 December 2026).
import { expect, test } from "@playwright/test";

const root = new URL("../../", import.meta.url).pathname;
const load = async () => (await import(`${root}scripts/translation-sources.mjs`)) as { blocksDeploy: (key: string, gated: Record<string, string>, release: Record<string, unknown>) => boolean };

const gated = { "hello.title": "hello", "roadmap.v31.text": "v31", "faq.webview.a": "android" };

test("a line whose switch is off does not block the deploy", async () => {
  const { blocksDeploy } = await load();
  expect(blocksDeploy("hello.title", gated, { v31: false, hello: false })).toBe(false);
  expect(blocksDeploy("roadmap.v31.text", gated, { v31: false, hello: true })).toBe(false);
});

test("the moment its switch is on, the line blocks the deploy until it is stamped", async () => {
  const { blocksDeploy } = await load();
  expect(blocksDeploy("hello.title", gated, { v31: false, hello: true })).toBe(true);
  expect(blocksDeploy("roadmap.v31.text", gated, { v31: true, hello: false })).toBe(true);
});

test("a line that is not held back, or held by a stage that is not a switch, always blocks", async () => {
  const { blocksDeploy } = await load();
  expect(blocksDeploy("home.lead", gated, { v31: false, hello: false })).toBe(true);
  expect(blocksDeploy("faq.webview.a", gated, { v31: false, hello: false, androidOnSale: true })).toBe(true);
});

test("a switch missing from release.json counts as on", async () => {
  const { blocksDeploy } = await load();
  expect(blocksDeploy("hello.title", gated, { v31: false })).toBe(true);
});

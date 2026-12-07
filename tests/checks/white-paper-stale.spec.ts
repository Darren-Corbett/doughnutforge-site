// scripts/white-paper-stale.mjs (step 10a): the 3.1 white paper is translated off
// the repo, section by section. Each translated section records the fingerprint of
// the English it was made from; when the English changes, the script lists which
// sections are stale in which language, and which are not translated yet.
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const root = new URL("../../", import.meta.url).pathname;
const run = promisify(execFile);
const fp = (s: string) => createHash("sha256").update(s.trim(), "utf8").digest("hex").slice(0, 12);

const A = "## 1. First\n\nOne.";
const B = "## 2. Second\n\nTwo.";

const folder = (en: string, translations: Record<string, string>) => {
  const dir = mkdtempSync(join(tmpdir(), "wp31-"));
  mkdirSync(join(dir, "en"), { recursive: true });
  writeFileSync(join(dir, "en", "white-paper.md"), en);
  for (const [lang, text] of Object.entries(translations)) {
    mkdirSync(join(dir, lang), { recursive: true });
    writeFileSync(join(dir, lang, "white-paper.md"), text);
  }
  return dir;
};

const stale = async (dir: string) => (await run(process.execPath, [`${root}scripts/white-paper-stale.mjs`, dir])).stdout;

test("lists a section as stale when its English changed since it was translated, and one with no translation as missing", async () => {
  const de = `## 1. Erste\n<!-- source: ${fp(A)} -->\n\nEins.`;
  const out = await stale(folder(`${A}\n\n${B.replace("Two.", "Two, changed.")}`, { de: `${de}\n\n## 2. Zweite\n<!-- source: ${fp(B)} -->\n\nZwei.` , fr: `## 1. Premier\n<!-- source: ${fp(A)} -->\n\nUn.` }));
  expect(out).toContain("de: stale: 2. Second");
  expect(out).toContain("fr: not translated: 2. Second");
  expect(out).not.toContain("1. First");
});

test("reports nothing to do when every section matches its English", async () => {
  const out = await stale(folder(`${A}\n\n${B}`, { de: `## 1. Erste\n<!-- source: ${fp(A)} -->\n\nEins.\n\n## 2. Zweite\n<!-- source: ${fp(B)} -->\n\nZwei.` }));
  expect(out).toContain("de: up to date");
});

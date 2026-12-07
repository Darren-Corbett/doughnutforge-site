// scripts/check-production-files.mjs on a small built site of its own: every
// page carries the build's ID (a build-id meta), /build.json holds the same ID,
// and that ID is the hash of the built site's content (scripts/build-id.mjs), so
// an open tab can tell it is out of date (src/components/FreshCheck.astro).
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";
import { reached } from "../support/release";

const root = new URL("../../", import.meta.url).pathname;
const run = promisify(execFile);
const PLACEHOLDER = "__BUILD_ID__";

const exec = async (script: string, dist: string, extra: string[] = []) => {
  try {
    const { stdout, stderr } = await run(process.execPath, [`${root}scripts/${script}`, "--dist", dist, ...extra]);
    return { code: 0, output: stdout + stderr };
  } catch (e) {
    const err = e as { code?: number; stdout?: string; stderr?: string };
    return { code: err.code ?? 1, output: `${err.stdout ?? ""}${err.stderr ?? ""}` };
  }
};

const COUNT_PAGES = JSON.stringify({ pages: { "/": "en" }, stores: ["app-store"] });

/** A fake dist with the production files and a home page carrying the placeholder ID, stamped unless told not to */
const site = async ({ stamped = true, countPages = COUNT_PAGES as string | null, paper = true } = {}) => {
  const dist = mkdtempSync(join(tmpdir(), "dist-"));
  mkdirSync(join(dist, ".well-known"));
  copyFileSync(`${root}public/.well-known/apple-app-site-association`, join(dist, ".well-known/apple-app-site-association"));
  copyFileSync(`${root}public/.well-known/security.txt`, join(dist, ".well-known/security.txt"));
  copyFileSync(`${root}public/CNAME`, join(dist, "CNAME"));
  writeFileSync(join(dist, ".nojekyll"), "");
  if (countPages !== null) writeFileSync(join(dist, "count-pages.json"), countPages);
  writeFileSync(join(dist, "index.html"), `<!doctype html><html><head><meta name="build-id" content="${PLACEHOLDER}"></head><body></body></html>`);
  // security.txt names the white paper once it is published, so the site has its page
  if (paper && readFileSync(`${root}public/.well-known/security.txt`, "utf8").includes("security/white-paper")) {
    mkdirSync(join(dist, "security/white-paper"), { recursive: true });
    writeFileSync(join(dist, "security/white-paper/index.html"), `<!doctype html><html><head><meta name="build-id" content="${PLACEHOLDER}"></head><body></body></html>`);
  }
  if (stamped) expect((await exec("build-id.mjs", dist)).code).toBe(0);
  return dist;
};
const check = (dist: string) => exec("check-production-files.mjs", dist);
const read = (dist: string, file: string) => readFileSync(join(dist, file), "utf8");

test("passes when build.json and the home page carry the content ID", async () => {
  const result = await check(await site());
  expect(result.output).toContain("build ID");
  expect(result.code).toBe(0);
});

test("fails when build.json is missing", async () => {
  const result = await check(await site({ stamped: false }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("build.json");
});

test("fails when a page still has the placeholder", async () => {
  const dist = await site();
  writeFileSync(join(dist, "other.html"), `<meta name="build-id" content="${PLACEHOLDER}">`);
  const result = await check(dist);
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("other.html");
});

test("fails when the home page has no build ID", async () => {
  const dist = await site();
  writeFileSync(join(dist, "index.html"), "<!doctype html><html><head></head><body></body></html>");
  const result = await check(dist);
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("build-id");
});

// The page counter (analytics-worker/) counts only the pages this file lists:
// without it, every view would be dropped without a word
test("fails when count-pages.json is missing", async () => {
  const result = await check(await site({ countPages: null }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("count-pages.json");
});

for (const [why, countPages] of [
  ["is not JSON", "{"],
  ["has no home page", JSON.stringify({ pages: { "/features/": "en" }, stores: ["app-store"] })],
  ["has no stores", JSON.stringify({ pages: { "/": "en" }, stores: [] })],
])
  test(`fails when count-pages.json ${why}`, async () => {
    const result = await check(await site({ countPages }));
    expect(result.code).not.toBe(0);
    expect(result.output).toContain("count-pages.json");
  });

test("fails when the IDs differ", async () => {
  const dist = await site();
  writeFileSync(join(dist, "build.json"), '{"id":"0000000000000000"}');
  const result = await check(dist);
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("build.json");
});

test("fails when the ID is not the hash of the content", async () => {
  // The site changed after it was stamped, so its ID would not change when it should
  const dist = await site();
  writeFileSync(join(dist, "CNAME"), `${read(dist, "CNAME")}\n`);
  const result = await check(dist);
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("content");
});

// security.txt (decisions 1 to 3, 14 November 2026): reports go to GitHub's
// private reporting or by email, in English; it names the white paper as a
// second policy once the paper is published (owner, 18 November 2026)
test("security.txt names both ways to report, its policies and English only", () => {
  const lines = readFileSync(`${root}public/.well-known/security.txt`, "utf8").split("\n");
  expect(lines.filter((l) => l.startsWith("Contact: "))).toEqual([
    "Contact: https://github.com/Darren-Corbett/forge-privacy/security/advisories/new",
    "Contact: mailto:support@doughnut-forge.app",
  ]);
  expect(lines.filter((l) => l.startsWith("Policy: "))).toEqual([
    "Policy: https://doughnut-forge.app/security/",
    ...(reached("all3") ? ["Policy: https://doughnut-forge.app/security/white-paper/"] : []),
  ]);
  expect(lines.filter((l) => l.startsWith("Preferred-Languages: "))).toEqual(["Preferred-Languages: en"]);
  expect(lines.some((l) => l.startsWith("#") && l.includes('"Security"')), "asks for a subject starting with Security").toBe(true);
});

for (const line of ["Contact: mailto:support@doughnut-forge.app", "Preferred-Languages: en"])
  test(`fails when security.txt has no "${line}" line`, async () => {
    const dist = await site({ stamped: false });
    writeFileSync(join(dist, ".well-known/security.txt"), read(dist, ".well-known/security.txt").replace(`${line}\n`, ""));
    expect((await exec("build-id.mjs", dist)).code).toBe(0);
    const result = await check(dist);
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(line);
  });

// Astro keeps one file for identical SVGs and names it after whichever it happened
// to read first, so two builds of the same commit could differ and the build ID
// would change for nothing. src/assets must hold no two identical SVGs.
const assets = (files: Record<string, string>) => {
  const dir = mkdtempSync(join(tmpdir(), "assets-"));
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), body);
  }
  return dir;
};
const SVG = (text: string) => `<svg xmlns="http://www.w3.org/2000/svg"><text>${text}</text></svg>`;

test("the site's own assets hold no two identical SVGs", async () => {
  const result = await check(await site());
  expect(result.output).not.toContain("identical");
  expect(result.code).toBe(0);
});

test("fails when two SVGs in the assets are identical", async () => {
  const dir = assets({ "badges/store/en.svg": SVG("Download"), "badges/store/en-US.svg": SVG("Download"), "badges/store/fr.svg": SVG("Télécharger") });
  const result = await exec("check-production-files.mjs", await site(), ["--assets", dir]);
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("identical");
  expect(result.output).toContain("badges/store/en-US.svg");
});

test("passes when every SVG in the assets is different", async () => {
  const dir = assets({ "badges/store/en.svg": SVG("Download"), "badges/store/fr.svg": SVG("Télécharger"), "flag.png": "same" , "copy.png": "same" });
  const result = await exec("check-production-files.mjs", await site(), ["--assets", dir]);
  expect(result.output).not.toContain("identical");
  expect(result.code).toBe(0);
});

// The white paper Policy line and the white paper page come together: never a
// policy that answers 404, never a published paper security.txt leaves out
const PAPER_POLICY = "Policy: https://doughnut-forge.app/security/white-paper/";
const withPaper = async ({ page, policy }: { page: boolean; policy: boolean }) => {
  const dist = await site({ stamped: false, paper: false });
  const txt = read(dist, ".well-known/security.txt").replace(`${PAPER_POLICY}\n`, "");
  writeFileSync(join(dist, ".well-known/security.txt"), policy ? txt.replace("Canonical:", `${PAPER_POLICY}\nCanonical:`) : txt);
  if (page) {
    mkdirSync(join(dist, "security/white-paper"), { recursive: true });
    writeFileSync(join(dist, "security/white-paper/index.html"), `<!doctype html><html><head><meta name="build-id" content="${PLACEHOLDER}"></head><body></body></html>`);
  }
  expect((await exec("build-id.mjs", dist)).code).toBe(0);
  return check(dist);
};

test("passes with the white paper page and its Policy line, or with neither", async () => {
  for (const both of [true, false]) expect((await withPaper({ page: both, policy: both })).code, `both ${both}`).toBe(0);
});

test("fails when the white paper page is built but security.txt does not name it", async () => {
  const result = await withPaper({ page: true, policy: false });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain(PAPER_POLICY);
});

test("fails when security.txt names the white paper but its page is not built", async () => {
  const result = await withPaper({ page: false, policy: true });
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("security/white-paper");
});

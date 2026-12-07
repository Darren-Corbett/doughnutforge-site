// scripts/check-held-urls.mjs on small built sites of its own. Before the v31
// stage (3.1 is released), no page for Arabic, Hebrew, Persian or Urdu and no
// /hello page may be built, and no page, sitemap or feed may link to one or name
// one in hreflang. The Guides come after 3.1, so /guides/ is never built yet.
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const root = new URL("../../", import.meta.url).pathname;
const run = promisify(execFile);

const check = async (files: Record<string, string>, v31: boolean) => {
  const dist = mkdtempSync(join(tmpdir(), "dist-"));
  for (const [path, body] of Object.entries(files)) {
    mkdirSync(join(dist, path, ".."), { recursive: true });
    writeFileSync(join(dist, path), body);
  }
  const release = join(dist, "..", `release-${Date.now()}-${Math.random()}.json`);
  writeFileSync(release, JSON.stringify({ v31 }));
  try {
    const { stdout, stderr } = await run(process.execPath, [`${root}scripts/check-held-urls.mjs`, "--dist", dist, "--release", release]);
    return { code: 0, output: stdout + stderr };
  } catch (e) {
    const err = e as { code?: number; stdout?: string; stderr?: string };
    return { code: err.code ?? 1, output: `${err.stdout ?? ""}${err.stderr ?? ""}` };
  }
};
const page = (body: string, head = "") => `<!doctype html><html lang="en-GB"><head>${head}</head><body>${body}</body></html>`;

// Pages and links that are fine at any stage, including words that only contain a held code
const ordinary = {
  "index.html": page('<a href="/de/">Deutsch</a> <a href="/blog/hello-world-of-encryption/">x</a> <a href="https://example.com/ar/">x</a>', '<link rel="alternate" hreflang="de" href="https://doughnut-forge.app/de/">'),
  "de/index.html": page('<a href="/">English</a>'),
  "blog/hello-world-of-encryption/index.html": page("x"),
  "sitemap-0.xml": "<urlset><url><loc>https://doughnut-forge.app/de/</loc></url></urlset>",
  "rss.xml": "<rss><item><link>https://doughnut-forge.app/blog/hello-world-of-encryption/</link></item></rss>",
};

test("passes before v31 with only the live languages and pages", async () => {
  const result = await check(ordinary, false);
  expect(result.output).toContain("check-held-urls");
  expect(result.code).toBe(0);
});

for (const [what, files, name] of [
  ["an Arabic page", { "ar/index.html": page("x") }, "ar/index.html"],
  ["a Hebrew page", { "he/features/index.html": page("x") }, "he/features/index.html"],
  ["a Persian social image", { "og/fa/home.png": "x" }, "og/fa/home.png"],
  ["an Urdu /go/ page", { "go/ios/ur/index.html": page("x") }, "go/ios/ur/index.html"],
  ["the /hello page", { "hello/index.html": page("x") }, "hello/index.html"],
  ["a /hello page in another language", { "de/hello/index.html": page("x") }, "de/hello/index.html"],
  ["a link to an Arabic page", { "index.html": page('<a href="/ar/features/">العربية</a>') }, "/ar/features/"],
  ["a full link to /hello", { "index.html": page('<a href="https://doughnut-forge.app/hello/">x</a>') }, "/hello/"],
  ["an hreflang for Urdu", { "index.html": page("x", '<link rel="alternate" hreflang="ur" href="https://doughnut-forge.app/">') }, 'hreflang="ur"'],
  ["a sitemap entry for Hebrew", { "sitemap-0.xml": "<urlset><url><loc>https://doughnut-forge.app/he/</loc></url></urlset>" }, "/he/"],
  ["a feed link to /hello", { "rss.xml": "<rss><item><link>https://doughnut-forge.app/hello/</link></item></rss>" }, "/hello/"],
  ["a /guides/ page", { "guides/index.html": page("x") }, "guides/index.html"],
] as const) {
  test(`fails before v31 on ${what}`, async () => {
    const result = await check({ ...ordinary, ...(files as Record<string, string>) }, false);
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(name);
  });
}

test("passes from v31 with the four languages and /hello", async () => {
  const result = await check(
    {
      ...ordinary,
      "ar/index.html": page('<a href="/ur/">اردو</a>', '<link rel="alternate" hreflang="he" href="https://doughnut-forge.app/he/">'),
      "hello/index.html": page("x"),
      "fa/hello/index.html": page("x"),
    },
    true,
  );
  expect(result.code).toBe(0);
});

test("still fails on /guides/ from v31: the Guides come after 3.1", async () => {
  const result = await check({ ...ordinary, "de/guides/index.html": page("x") }, true);
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("de/guides/index.html");
});

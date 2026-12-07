// Arabic, Hebrew, Persian and Urdu, and the first-contact page /hello, go live
// with 3.1, and the repo is public: until the v31 stage ("v31" in
// src/data/release.json) none of their pages may be built, and no page, sitemap
// or feed may link to one or name one in hreflang. The Guides come after 3.1, so
// a /guides/ page fails at every stage. Runs in `npm run build` (Darren, 7 December 2026).
//
//   node scripts/check-held-urls.mjs [--dist <dir>] [--release <release.json>]
import { readdirSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const root = new URL("..", import.meta.url).pathname;
const { values } = parseArgs({ options: { dist: { type: "string" }, release: { type: "string" } } });
const dist = (values.dist ?? `${root}dist`).replace(/\/?$/, "/");
const v31 = JSON.parse(readFileSync(values.release ?? `${root}src/data/release.json`, "utf8")).v31 === true;

const LANGUAGES = ["ar", "he", "fa", "ur"];
const held = new Set([...(v31 ? [] : [...LANGUAGES, "hello"]), "guides"]);
const heldPath = (path) => path.split("/").slice(0, -1).some((part) => held.has(part));

const problems = new Set();
const files = readdirSync(dist, { recursive: true }).map(String);
for (const file of files) {
  if (heldPath(file)) problems.add(`built: ${file}`);
  if (!/\.(html|xml|txt|json)$/.test(file)) continue;
  const text = readFileSync(`${dist}${file}`, "utf8");
  // Root-relative and full links to this site, wherever they appear (href, <loc>, <link>)
  for (const [, path] of text.matchAll(/(?:https:\/\/doughnut-forge\.app|(?<=["'(]))(\/[^"'\s<>)#?]*)/g))
    if (heldPath(`${path}/x`)) problems.add(`link to ${path} (${file})`);
  if (!v31) for (const [attr] of text.matchAll(/hreflang="([^"]+)"/g)) if (LANGUAGES.includes(attr.slice(10, -1).split("-")[0])) problems.add(`${attr} (${file})`);
}

if (problems.size) {
  console.error(
    `check-held-urls: ${v31 ? "/guides/ comes after 3.1" : "these go live with 3.1 (the v31 stage)"}; nothing here may be built or linked yet:\n  ${[...problems].slice(0, 40).join("\n  ")}`,
  );
  process.exit(1);
}
console.log(`check-held-urls: ${files.length} files, nothing built or linked for ${[...held].join(", ")}`);

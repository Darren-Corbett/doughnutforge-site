// Arabic, Hebrew, Persian and Urdu go live with 3.1, and the repo is public:
// until the v31 stage ("v31" in src/data/release.json) none of their pages may be
// built, and no page, sitemap or feed may link to one or name one in hreflang.
// The first-contact page /hello has its own switch ("hello"), which v31 does not
// turn on. Until then it is not built. Once on, it is unlisted, reached only from
// shared contact cards: noindex, without the page counter, and no page but
// another /hello page, and no sitemap, feed or counter list, links to it.
// The Guides come after 3.1, so a /guides/ page fails at every stage.
// Runs in `npm run build` (Darren, 7 December 2026).
//
//   node scripts/check-held-urls.mjs [--dist <dir>] [--release <release.json>]
import { readdirSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const root = new URL("..", import.meta.url).pathname;
const { values } = parseArgs({ options: { dist: { type: "string" }, release: { type: "string" } } });
const dist = (values.dist ?? `${root}dist`).replace(/\/?$/, "/");
const release = JSON.parse(readFileSync(values.release ?? `${root}src/data/release.json`, "utf8"));
const v31 = release.v31 === true;
const helloOn = release.hello === true;

const LANGUAGES = ["ar", "he", "fa", "ur"];
const unbuilt = new Set([...(v31 ? [] : LANGUAGES), ...(helloOn ? [] : ["hello"]), "guides"]);
const folders = (path) => path.split("/").slice(0, -1);
const isHello = (path) => folders(path).includes("hello");

const problems = new Set();
const files = readdirSync(dist, { recursive: true }).map(String);
for (const file of files) {
  if (folders(file).some((part) => unbuilt.has(part))) problems.add(`built: ${file}`);
  if (!/\.(html|xml|txt|json)$/.test(file)) continue;
  const text = readFileSync(`${dist}${file}`, "utf8");
  if (isHello(file) && file.endsWith(".html")) {
    if (!/<meta name="robots" content="[^"]*noindex/.test(text)) problems.add(`not noindex: ${file}`);
    if (/data-counter=/.test(text)) problems.add(`page counter on: ${file}`);
  }
  // Root-relative and full links to this site, wherever they appear (href, <loc>, <link>, JSON)
  for (const [, path] of text.matchAll(/(?:https:\/\/doughnut-forge\.app|(?<=["'(]))(\/[^"'\s<>)#?]*)/g)) {
    const target = `${path}/x`;
    if (folders(target).some((part) => unbuilt.has(part)) || (isHello(target) && !isHello(file))) problems.add(`link to ${path} (${file})`);
  }
  if (!v31) for (const [attr] of text.matchAll(/hreflang="([^"]+)"/g)) if (LANGUAGES.includes(attr.slice(10, -1).split("-")[0])) problems.add(`${attr} (${file})`);
}

if (problems.size) {
  console.error(`check-held-urls: held back or unlisted (src/data/release.json: v31 ${v31 ? "on" : "off"}, hello ${helloOn ? "on" : "off"}; /guides/ comes after 3.1):\n  ${[...problems].slice(0, 40).join("\n  ")}`);
  process.exit(1);
}
console.log(`check-held-urls: ${files.length} files; nothing built or linked for ${[...unbuilt].join(", ")}${helloOn ? "; /hello unlisted" : ""}`);

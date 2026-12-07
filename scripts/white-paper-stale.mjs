// The 3.1 white paper is translated off the repo (~/Desktop/review/white-paper-3.1/),
// section by section, from the English draft (step 10, Darren, 7 December 2026).
// Under each translated section heading sits <!-- source: <fingerprint> -->, the
// fingerprint of the English section it was made from. This lists, per language,
// the sections whose English has changed since (stale) and those not translated yet,
// so only those are translated again. Sections are matched by their order.
//
//   node scripts/white-paper-stale.mjs <folder with en/ and one folder per language>
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const dir = process.argv[2];
if (!dir || !existsSync(join(dir, "en"))) {
  console.error("Usage: node scripts/white-paper-stale.mjs <folder with en/ and one folder per language>");
  process.exit(1);
}

/** The first 12 hex characters of SHA-256 of the section, trimmed */
const fingerprint = (text) => createHash("sha256").update(text.trim(), "utf8").digest("hex").slice(0, 12);
const sections = (text) => text.split(/^(?=## )/m).filter((s) => s.startsWith("## "));
const read = (lang) =>
  readdirSync(join(dir, lang))
    .filter((f) => f.endsWith(".md"))
    .sort()
    .map((f) => readFileSync(join(dir, lang, f), "utf8"))
    .join("\n\n");

const english = sections(read("en")).map((s) => ({ heading: s.split("\n")[0].slice(3).trim(), fp: fingerprint(s) }));
const langs = readdirSync(dir, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== "en" && d.name !== "review" && d.name !== "pdf").map((d) => d.name).sort();
for (const lang of langs) {
  const own = sections(read(lang)).map((s) => /<!-- source: ([0-9a-f]{12}) -->/.exec(s)?.[1]);
  const lines = english.flatMap(({ heading, fp }, i) => (own[i] === undefined ? [`not translated: ${heading}`] : own[i] !== fp ? [`stale: ${heading}`] : []));
  if (!lines.length) console.log(`${lang}: up to date`);
  for (const line of lines) console.log(`${lang}: ${line}`);
}
console.log(`white-paper-stale: ${english.length} English sections, ${langs.length} language(s)`);

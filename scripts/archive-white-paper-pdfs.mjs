// Release day for 3.1 (step 10): before the new PDFs are made, the current ones are kept
// as the earlier version, byte for byte: public/<lang>/security/white-paper/
// doughnut-forge-white-paper-<lang>.pdf is copied to doughnut-forge-white-paper-3.0-<lang>.pdf,
// and its fingerprint recorded in src/data/white-paper-archive.json, which
// scripts/check-white-paper.mjs holds the archived files to.
//
//   node scripts/archive-white-paper-pdfs.mjs --version 3.0
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const root = new URL("..", import.meta.url).pathname;
const { version } = parseArgs({ options: { version: { type: "string" } } }).values;
if (!version || !/^\d+\.\d+$/.test(version)) throw new Error("Usage: node scripts/archive-white-paper-pdfs.mjs --version 3.0");

const ARCHIVE = join(root, "src/data/white-paper-archive.json");
const archive = existsSync(ARCHIVE) ? JSON.parse(readFileSync(ARCHIVE, "utf8")) : {};
if (archive[version]) throw new Error(`${version} is already archived: an archived PDF never changes`);

const record = JSON.parse(readFileSync(join(root, "src/data/white-paper-pdfs.json"), "utf8"));
archive[version] = {};
for (const lang of Object.keys(record).sort()) {
  const dir = join(root, "public", lang === "en" ? "" : lang.toLowerCase(), "security/white-paper");
  const from = join(dir, `doughnut-forge-white-paper-${lang}.pdf`);
  if (!existsSync(from)) throw new Error(`No PDF for ${lang} at ${from}`);
  const to = join(dir, `doughnut-forge-white-paper-${version}-${lang}.pdf`);
  copyFileSync(from, to);
  archive[version][lang] = createHash("sha256").update(readFileSync(to)).digest("hex");
}
writeFileSync(ARCHIVE, `${JSON.stringify(archive, null, 2)}\n`);
console.log(`archive-white-paper-pdfs: ${Object.keys(archive[version]).length} PDFs kept as ${version}`);

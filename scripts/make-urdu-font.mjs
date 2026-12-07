// Urdu pages (from 3.1) use the app's own font, Noto Nastaliq Urdu, so Urdu reads in
// Nastaliq as it does in the app (step 8, Darren, 7 December 2026). The site serves
// it itself, cut down to the characters the Urdu pages use, with every layout feature
// kept (Nastaliq needs them). Run on a Mac after the Urdu text changes; it needs
// HarfBuzz's hb-subset (Homebrew), and the deploy never runs it: the result is committed.
//
//   node scripts/make-urdu-font.mjs [--font <NotoNastaliqUrdu-wght.ttf>]
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { homedir, tmpdir } from "node:os";
import { join } from "node:path";
import { pathToFileURL } from "node:url";

const SITE = new URL("..", import.meta.url).pathname;
const args = process.argv.slice(2);
const font = args.includes("--font")
  ? args[args.indexOf("--font") + 1]
  : join(homedir(), "forge-work/app-3.1-ro/src/assets/fonts/NotoNastaliqUrdu-wght.ttf");

// Every character the Urdu pages can show: the site's strings, the app's and the store's,
// and the privacy policy; plus Western digits and common punctuation
const ui = (await import(pathToFileURL(join(SITE, "src/i18n/ui/ur.ts")).href)).default;
const json = (path) => JSON.stringify(JSON.parse(readFileSync(join(SITE, path), "utf8")));
const text = [
  ...Object.values(ui),
  json("src/i18n/app/ur.json"),
  json("src/i18n/store/ur.json"),
  json("src/content/legal/privacy/ur.json"),
  "0123456789 .,:;!?()[]«»\"'-–—…%/+×،؛؟۔",
].join("");
const chars = [...new Set([...text].filter((c) => !/[A-Za-z]/.test(c)))].join("");

const dir = mkdtempSync(join(tmpdir(), "urdu-font-"));
writeFileSync(join(dir, "chars.txt"), chars);
const out = join(SITE, "src/assets/fonts/noto-nastaliq-urdu-subset.ttf");
execFileSync("hb-subset", [`--font-file=${font}`, `--text-file=${join(dir, "chars.txt")}`, "--layout-features=*", `--output-file=${out}`]);
console.log(`make-urdu-font: ${[...chars].length} characters -> src/assets/fonts/noto-nastaliq-urdu-subset.ttf`);

// The white paper (src/content/white-paper/<lang>.md) is public. The app side
// keeps an internal version of its notes with source file and test names; none
// of that may reach this repo or the site. And each language's PDF must be the
// one scripts/make-white-paper-pdf.mjs made from that language's current text,
// as recorded in src/data/white-paper-pdfs.json. The English PDF is the app
// side's own file instead (Darren, 23 November 2026): it must be that file, unchanged.
//
//   node scripts/check-white-paper.mjs [--root <repo>] [--dist <dist>]
import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { parseArgs } from "node:util";

const args = parseArgs({ options: { root: { type: "string" }, dist: { type: "string" } } }).values;
const root = args.root ?? new URL("..", import.meta.url).pathname;
const dist = args.dist ?? join(root, "dist");
const TEXTS = join(root, "src/content/white-paper");
const RECORD = join(root, "src/data/white-paper-pdfs.json");
const sha = (data) => createHash("sha256").update(data).digest("hex");

const LEAKS = [
  [/src-tauri|TECH-SPEC-INTERNAL/, "an internal file name"],
  [/\b\w+\.rs\b/, "a Rust source file"],
  [/\b\w+_test\b/, "a test name"],
  [/^> ?Source:/m, "an internal source line"],
  [/\[PENDING/, "a draft marker"],
  [/\bC\d{1,2}\b/, "a finding code"],
  [/Notes for the author/i, "the notes for the author"],
  // The 3.1 paper is translated from drafts (step 10a): no draft marker is published
  [/\[waits\]/i, "a [waits] marker"],
  [/\bDRAFT\b/, "a DRAFT marker"],
];
// Words the English paper never uses (Darren, 7 December 2026). "Verify" is allowed in
// its technical meaning (a signature, a key), never in a sentence about contacts or
// people (app side, 7 December 2026); other languages are checked by their reviewers
const ENGLISH_NEVER = /\b(?:quantum-proof|unbreakable)/i;
const PEOPLE = /\b(?:contacts?|person|people|senders?|someone|recipients?|users?|them|who)\b/i;
const verifiesPeople = (text) =>
  text
    .split(/(?<=[.!?])\s+/)
    .find((sentence) => /\bverif\w*/i.test(sentence) && PEOPLE.test(sentence));
const leaksIn = (text) => LEAKS.filter(([re]) => re.test(text)).map(([re, what]) => `${what} (${re.exec(text)[0]})`);

const problems = [];
const record = existsSync(RECORD) ? JSON.parse(readFileSync(RECORD, "utf8")) : {};
const langs = existsSync(TEXTS) ? readdirSync(TEXTS).filter((f) => f.endsWith(".md")).map((f) => f.slice(0, -3)).sort() : [];
for (const lang of langs) {
  const text = readFileSync(join(TEXTS, `${lang}.md`), "utf8");
  for (const leak of leaksIn(text)) problems.push(`src/content/white-paper/${lang}.md: ${leak}`);
  if (/^en(?:-|$)/.test(lang) && ENGLISH_NEVER.test(text)) problems.push(`src/content/white-paper/${lang}.md: "${ENGLISH_NEVER.exec(text)[0]}", which the English paper never says`);
  const aboutPeople = /^en(?:-|$)/.test(lang) && verifiesPeople(text);
  if (aboutPeople) problems.push(`src/content/white-paper/${lang}.md: "verify" about a contact or person ("${aboutPeople.trim().slice(0, 120)}"); say "checked"`);

  const path = lang === "en" ? "security/white-paper" : `${lang.toLowerCase()}/security/white-paper`;
  const page = join(dist, path, "index.html");
  if (existsSync(page)) for (const leak of leaksIn(readFileSync(page, "utf8"))) problems.push(`${path}/index.html: ${leak}`);

  const name = `doughnut-forge-white-paper-${lang}.pdf`;
  const pdf = join(dist, path, name);
  const made = record[lang];
  if (!existsSync(pdf)) problems.push(`${path}/${name} is missing: run node scripts/make-white-paper-pdf.mjs --lang ${lang}`);
  else if (!made || made.source !== sha(text) || made.pdf !== sha(readFileSync(pdf)))
    problems.push(`${path}/${name} is not the PDF of the current ${lang}.md: run node scripts/make-white-paper-pdf.mjs --lang ${lang}`);
}

// Earlier versions (from 3.1): each archived PDF is the earlier file, byte for byte
const ARCHIVE = join(root, "src/data/white-paper-archive.json");
const archive = existsSync(ARCHIVE) ? JSON.parse(readFileSync(ARCHIVE, "utf8")) : {};
for (const [version, files] of Object.entries(archive))
  for (const [lang, fingerprint] of Object.entries(files)) {
    const path = lang === "en" ? "security/white-paper" : `${lang.toLowerCase()}/security/white-paper`;
    const name = `doughnut-forge-white-paper-${version}-${lang}.pdf`;
    const file = join(dist, path, name);
    if (!existsSync(file)) problems.push(`${path}/${name} is missing (archived ${version} PDF)`);
    else if (createHash("sha256").update(readFileSync(file)).digest("hex") !== fingerprint)
      problems.push(`${path}/${name} is not the archived ${version} PDF (its fingerprint changed)`);
  }

if (problems.length) {
  console.error(`check-white-paper:\n  ${problems.join("\n  ")}`);
  process.exit(1);
}
console.log(`check-white-paper: ${langs.length} language(s), no private notes, every PDF made from its current text`);

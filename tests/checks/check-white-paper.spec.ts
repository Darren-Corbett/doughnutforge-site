// scripts/check-white-paper.mjs on small sites of their own. The white paper is
// public, so nothing from the app's private notes may reach it: no source file,
// function or test names, no finding codes, no draft markers, no notes for the
// author. And each language's PDF must be the one made from that language's
// current text (scripts/make-white-paper-pdf.mjs records both fingerprints).
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const root = new URL("../../", import.meta.url).pathname;
const run = promisify(execFile);
const sha = (s: string) => createHash("sha256").update(s).digest("hex");

const TEXT = "---\ntitle: Security white paper\n---\n\n## 1. Design principles\n\n**In short.** Everything happens on the device.\n";
const PDF = "%PDF-1.7 white paper";
const PAGE = "<!doctype html><html lang=\"en-GB\"><body><main><h2>1. Design principles</h2></main></body></html>";

/** A repo with one language's white paper text, its record, and a built site */
const site = ({ text = TEXT, pdf = PDF as string | null, page = PAGE, record = { en: { source: sha(TEXT), pdf: sha(PDF) } } as object } = {}) => {
  const dir = mkdtempSync(join(tmpdir(), "wp-"));
  const write = (path: string, body: string) => {
    mkdirSync(join(dir, path, ".."), { recursive: true });
    writeFileSync(join(dir, path), body);
  };
  write("src/content/white-paper/en.md", text);
  write("src/data/white-paper-pdfs.json", JSON.stringify(record));
  write("dist/security/white-paper/index.html", page);
  if (pdf !== null) write("dist/security/white-paper/doughnut-forge-white-paper-en.pdf", pdf);
  return dir;
};

const check = async (dir: string) => {
  try {
    const { stdout, stderr } = await run(process.execPath, [`${root}scripts/check-white-paper.mjs`, "--root", dir, "--dist", join(dir, "dist")]);
    return { code: 0, output: stdout + stderr };
  } catch (e) {
    const err = e as { code?: number; stdout?: string; stderr?: string };
    return { code: err.code ?? 1, output: `${err.stdout ?? ""}${err.stderr ?? ""}` };
  }
};

test("passes on a clean paper with its current PDF", async () => {
  const result = await check(site());
  expect(result.output).toContain("check-white-paper");
  expect(result.code).toBe(0);
});

for (const [what, leak] of [
  ["a source path", "See src-tauri/src/crypto/v3/format.rs."],
  ["a Rust file", "The reader (reader.rs) checks it."],
  ["a test name", "engine3_format_test checks the layout."],
  ["an internal source line", "> Source: the plan."],
  ["a draft marker", "Shown as unknown sender **[PENDING: step 10]**."],
  ["a finding code", "The shared seed (C16) is used twice."],
  ["the notes for the author", "## Notes for the author"],
  ["the internal spec", "See TECH-SPEC-INTERNAL.md."],
])
  test(`fails on ${what} in the text`, async () => {
    const text = `${TEXT}\n${leak}\n`;
    const result = await check(site({ text, record: { en: { source: sha(text), pdf: sha(PDF) } } }));
    expect(result.code).not.toBe(0);
    expect(result.output).toContain("en.md");
  });

test("fails on a leak in the built page too", async () => {
  const result = await check(site({ page: PAGE.replace("</main>", "<p>pq_kat_test</p></main>") }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("security/white-paper/index.html");
});

test("fails when a language has no PDF", async () => {
  const result = await check(site({ pdf: null }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("doughnut-forge-white-paper-en.pdf");
});

test("fails when the text changed after its PDF was made", async () => {
  const result = await check(site({ text: `${TEXT}\nOne more sentence.\n` }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("make-white-paper-pdf");
});

test("fails when the PDF is not the one that was made", async () => {
  const result = await check(site({ pdf: "%PDF-1.7 something else" }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("make-white-paper-pdf");
});

// No PDF is handed over any more (Darren, 25 November 2026): English too must be the
// PDF of its current text, so an old "handed over" record no longer counts
test("fails when the English record says handed over instead of naming the text it was made from", async () => {
  const result = await check(site({ text: `${TEXT}\nOne more sentence.\n`, record: { en: { handedOver: sha(PDF) } } }));
  expect(result.code).not.toBe(0);
  expect(result.output).toContain("is not the PDF of the current en.md");
});

// The 3.1 paper is translated from drafts (step 10a, Darren, 7 December 2026): no
// draft marker may reach the published text in any language, and the English never
// says "quantum-proof" or "unbreakable". "Verify" and "verification" are allowed in
// their technical meaning only, checking a signature or a key, never for contacts or
// people (app side, 7 December 2026)
for (const [what, line, shown] of [
  ["a [waits] marker", "The tick is shown [waits].", "[waits]"],
  ["a DRAFT marker", "DRAFT: this section is still being written.", "DRAFT"],
  ["quantum-proof", "The format is quantum-proof.", "quantum-proof"],
  ["unbreakable", "The encryption is unbreakable.", "unbreakable"],
  ["verified for a person", "The sender is verified.", "verified"],
  ["verification for a contact", "Contact verification uses a code.", "verification"],
] as const)
  test(`fails on ${what} in the English text`, async () => {
    const text = `${TEXT}\n${line}\n`;
    const result = await check(site({ text, record: { en: { source: sha(text), pdf: sha(PDF) } } }));
    expect(result.code).not.toBe(0);
    expect(result.output).toContain(shown);
  });

test("the English words rule is for the English: another language's own words pass", async () => {
  const dir = site();
  const de = "---\ntitle: Sicherheits-Whitepaper\n---\n\n## 1. Grundsätze\n\nDie Absenderin ist verifiziert.\n";
  writeFileSync(join(dir, "src/content/white-paper/de.md"), de);
  writeFileSync(join(dir, "src/data/white-paper-pdfs.json"), JSON.stringify({ en: { source: sha(TEXT), pdf: sha(PDF) }, de: { source: sha(de), pdf: sha(PDF) } }));
  mkdirSync(join(dir, "dist/de/security/white-paper"), { recursive: true });
  writeFileSync(join(dir, "dist/de/security/white-paper/doughnut-forge-white-paper-de.pdf"), PDF);
  writeFileSync(join(dir, "dist/de/security/white-paper/index.html"), PAGE);
  const result = await check(dir);
  expect(result.output).not.toContain("verifiziert");
});

test("verify in its technical meaning passes: checking a signature or a key", async () => {
  const text = `${TEXT}\nThe reader verifies the signature before anything is shown. Key verification fails on any change.\n`;
  const result = await check(site({ text, record: { en: { source: sha(text), pdf: sha(PDF) } } }));
  expect(result.code, result.output).toBe(0);
});

// Earlier versions (step 10): on release day the 3.0 PDFs are copied byte for byte to
// doughnut-forge-white-paper-3.0-<code>.pdf and their fingerprints recorded in
// src/data/white-paper-archive.json; an archived PDF that is missing or changed fails
test("passes when an archived PDF matches its recorded fingerprint", async () => {
  const dir = site();
  const OLD = "%PDF-1.7 white paper 3.0";
  writeFileSync(join(dir, "src/data/white-paper-archive.json"), JSON.stringify({ "3.0": { en: sha(OLD) } }));
  writeFileSync(join(dir, "dist/security/white-paper/doughnut-forge-white-paper-3.0-en.pdf"), OLD);
  const result = await check(dir);
  expect(result.code, result.output).toBe(0);
});

for (const [what, body] of [
  ["changed", "%PDF-1.7 something else"],
  ["missing", null],
] as const)
  test(`fails when an archived PDF is ${what}`, async () => {
    const dir = site();
    writeFileSync(join(dir, "src/data/white-paper-archive.json"), JSON.stringify({ "3.0": { en: sha("%PDF-1.7 white paper 3.0") } }));
    if (body !== null) writeFileSync(join(dir, "dist/security/white-paper/doughnut-forge-white-paper-3.0-en.pdf"), body);
    const result = await check(dir);
    expect(result.code).not.toBe(0);
    expect(result.output).toContain("doughnut-forge-white-paper-3.0-en.pdf");
  });

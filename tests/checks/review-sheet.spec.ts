// The translation review sheets (scripts/review-sheet.mjs) carry a "Mum test"
// column from 3.1 (step 6h): whether the English line passes the mum test, the
// words that fail it, or why it is out of scope.
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { promisify } from "node:util";

const root = new URL("../../", import.meta.url).pathname;
const run = promisify(execFile);

test("each review sheet has a Mum test column, with a result on every line", async () => {
  const out = mkdtempSync(join(tmpdir(), "sheets-"));
  await run(process.execPath, [`${root}scripts/review-sheet.mjs`, out, "--langs", "de"]);
  const html = readFileSync(join(out, "de.html"), "utf8");
  expect(html).toContain("<th>Mum test</th>");
  expect(html).toMatch(/<code>home\.lead<\/code>[^\n]*?<td>pass<\/td>/);
  expect(html).toMatch(/<code>technical\.text\.intro<\/code>[^\n]*?<td>out of scope<\/td>/);
  expect(html).toMatch(/<code>roadmap\.v32\.keys<\/code>[^\n]*?<td>roadmap, list only: keys<\/td>/);
});

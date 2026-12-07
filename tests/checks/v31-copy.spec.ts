// What changes in the site's words at 3.1 (the v31 switch), approved by Darren on
// 7 December 2026 (~/Desktop/review/v31/step4-lists.md). Each line is held back in
// src/i18n/gated.ts, so the live site keeps today's words until release day.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url).pathname;
const strings = async (code: string): Promise<Record<string, string>> => (await import(`${root}src/i18n/ui/${code}.ts`)).default;
const gated = async (): Promise<Record<string, string>> => (await import(`${root}src/i18n/gated.ts`)).gated;
const before = (code: string): Record<string, string> => JSON.parse(readFileSync(`${root}src/i18n/before/${code}.json`, "utf8"));
const post = (slug: string) => readFileSync(`${root}src/content/blog/en/${slug}.mdx`, "utf8");

const V31: Record<string, [string, string]> = {
  "technical.text.title": ["Copying an encrypted message as text", "Messages copied as text by an earlier version"],
  "technical.text.intro": [
    "An encrypted message is plain text: standard Base64 between a BEGIN FORGE ENCLAVE line and an END FORGE ENCLAVE line. It can be pasted into an email, a chat or a post.",
    "Messages are sent as files. A message copied as text by an earlier version is plain text: standard Base64 between a BEGIN FORGE ENCLAVE line and an END FORGE ENCLAVE line. It still opens with “Open a copied message”.",
  ],
  "home.specimen.cipherLabel": ["The same note, encrypted: unreadable random characters.", "The same message, encrypted: unreadable random characters."],
};

test("copy as text and note: held until v31, with today's words kept until then", async () => {
  const en = await strings("en");
  const stages = await gated();
  for (const [key, [live, next]] of Object.entries(V31)) {
    expect(stages[key], key).toBe("v31");
    expect(before("en")[key], key).toBe(live);
    expect(en[key], key).toBe(next);
  }
});

for (const [slug, live, next] of [
  ["doughnut-forge-vs-veracrypt", "one file or one note at a time", "one file or one message at a time"],
  ["doughnut-forge-vs-cryptomator", "a single file or note", "a single file or message"],
  ["protect-personal-files-from-data-breaches", "your own files and notes", "your own files and messages"],
  [
    "can-whatsapp-read-my-messages",
    "An encrypted message is plain text, so it can be pasted into an email, a chat or even a social media post, as long as the text arrives unchanged. Doughnut Forge has not been tested with every app the text might pass through.</Stage>",
    "Send the encrypted file or message by email, in a chat, on a USB stick or through cloud storage.",
  ],
] as const)
  test(`${slug}: the 3.1 words come in at v31, today's stay until then`, () => {
    const text = post(slug);
    expect(text).toContain(`<Stage until="v31">`);
    expect(text).toContain(live);
    expect(text).toContain(`<Stage from="v31">${next}`);
  });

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

// The approved everyday lines of 3 December 2026 (step 6d), English exactly; the
// support warning leaves out the identity backup, as there is no such file (Darren, 7 December)
const EVERYDAY: Record<string, [string, string]> = {
  "features.longTerm.text": ["Uses post-quantum encryption, designed to resist attacks from future quantum computers.", "Designed to keep your files private even against future quantum computers."],
  "support.ask.warning": [
    "Never attach vault files, identity files, your recovery words, passwords or passphrases, or screenshots that show them.",
    "Never attach your encrypted files, your recovery words, your password, or screenshots that show any of them.",
  ],
  "faq.storage.q": ["Where are my files and keys kept?", "Where are my files kept?"],
  "faq.storage.a": [
    "On your device. Your password and keys are never stored on a server or sent across the network. Encrypted files go wherever you choose to save or send them.",
    "On your device. Your password and identity are never stored on a server or sent over the internet. Encrypted files go wherever you choose to save or send them.",
  ],
  "faq.recipient.a": [
    "Yes. They open it in Doughnut Forge with their own identity. That is what keeps it private: no one without one of the chosen identities can open it.",
    "Yes. They open it in Doughnut Forge. Only the people you chose can open it, because it is locked to them.",
  ],
  "meta.privacy.description": [
    "How Doughnut Forge handles your data. The app keeps your files and keys on your device and collects nothing. This website keeps only anonymous daily page counts.",
    "How Doughnut Forge handles your data. The app keeps your files and identity on your device and collects nothing. This website keeps only anonymous daily page counts.",
  ],
  "security.quantum.title": ["Encrypt and share privately, with protection designed for the quantum age.", "Built for the long term"],
  "security.quantum.text": [
    "Doughnut Forge is designed to resist attacks by future quantum computers, using NIST-standardised post-quantum algorithms alongside classical ones, to protect files and to sign them.",
    "Doughnut Forge is designed to keep files private even against future quantum computers. It combines newer methods, published as standards, with long-trusted ones.",
  ],
  "security.keys.title": ["Your keys stay with you", "Your identity stays with you"],
  "security.keys.text": [
    "Your password and keys stay on your device. They are never stored on a server or sent across the network.",
    "Your password and identity stay on your device. They are never stored on a server or sent over the internet.",
  ],
};

test("the approved everyday lines: held until v31, with today's words kept until then", async () => {
  const en = await strings("en");
  const stages = await gated();
  for (const [key, [live, next]] of Object.entries(EVERYDAY)) {
    expect(stages[key], key).toBe("v31");
    expect(before("en")[key], key).toBe(live);
    expect(en[key], key).toBe(next);
  }
  // Only one sentence changes in these two answers
  expect(stages["faq.code.a"]).toBe("v31");
  expect(en["faq.code.a"]).toMatch(/^With this update, everyone's contact card changed, so everyone's contact code changed once\. It still has 16 characters in four groups\./);
  expect(stages["faq.quantum.a"]).toBe("v31");
  expect(en["faq.quantum.a"]).toMatch(/It uses them to lock files and to mark who made them, so the app can show which of your contacts made a file\.$/);
  expect(before("en")["faq.quantum.a"]).toMatch(/It uses them to lock files, and to sign them, so the app can show which of your contacts made a file\.$/);
});

for (const [slug, live, next] of [
  ["how-to-encrypt-a-file-on-your-phone", "Only someone with the right key can turn it back into the file.", "Only the people it was locked for can turn it back into the file."],
  [
    "protect-personal-files-from-data-breaches",
    "Your password and keys are never stored on a server or sent across the network, so there is no Doughnut Forge server holding your files or keys.",
    "Your password and identity are never stored on a server or sent over the internet, so there is no Doughnut Forge server holding your files.",
  ],
  ["protect-personal-files-from-data-breaches", "**It cannot rescue lost keys.**", "**It cannot get you back in without your recovery words.**"],
] as const)
  test(`${slug}: "${next.slice(0, 40)}…" comes in at v31`, () => {
    const text = post(slug);
    expect(text).toContain(`<Stage until="v31">${live}</Stage><Stage from="v31">${next}</Stage>`);
  });

// Files and messages (step 7a, Darren, 3 December 2026), English exactly, held until v31
const FILES_AND_MESSAGES: Record<string, string> = {
  "home.what.text": "Doughnut Forge is an offline file encryption app for iPhone, iPad, Android, Mac and Windows. It locks your files and messages on your own device, and only the people you choose can open them, however you send them.",
  "home.lead": "Doughnut Forge locks your files and messages on your iPhone, iPad, Android or computer and lets you share them with the people you trust.",
  "features.lead": "Doughnut Forge locks your files and messages on your iPhone, iPad, Android or computer and lets you share them with the people you trust. However you send them, only they can open them.",
  "features.cta.text": "Encrypt files and messages on your own device, and share them only with the people you choose.",
  "meta.home.description": "Doughnut Forge: offline file encryption for iPhone, iPad, Android, Mac and PC. Encrypt files and messages for the people you choose. No account, no servers, no subscription.",
  "meta.features.title": "Features: encrypt files, folders and messages without an account | Doughnut Forge",
  "meta.features.description": "Encrypt files and messages on your own iPhone, iPad, Android or computer, and share them with people you trust, with encryption designed to resist future quantum computers. No account and no servers.",
  "blog.cta.text": "Encrypt files and messages on your own iPhone, iPad, Android or computer and share them with the people you trust.",
};

test("files and messages: held until v31, English exactly, today's words kept until then", async () => {
  const en = await strings("en");
  const stages = await gated();
  for (const [key, next] of Object.entries(FILES_AND_MESSAGES)) {
    expect(stages[key], key).toBe("v31");
    expect(en[key], key).toBe(next);
    expect(before("en")[key], key).not.toContain("messages");
  }
});

// The tab is named as the app names it from 3.1 (app side, 7 December 2026: final):
// "Chats" in most languages, held until v31
test("the Chats tab: held until v31, named as the app names it", async () => {
  const stages = await gated();
  expect(stages["tabs.text"]).toBe("v31");
  expect((await strings("en"))["tabs.text"]).toBe("Chats");
  expect((await strings("fr"))["tabs.text"]).toBe("Messages");
  expect((await strings("hu"))["tabs.text"]).toBe("Beszélgetések");
  expect((await strings("ms"))["tabs.text"]).toBe("Chat");
  expect((await strings("ar"))["tabs.text"]).toBe("المحادثات");
  expect(before("en")["tabs.text"]).toBe("Text");
});

// Page titles and descriptions approved for release day (Darren, 7 December 2026, 6f items
// 1, 2, 3 and 5): each post's front matter holds them under v31, which the blog schema
// (src/content.config.ts) uses once v31 is reached
for (const [slug, field, text] of [
  ["protect-personal-files-from-data-breaches", "title", "How to protect your personal files from data breaches"],
  ["synology-nas-ransomware", "description", "Synology NAS drives that are not up to date are being hit by ransomware. How to protect yours, and what to do if your files are locked."],
  ["can-whatsapp-read-my-messages", "description", "WhatsApp messages are end-to-end encrypted, but you still have to trust the company that runs it. What that means, and how to keep control of your files."],
  ["doughnut-forge-vs-veracrypt", "description", "VeraCrypt encrypts whole drives and containers. Doughnut Forge encrypts single files and messages for the people you choose. When is each the better choice?"],
  ["doughnut-forge-vs-cryptomator", "description", "Cryptomator keeps a synced cloud folder encrypted. Doughnut Forge encrypts single files and messages for the people you choose. Which fits how you work?"],
] as const)
  test(`${slug}: its release-day ${field} is held under v31`, () => {
    const front = post(slug).split("\n---")[0]!;
    expect(front).toMatch(/^v31:$/m);
    expect(front).toContain(`  ${field}: ${JSON.stringify(text)}`);
  });

test("the blog schema uses a post's v31 title and description from release day", () => {
  const config = readFileSync(`${root}src/content.config.ts`, "utf8");
  expect(config).toMatch(/v31: z\s*\.object\(\{ title: z\.string\(\)\.optional\(\), description: z\.string\(\)\.optional\(\) \}\)/);
  expect(config).toMatch(/reached\("v31"\) && data\.v31/);
});

// The white paper page lists earlier versions from release day (step 10): a heading and
// one PDF link per archived version, from src/data/white-paper-archive.json
test("earlier white paper versions: two strings held until v31, and the page lists the archive", async () => {
  const en = await strings("en");
  const stages = await gated();
  expect(en["whitePaper.earlier.title"]).toBe("Earlier versions");
  expect(en["whitePaper.earlier.link"]).toBe("Doughnut Forge {version} (PDF)");
  expect(stages["whitePaper.earlier.title"]).toBe("v31");
  expect(stages["whitePaper.earlier.link"]).toBe("v31");
  const view = readFileSync(`${root}src/views/WhitePaperPage.astro`, "utf8");
  expect(view).toContain("white-paper-archive.json");
  expect(view).toMatch(/reached\("v31"\)/);
  // "Doughnut Forge 3.0 (PDF)" keeps its brackets in place on right-to-left pages
  expect(view).toMatch(/<bdi>\{fill\(t\("whitePaper\.earlier\.link"\)/);
});

// The owner's picks of 24 November 2026 (REVIEW.md item 28), in every language:
// each download card holds one requirement line (the WebView advice moves to its
// own Support answer); Home gets the approved free sentence, cut after "and use";
// and the older-versions answer no longer ties the .vlt2 name to earlier versions,
// since 3.0 files end in .vlt2 too.
import { expect, test } from "@playwright/test";
import { siteLanguages } from "../../src/i18n/site-languages";
import { readFileSync } from "node:fs";
import { gated } from "../../src/i18n/gated";
// The sender check's approved lines (scripts/sender-claims-approved.json), read when the tests run
const senderApproved: { keys: string[]; lines: Record<string, string[]>; v31: { lines: Record<string, string[]> } } = JSON.parse(readFileSync(new URL("../../scripts/sender-claims-approved.json", import.meta.url), "utf8"));

const codes = siteLanguages.map((l) => l.code);
const strings = async (code: string): Promise<Record<string, string>> => (await import(`../../src/i18n/ui/${code}.ts`)).default;

test("the English lines are the approved words", async () => {
  const en = await strings("en");
  expect(en["download.requires.ios"]).toBe("Needs iOS or iPadOS 17 or later.");
  expect(en["roadmap.then"]).toBe("Then");
  // The audit line once the roadmap lists the review as 3.2: "planned", no longer "planned next" (owner, 25 November 2026)
  expect(en["security.audit.text"]).toBe("Doughnut Forge has not had an independent security audit. A full security review is planned.");
  expect(en["download.requires.android"]).toBe("Needs Android 10 or later.");
  expect(en["home.freeLine"]).toBe("On {free}, Doughnut Forge is free to download and use.");
  expect(en["faq.webview.q"]).toBe("The app asks me to update Android System WebView");
  expect(en["faq.webview.a"]).toBe(
    "Doughnut Forge uses Android System WebView, a free part of Android, to show its screens, and needs version 111 or later. If the phone's WebView is older, the app shows only a screen asking you to update it. Update Android System WebView from Google Play, then open Doughnut Forge again.",
  );
  expect(en["roadmap.format.text"]).toBe(
    "Every new file is signed by the person who made it, in a way designed to resist future quantum computers. The app names a contact as the sender only when the file is signed with the keys on that contact's new card. Every file made with an earlier version still opens.",
  );
  expect(en["faq.older.a"]).toBe(
    "Files and contact cards made with the latest version of Doughnut Forge do not open in older versions. Ask them to update the app once the update reaches their store. Every file made with an earlier version still opens in the latest one.",
  );
});

for (const code of codes) {
  test(`${code}: the new lines are there, and the old ties are gone`, async () => {
    const s = await strings(code);
    for (const key of ["download.requires.ios", "download.requires.android", "home.freeLine", "faq.webview.q", "faq.webview.a"]) {
      expect(s[key]?.trim(), key).toBeTruthy();
    }
    expect(s["home.freeLine"], "home.freeLine keeps its slot").toContain("{free}");
    expect(s["download.requires.android"], "the card has no WebView advice").not.toContain("WebView");
    expect(s["faq.webview.a"], "the answer names the update").toContain("Android System WebView");
    expect(s["faq.older.a"], "no .vlt2 in the older-versions answer").not.toContain(".vlt2");
    expect(s["roadmap.format.text"], "no .vlt2 in the roadmap's format entry").not.toContain(".vlt2");
    // The roadmap's "Then" heading (owner, 25 November 2026): its own word, not "Next" or "Later"
    expect(s["roadmap.then"]?.trim(), "roadmap.then").toBeTruthy();
    expect(s["roadmap.then"]).not.toBe(s["roadmap.next"]);
    expect(s["roadmap.then"]).not.toBe(s["roadmap.later"]);
    expect(s["roadmap.v32.title"], "roadmap.v32.title").toBe("Doughnut Forge 3.2");
  });
}

test("the free line waits for a phone store with 3.0, and the WebView answer for Android", () => {
  const stage: Record<string, string | undefined> = gated;
  expect(stage["home.freeLine"]).toBe("mobileFree");
  expect(stage["faq.webview.q"]).toBe("android");
  expect(stage["faq.webview.a"]).toBe("android");
});

// The roadmap headings read as a clear order Next, Then, Later (owner, 25 November 2026)
test("the four reworded roadmap headings", async () => {
  const fr = await strings("fr"), nl = await strings("nl"), ja = await strings("ja"), ms = await strings("ms");
  expect([fr["roadmap.next"], fr["roadmap.then"]]).toEqual(["À venir", "Ensuite"]);
  expect(nl["roadmap.next"]).toBe("Volgende");
  expect(ja["roadmap.later"]).toBe("さらに先");
  // "Akan datang" can read as "coming soon"; the heading promises no timing (owner, 25 November 2026)
  expect(ms["roadmap.later"]).toBe("Pada masa hadapan");
});

// The roadmap of 30 November 2026 (owner, final lines of 14:40; the second-lock line shortened 1 December 2026, owner's agreed wording): 3.1 next (four languages,
// private messages, extra protection for the people you trust), 3.2 then (pieces and keys that keep changing; it takes in the old 3.4), and later the security
// review as 3.3, the terminal tool as 4.0 and groups as 4.1
const ROADMAP_TITLES = {
  "roadmap.v31.title": "Doughnut Forge 3.1",
  "roadmap.v32.title": "Doughnut Forge 3.2",
  "roadmap.v33.title": "Doughnut Forge 3.3",
  "roadmap.v34.title": "Doughnut Forge 3.4",
  "roadmap.v4.title": "Doughnut Forge 4.0",
  "roadmap.v41.title": "Doughnut Forge 4.1",
};
const ROADMAP_LINES = {
  "roadmap.v31.text": "Four new languages, private messages, and extra protection for the people you trust.",
  "roadmap.v31.rtl": "Arabic, Hebrew, Persian and Urdu on iPhone, iPad and Android, laid out right to left.",
  "roadmap.v31.messages": "Private messages: write a message, add photos, videos or files, and send it as a small file. Only you and the people you choose can open it.",
  "roadmap.v31.unlocked": "A message is never saved unlocked: it shows on screen only while it is open.",
  "roadmap.v31.check": "Check a contact with a short code you pass on yourself.",
  "roadmap.v31.layer": "Once you have both typed each other's code, what you send each other gets extra protection, set up automatically.",
  "roadmap.v32.text": "More ways to keep your messages private.",
  "roadmap.v32.messages": "If you choose, send a message as three pieces, each a different way, say email, WhatsApp and a USB stick. As long as no one gets two of them, it stays private, even if encryption is broken one day.",
  "roadmap.v32.files": "Split a file into three pieces to keep in different places. As long as no one gets two of them, it stays private in the same way.",
  "roadmap.v32.keys": "Once you and a checked contact have both sent something, your messages use keys that change and are then thrown away. A copy someone saves stays private, even if they get your recovery words later.",
  "roadmap.v32.proof": "Messages between you and a checked contact prove to the two of you who sent them, and can't be used to prove it to anyone else.",
  "roadmap.v32.forget": "Choose a time after which your device forgets your messages with a contact.",
  "roadmap.v33.text": "Your conversations in one place, and messages that arrive by themselves through storage you choose.",
  "roadmap.v33.list": "All your conversations in one list, so you can carry on where you left off. They stay locked on your device.",
  "roadmap.v33.storage": "If you choose, pick a storage place you already use, and messages from your contacts appear in the app by themselves. Doughnut Forge still runs no servers.",
  "roadmap.v33.cloud": "Use a cloud you already have, or keep them on your own drive or server, where no company sees who you talk to.",
  "roadmap.v33.shareSheet": "Sending through the share sheet stays the default.",
  "roadmap.v34.text": "A release about strength, not new features.",
  "roadmap.v34.review": "A full security review of the whole app, from the encryption itself to how files arrive, open and are saved, approached the way an attacker would.",
  "roadmap.v34.fixes": "The fixes it leads to.",
  "roadmap.v34.paper": "The white paper updated to describe what changed.",
  "roadmap.v4.text": "For people who work in a terminal.",
  "roadmap.v4.cli": "Doughnut CLI, a command-line tool for Linux and Mac, using the same encryption and file format.",
  "roadmap.v4.identity": "Create your identity in the terminal, or restore it from your recovery words.",
  "roadmap.v4.split": "Split and rebuild your own files in the terminal.",
  "roadmap.v4.both": "Files and text encrypted in the app open with the tool, and the other way round.",
  "roadmap.v4.free": "Free to use.",
  "roadmap.v41.text": "Groups.",
  "roadmap.v41.make": "Make a group from your contacts and share it with the people in it.",
  "roadmap.v41.encrypt": "Encrypt a file or message for the whole group at once, or for a group and other contacts together.",
  "roadmap.v41.only": "Only the people in the group can open what is sent to it.",
};
test("the roadmap for release day: the owner's English lines", async () => {
  const en = await strings("en");
  for (const [key, text] of Object.entries(ROADMAP_LINES)) expect(en[key], key).toBe(text);
  expect(en["roadmap.v31.verify"], "renamed to roadmap.v31.check").toBeUndefined();
});

// Nothing on the roadmap changes before release day (Darren, 5 December 2026): each
// changed line is held until v31 and the live site keeps the roadmap of 30 November
const LIVE_LINES = {
  "roadmap.v31.check": "Verify a contact once with a short code you pass on yourself, and know it is really them.",
  "roadmap.v31.layer": "Everything you send them then gets a second lock. It is set up through the app's existing encryption.",
  "roadmap.v32.text": "Pieces, and keys that keep changing.",
  "roadmap.v32.messages": "If you choose, send a message as three pieces by different routes. As long as they travel separately, it stays private even if encryption is one day broken.",
  "roadmap.v32.files": "Split a file into three pieces to keep on different devices. As long as they are kept apart, it stays private in the same way.",
  "roadmap.v32.keys": "Messages to a verified contact use keys that keep changing, so someone who records them still cannot read them if your identity keys are taken later.",
  "roadmap.v32.proof": "In one-to-one conversations with a verified contact, messages prove to the two of you who sent them, and to no one else.",
  "roadmap.v32.forget": "Have your device forget messages with a verified contact after a time you choose.",
  "roadmap.v33.text": "A release about strength, not new features.",
};
test("until release day the roadmap keeps the lines of 30 November, held until v31", async () => {
  const stages = gated as Record<string, string>;
  const before = JSON.parse(readFileSync(new URL("../../src/i18n/before/en.json", import.meta.url), "utf8")) as Record<string, string>;
  for (const [key, text] of Object.entries(LIVE_LINES)) {
    expect(stages[key], key).toBe("v31");
    expect(before[key], key).toBe(text);
  }
  for (const key of ["roadmap.v33.list", "roadmap.v33.storage", "roadmap.v33.cloud", "roadmap.v33.shareSheet", "roadmap.v34.title", "roadmap.v34.text"]) expect(stages[key], key).toBe("v31");
});
for (const code of codes) {
  test(`${code}: the roadmap for release day is there, with Doughnut CLI by name`, async () => {
    const s = await strings(code);
    for (const key of Object.keys(ROADMAP_LINES)) expect(s[key]?.trim(), key).toBeTruthy();
    for (const [key, title] of Object.entries(ROADMAP_TITLES)) expect(s[key], key).toBe(title);
    expect(s["roadmap.v4.cli"]).toContain("Doughnut CLI");
  });
}

// The sender check sets aside exactly the approved contact lines, in each
// language as the site shows them (owner, 30 November 2026)
for (const code of codes) {
  test(`${code}: the sender check's approved lines are this language's roadmap lines`, async () => {
    const s = await strings(code);
    const before = JSON.parse(readFileSync(new URL(`../../src/i18n/before/${code}.json`, import.meta.url), "utf8")) as Record<string, string>;
    // Until v31 the live lines, as before/ keeps them; from v31 the lines of 3 December
    expect(senderApproved.lines[code] ?? senderApproved.lines.en, "live").toEqual(senderApproved.keys.map((key) => before[key] ?? s[key]));
    expect(senderApproved.v31.lines[code] ?? senderApproved.v31.lines.en, "v31").toEqual(senderApproved.keys.map((key) => s[key]));
  });
}

// The network paragraph and tile go live with the mobile pricing stage as they are:
// the final white paper says the same (principle 1: the store's own app and the
// operating system talk to the store), so nothing holds them any more (owner, 26 November 2026)
for (const code of codes) {
  test(`${code}: the network lines carry no white paper marker`, async () => {
    const s = await strings(code);
    for (const key of ["technical.network.none", "technical.glance.network"]) expect(s[key], key).not.toContain("PENDING-WHITEPAPER-PDF");
  });
}

// The white paper is a translated page: every language has its own, with hreflang (owner, 26 November 2026)
test("the white paper is one of the translated pages", async () => {
  // Read as text: the module imports JSON the test runner cannot load (check-hreflang checks the built pages)
  const list = readFileSync("src/i18n/alternates.ts", "utf8").match(/export const translatedPages = \[([\s\S]*?)\];/)![1]!;
  expect(list).toContain('"security/white-paper/"');
});

// The claims review of 26 November 2026: the folders line, the pre-3.0 quantum limit and
// the press screenshots named as Doughnut Forge 2, in every language
for (const code of codes) {
  test(`${code}: the claims review lines are there`, async () => {
    const s = await strings(code);
    for (const key of ["features.folders", "technical.limits.quantum.label", "technical.limits.quantum.text"]) expect(s[key]?.trim(), key).toBeTruthy();
    expect(s["press.shots.text"]).toContain("Doughnut Forge 2");
  });
}

// Owner, 27 November 2026: the security page promises a reply, not a time; Russian and
// Hindi use the app's word for "account"; Japanese uses the app's ビデオ for "video"
test("en: every security report gets a reply, with no promised time", async () => {
  const en = await strings("en");
  const line = Object.values(en).find((s) => s.includes("Every report gets a reply"));
  expect(line).toContain("Every report gets a reply.");
  expect(line).not.toMatch(/within \d+ days/);
});
test("ru and hi: the app's word for account, everywhere", async () => {
  for (const file of ["src/i18n/ui/ru.ts", "src/i18n/before/ru.json"]) {
    const text = readFileSync(file, "utf8");
    expect(text, file).not.toMatch(/аккаунт|учётн/i);
  }
  for (const file of ["src/i18n/ui/hi.ts", "src/i18n/before/hi.json", "src/content/legal/privacy/hi.json"]) expect(readFileSync(file, "utf8"), file).not.toContain("अकाउंट");
});
test("ja: ビデオ, never 動画", async () => {
  for (const file of ["src/i18n/ui/ja.ts", "src/i18n/before/ja.json", "src/content/legal/privacy/ja.json"]) expect(readFileSync(file, "utf8"), file).not.toContain("動画");
});

// No page warns about files from versions before 0.4.41: no release before it was used
// by anyone else (owner, 27 November 2026)
for (const code of codes) {
  test(`${code}: no warning about versions before 0.4.41`, async () => {
    for (const [key, text] of Object.entries(await strings(code))) expect(text, key).not.toContain("0.4.41");
  });
}


// The built site shows each launch stage only once its data says so
// (src/data/release.json, tests/checks/release-stages.spec.ts): before a stage,
// nothing of it is on any page, and after it, all of it is.
import { expect, test } from "../support/browser";
import release from "../../src/data/release.json" with { type: "json" };
import { pricingSplit } from "../../src/data/pricing";
import { platforms } from "../../src/data/stores";
import { gated } from "../../src/i18n/gated";
import { each } from "../support/each";
import { reached, uiNow } from "../support/release";

// 3.0 is live: every store on sale sells it, and Android is on sale
const v3 = () => reached("all3") && reached("android");

const PLAY = 'a[href^="https://play.google.com/store/apps/details?id=com.darrencorbett.doughnutforge.mobile&hl="]';

test("Android stage: the Play badge and Android in the platform lists", async ({ page }) => {
  const on = reached("android");
  await page.goto("/download/");
  await expect(page.locator(`.card[data-platform="android"] ${PLAY}`)).toHaveCount(on ? 1 : 0);
  await page.goto("/");
  await expect(page.locator("main")).toContainText(await uiNow("en", "home.summary"));
  expect((await uiNow("en", "home.summary")).includes("Android")).toBe(on);
  await page.goto("/security/technical-details/");
  expect((await page.locator("main").innerText()).includes("fingerprint or face unlock"), "Android unlock row").toBe(on);
  // The owner's Android restore line (mailbox Q5): a new Android phone starts empty
  await page.goto("/support/");
  expect((await page.locator("main").textContent())!.includes("On Android, a new phone starts empty"), "Android restore line").toBe(on);
  await page.goto("/roadmap/");
  // From 3.0, Android is a line in the Doughnut Forge 3.0 entry instead (roadmap.md)
  await expect(page.locator(`[data-roadmap="${on ? "shipped" : "next"}"] h3`, { hasText: "Doughnut Forge for Android" })).toHaveCount(v3() ? 0 : 1);
});

// Encrypting text and sharing it through the share sheet shipped on Android in
// 3.0.0 (owner, 19 November 2026), so the lines that say files and text can be
// shared name Android only once it is on sale
test("Android stage: the lines about sharing files and text name Android", async ({ page }) => {
  const on = reached("android");
  const description = page.locator('meta[name="description"]');
  for (const [path, keys] of [
    ["/", ["meta.home.description", "home.lead", "home.what.text"]],
    ["/features/", ["meta.features.description", "features.lead"]],
  ] as const) {
    await page.goto(path);
    const main = (await page.locator("main").textContent())!.replace(/\s+/g, " ");
    const meta = (await description.getAttribute("content"))!;
    for (const key of keys) {
      const text = await uiNow("en", key);
      expect(text.includes("Android"), key).toBe(on);
      expect(key.startsWith("meta.") ? meta : main, key).toContain(text);
    }
  }
  await page.goto("/blog/share-encrypted-files/");
  const cta = await uiNow("en", "blog.cta.text");
  expect(cta.includes("Android"), "blog.cta.text").toBe(on);
  await expect(page.locator("main")).toContainText(cta);
});

test("first 3.0 store: the FAQs on new contact codes and older apps", async ({ page }) => {
  const on = reached("first3");
  await page.goto("/support/");
  for (const question of ["Why did my contact code change?", "Why can someone not open a file I sent?"]) {
    await expect(page.locator("main summary", { hasText: question }), question).toHaveCount(on ? 1 : 0);
  }
  const data = (await page.locator('script[type="application/ld+json"]').allTextContents()).join(" ");
  expect(data.includes("Why did my contact code change?"), "FAQPage data").toBe(on);
  // Older files: every .vlt2 file still opens in 3.0 (it no longer reads .vlt1, which the site never names)
  await page.goto("/security/technical-details/");
  const technical = await page.locator("main").innerText();
  // True of every version, so not held for a stage; no warning about versions before 0.4.41,
  // which nobody else ever used (owner, 27 November 2026)
  expect(technical, "older files line").toContain("Every .vlt2 file made by an earlier version still opens in the current version.");
  expect(technical).not.toContain("0.4.41");
  expect(technical).not.toContain(".vlt1");
});

test("every store has 3.0: the new format's copy and the white paper", async ({ page }) => {
  const on = reached("all3");
  await page.goto("/security/technical-details/");
  const technical = await page.locator("main").innerText();
  expect(technical.includes("ML-DSA-87"), "ML-DSA-87").toBe(on);
  expect(technical.includes("256 MiB"), "Argon2id 256 MiB").toBe(on);
  // The exact count of old-card recipients, and no forward secrecy (white paper 4.3, 8.2)
  expect(technical.includes("known only by an old contact card shows exactly"), "old-card count").toBe(on);
  expect(technical.includes("Anyone who later gets your recovery words."), "forward secrecy limit").toBe(on);
  await page.goto("/security/");
  await expect(page.locator("main")).toContainText(await uiNow("en", "security.quantum.title"));
  // The owner's stage-3 headline (20 November 2026), never "Post-quantum encryption and signatures"
  // From 3.1 the headline passes the mum test: "Built for the long term" (security.quantum.title, v31)
  expect((await uiNow("en", "security.quantum.title")).includes("protection designed for the quantum age")).toBe(on && !reached("v31"));
  expect(await uiNow("en", "security.quantum.title")).not.toMatch(/encryption and signatures/i);
  // The white paper: its page, its PDF and every link to it
  await expect(page.locator('a[href="/security/white-paper/"]')).toHaveCount(on ? 2 : 0);
  for (const path of ["/security/white-paper/", "/security/white-paper/doughnut-forge-white-paper-en.pdf"]) {
    expect((await page.request.get(path)).status(), path).toBe(on ? 200 : 404);
  }
  // Every language has its own paper and PDF, linked from its own pages and named in
  // the English paper's hreflang list (owner, 26 November 2026)
  for (const code of ["de", "ja", "zh-CN"]) {
    const base = `/${code.toLowerCase()}/security/white-paper/`;
    for (const path of [base, `${base}doughnut-forge-white-paper-${code}.pdf`]) expect((await page.request.get(path)).status(), path).toBe(on ? 200 : 404);
    await page.goto(`/${code.toLowerCase()}/security/`);
    await expect(page.locator(`a[href="${base}"]`), `${code}: links to its own paper`).toHaveCount(on ? 2 : 0);
  }
  if (on) {
    await page.goto("/security/white-paper/");
    await expect(page.locator('link[rel="alternate"][hreflang="de"]')).toHaveAttribute("href", "https://doughnut-forge.app/de/security/white-paper/");
  }
  await page.goto("/roadmap/");
  await expect(page.locator('[data-roadmap="shipped"] h3', { hasText: "A new file format" })).toHaveCount(on && !v3() ? 1 : 0);
});

// The roadmap from roadmap.md once 3.0 is live: every store sells 3.0 and Android
// is on sale. The 3.0 entry (v2, approved by Darren 21 November 2026), then 3.1
// next and 4.0 later (v3, approved by Darren 23 November 2026), word for word.
// The security review replaces the independent security audit, and the Security
// and Technical details pages link to it; until then the audit stays under Later.
test("3.0 live: the roadmap from roadmap.md", async ({ page }) => {
  const on = v3();
  await page.goto("/roadmap/");
  const entry = (status: string, title: string) => page.locator(`[data-roadmap="${status}"] > .items > li`, { has: page.locator("h3", { hasText: new RegExp(`^${title}$`) }) });
  const shipped = entry("shipped", "Doughnut Forge 3\\.0");
  await expect(shipped).toHaveCount(on ? 1 : 0);
  await expect(page.locator('[data-roadmap="next"] h2')).toHaveText("Next");
  await expect(page.locator('[data-roadmap="later"] h2')).toHaveText("Later");
  const next = await page.locator('[data-roadmap="next"] h3').allInnerTexts();
  const later = await page.locator('[data-roadmap="later"] h3').allInnerTexts();
  if (!on) {
    expect(next).toContain("Smaller improvements");
    expect(later).toEqual(["Independent security audit"]);
    await expect(page.locator('[data-roadmap="then"]')).toHaveCount(0);
    return;
  }
  await expect(shipped.locator(".points li")).toHaveText([
    "Doughnut Forge is now on Android, as well as iPhone, iPad, Mac and Windows.",
    "On iPhone, iPad and Android, Doughnut Forge is free to download and use, including text encryption and opening anything sent to you. Encrypting files, photos and videos is a one-time purchase.",
    "Files made with this version use post-quantum encryption and signatures.",
    "When a contact sends you a file made with this version, and their contact card is up to date, you see their name when you open it.",
    "Who sent a file is sealed inside it: only the people who can open the file can see it.",
    "Contact cards have a new version. Ask your contacts to share their card with you again, and share your new card with them.",
    "Everyone you share files with needs Doughnut Forge 3.0 or later to open them. Older files still open as before.",
  ]);
  // From release day the roadmap is the one in "3.1 released: the roadmap for release day" below
  if (reached("v31")) return;
  // Next 3.1, Then 3.2, Later 3.3, 4.0 and 4.1, each with a summary line (owner, final lines of 30 November 2026, 14:40)
  const release = async (status: string, title: string, summary: string, points: string[]) => {
    const item = entry(status, title.replace(".", "\\."));
    await expect(item.locator(":scope > p")).toHaveText(summary);
    await expect(item.locator(".points li")).toHaveText(points);
  };
  expect(next).toEqual(["Doughnut Forge 3.1"]);
  await release("next", "Doughnut Forge 3.1", "Four new languages, private messages, and extra protection for the people you trust.", [
    "Arabic, Hebrew, Persian and Urdu on iPhone, iPad and Android, laid out right to left.",
    "Private messages: write a message, add photos, videos or files, and send it as a small file. Only you and the people you choose can open it.",
    "A message is never saved unlocked: it shows on screen only while it is open.",
    "Verify a contact once with a short code you pass on yourself, and know it is really them.",
    "Everything you send them then gets a second lock. It is set up through the app's existing encryption.",
  ]);
  await expect(page.locator('[data-roadmap="then"] h2')).toHaveText("Then");
  expect(await page.locator('[data-roadmap="then"] h3').allInnerTexts()).toEqual(["Doughnut Forge 3.2"]);
  await release("then", "Doughnut Forge 3.2", "Pieces, and keys that keep changing.", [
    "If you choose, send a message as three pieces by different routes. As long as they travel separately, it stays private even if encryption is one day broken.",
    "Split a file into three pieces to keep on different devices. As long as they are kept apart, it stays private in the same way.",
    "Messages to a verified contact use keys that keep changing, so someone who records them still cannot read them if your identity keys are taken later.",
    "In one-to-one conversations with a verified contact, messages prove to the two of you who sent them, and to no one else.",
    "Have your device forget messages with a verified contact after a time you choose.",
  ]);
  // Shipped, Next, Then, Later, in that order
  expect(await page.locator("[data-roadmap]").evaluateAll((s) => s.map((e) => e.getAttribute("data-roadmap")))).toEqual(["shipped", "next", "then", "later"]);
  expect(later).toEqual(["Doughnut Forge 3.3", "Doughnut Forge 4.0", "Doughnut Forge 4.1"]);
  await release("later", "Doughnut Forge 3.3", "A release about strength, not new features.", [
    "A full security review of the whole app, from the encryption itself to how files arrive, open and are saved, approached the way an attacker would.",
    "The fixes it leads to.",
    "The white paper updated to describe what changed.",
  ]);
  await release("later", "Doughnut Forge 4.0", "For people who work in a terminal.", [
    "Doughnut CLI, a command-line tool for Linux and Mac, using the same encryption and file format.",
    "Create your identity in the terminal, or restore it from your recovery words.",
    "Split and rebuild your own files in the terminal.",
    "Files and text encrypted in the app open with the tool, and the other way round.",
    "Free to use.",
  ]);
  await release("later", "Doughnut Forge 4.1", "Groups.", [
    "Make a group from your contacts and share it with the people in it.",
    "Encrypt a file or message for the whole group at once, or for a group and other contacts together.",
    "Only the people in the group can open what is sent to it.",
  ]);
  await expect(page.locator("main")).not.toContainText(/audit/i);
  await expect(page.locator("#security-review")).toHaveText(
    "A full security review of the whole app, from the encryption itself to how files arrive, open and are saved, approached the way an attacker would.",
  );
});

// The roadmap on release day (v31), word for word: Darren's final lines of 3 December
// (3.1 and 3.2) and 6 December (3.3); the old 3.3, the security review, becomes 3.4 with
// its words unchanged and keeps its #security-review anchor; 4.0 and 4.1 unchanged
test("3.1 released: the roadmap for release day", async ({ page }) => {
  test.skip(!reached("v31"), "the roadmap changes on release day");
  await page.goto("/roadmap/");
  const entry = (status: string, title: string) => page.locator(`[data-roadmap="${status}"] > .items > li`, { has: page.locator("h3", { hasText: new RegExp(`^${title.replace(".", "\\.")}$`) }) });
  const release = async (status: string, title: string, summary: string, points: string[]) => {
    const item = entry(status, title);
    await expect(item.locator(":scope > p")).toHaveText(summary);
    await expect(item.locator(".points li")).toHaveText(points);
  };
  expect(await page.locator('[data-roadmap="shipped"] h3').allInnerTexts()).toEqual(["Doughnut Forge 3.1", "Doughnut Forge 3.0", "Doughnut Forge 2"]);
  await release("shipped", "Doughnut Forge 3.1", "Four new languages, private messages, and extra protection for the people you trust.", [
    "Arabic, Hebrew, Persian and Urdu on iPhone, iPad and Android, laid out right to left.",
    "Private messages: write a message, add photos, videos or files, and send it as a small file. Only you and the people you choose can open it.",
    "A message is never saved unlocked: it shows on screen only while it is open.",
    "Check a contact with a short code you pass on yourself.",
    "Once you have both typed each other's code, what you send each other gets extra protection, set up automatically.",
  ]);
  expect(await page.locator('[data-roadmap="next"] h3').allInnerTexts()).toEqual(["Doughnut Forge 3.2"]);
  await release("next", "Doughnut Forge 3.2", "More ways to keep your messages private.", [
    "If you choose, send a message as three pieces, each a different way, say email, WhatsApp and a USB stick. As long as no one gets two of them, it stays private, even if encryption is broken one day.",
    "Split a file into three pieces to keep in different places. As long as no one gets two of them, it stays private in the same way.",
    "Once you and a checked contact have both sent something, your messages use keys that change and are then thrown away. A copy someone saves stays private, even if they get your recovery words later.",
    "Messages between you and a checked contact prove to the two of you who sent them, and can't be used to prove it to anyone else.",
    "Choose a time after which your device forgets your messages with a contact.",
  ]);
  expect(await page.locator('[data-roadmap="then"] h3').allInnerTexts()).toEqual(["Doughnut Forge 3.3"]);
  await release("then", "Doughnut Forge 3.3", "Your conversations in one place, and messages that arrive by themselves through storage you choose.", [
    "All your conversations in one list, so you can carry on where you left off. They stay locked on your device.",
    "If you choose, pick a storage place you already use, and messages from your contacts appear in the app by themselves. Doughnut Forge still runs no servers.",
    "Use a cloud you already have, or keep them on your own drive or server, where no company sees who you talk to.",
    "Sending through the share sheet stays the default.",
  ]);
  expect(await page.locator('[data-roadmap="later"] h3').allInnerTexts()).toEqual(["Doughnut Forge 3.4", "Doughnut Forge 4.0", "Doughnut Forge 4.1"]);
  await release("later", "Doughnut Forge 3.4", "A release about strength, not new features.", [
    "A full security review of the whole app, from the encryption itself to how files arrive, open and are saved, approached the way an attacker would.",
    "The fixes it leads to.",
    "The white paper updated to describe what changed.",
  ]);
  await expect(page.locator("#security-review")).toHaveText("A full security review of the whole app, from the encryption itself to how files arrive, open and are saved, approached the way an attacker would.");
});

// The audit line on the Security and Technical details pages links to the plan:
// the security review once 3.0 is live, the roadmap until then. In every language.
for (const prefix of ["", "/de", "/ja"]) {
  test(`the audit line links to the security review once 3.0 is live ${prefix || "/"}`, async ({ page }) => {
    const code = prefix ? prefix.slice(1) : "en";
    const href = `${prefix}/roadmap/${v3() ? "#security-review" : ""}`;
    for (const path of ["/security/", "/security/technical-details/"]) {
      await page.goto(`${prefix}${path}`);
      await expect(page.locator("main")).toContainText(await uiNow(code, "security.audit.text"));
      await expect(page.locator(`main a[href="${href}"]`), path).toHaveCount(1);
    }
    if (!v3()) return;
    await page.goto(href);
    await expect(page.locator("#security-review")).toHaveCount(1);
  });
}

// Once 3.0 is live the audit is no longer planned: the audit line, its heading
// and the roadmap's description say so in English, and the other languages follow.
// Until then every language keeps today's line, English too.
test("3.0 live: no independent audit is promised", async () => {
  const text = await uiNow("en", "security.audit.text");
  const meta = await uiNow("en", "meta.roadmap.description");
  expect(text.includes("One is planned"), "audit line").toBe(!v3());
  // Its heading too (Darren, 23 November 2026)
  expect(await uiNow("en", "security.audit.title")).toBe(v3() ? "No independent audit" : "Not audited yet");
  if (reached("android")) expect(meta).not.toMatch(/audit/i);
});

// Other languages keep their own earlier text, not the English
test("a gated string keeps its earlier text in German", async ({ page }) => {
  await page.goto("/de/security/");
  await expect(page.locator("main")).toContainText(await uiNow("de", "security.quantum.title"));
  await page.goto("/de/security/technical-details/");
  await expect(page.locator("main")).toContainText(await uiNow("de", "technical.stored.memory.text"));
});

// Posts follow the stages too (src/components/blog/Stage.astro)
test("posts: Android, the old-card line and post-quantum signatures follow their stages", async ({ page }) => {
  const text = async (path: string) => {
    await page.goto(path);
    return page.locator("main").innerText();
  };
  expect((await text("/blog/harvest-now-decrypt-later/")).includes("iPhone and iPad, Android, Mac and Windows"), "Android").toBe(reached("android"));
  const share = await text("/blog/share-encrypted-files/");
  expect(share.includes("Old card: ask for a new one"), "old card").toBe(reached("first3"));
  // The unknown-sender warning as each version shows it: 3.0's two lines once every store sells it
  expect(share.includes("The sender is not in your Contacts, or their contact card is out of date."), "3.0 warning").toBe(reached("all3"));
  expect(share.includes("Sender not shown"), "older files").toBe(reached("all3"));
  expect(share.includes("Encrypted by someone not in your Contacts"), "2.0 warning").toBe(!reached("all3"));
  const cryptomator = await text("/blog/doughnut-forge-vs-cryptomator/");
  expect(cryptomator.includes("Each new file is also signed by the person who made it"), "signatures").toBe(reached("all3"));
  // Never the withdrawn opening "post-quantum encryption and signatures" (owner, 20 November 2026)
  expect(cryptomator, "withdrawn wording").not.toContain("post-quantum encryption and signatures");
  // Copy sweep A1-4: from Android, Cryptomator is no longer the choice for Android users
  expect(cryptomator.includes("You use Linux or Android."), "Linux or Android").toBe(!reached("android"));
  // Copy sweep A1-3 and A1-8: Android named only from its stage; the forged-card line follows 3.0
  expect((await text("/blog/protect-personal-files-from-data-breaches/")).includes("Android phone"), "breaches post Android").toBe(reached("android"));
  expect((await text("/blog/share-encrypted-files/")).includes("the app refuses it"), "refuses").toBe(!reached("first3"));
});

// From 3.0.0 the phone and tablet apps are free to download and use, and
// encrypting files, photos and videos is a one-time purchase; Mac and Windows are
// paid apps, bought once in their stores (pricing-and-unlock.md v2, Darren
// 21 November 2026). Each card follows its own store; the site-wide lines switch
// at the mobile pricing stage.
test("mobile pricing stage: each card says how that platform is bought", async ({ page }) => {
  const { free, paid } = pricingSplit(platforms, release.storesWith3);
  await page.goto("/pricing/");
  for (const id of free) {
    await expect(page.locator(`.card[data-platform="${id}"] .status`), id).toHaveText(
      `Free to download and use from ${id === "android" ? "Google Play" : "the App Store"}, with a one-time purchase to encrypt files, photos and videos`,
    );
  }
  for (const id of paid) await expect(page.locator(`.card[data-platform="${id}"] .status`), id).toHaveText(/^One-time purchase from /);
});

test("mobile pricing stage: the site-wide price lines, the buying FAQ and the privacy line", async ({ page }) => {
  const on = reached("mobileFree");
  await page.goto("/pricing/");
  await expect(page.locator("h1")).toHaveText(on ? "No subscription." : "One-time purchase, never a subscription.");
  await page.goto("/support/");
  const questions = await page.locator("#faq summary, #faq h3").allInnerTexts();
  const asked = (q: string) => questions.some((text) => text.includes(q));
  expect(asked("What is the in-app purchase for?"), "purchase FAQ").toBe(on);
  expect(asked("What happens if my purchase is refunded?"), "refund FAQ").toBe(on);
  expect(asked("How do I encrypt files on my other devices?"), "restore FAQ").toBe(on);
  expect(asked("Does buying change on Mac or Windows?"), "desktop FAQ").toBe(on);
  // No iOS sales before 3.0, so no answer for earlier buyers, at any stage (owner, 22 November 2026)
  expect(asked("I bought Doughnut Forge for iPhone or iPad before"), "earlier buyers FAQ").toBe(false);
  const support = (await page.locator("main").textContent()) ?? "";
  expect(support, "earlier buyers answer").not.toMatch(/you keep everything|nothing to buy or restore/i);
  await page.goto("/privacy/");
  expect((await page.locator("main").innerText()).includes("Apple or Google keeps a record of the purchase"), "privacy purchase line").toBe(on);
});

// The copy style guide (copy-style.md v2): the free phrase word for word, after
// the free platforms, and Mac and Windows as paid apps, bought once in their stores.
// Never "unlock" for the purchase, and never "paid once" beside "one-time".
test("mobile pricing stage: the free phrase and the paid apps, in the guide's words", async ({ page }) => {
  test.skip(!reached("mobileFree"), "phones are not free yet");
  const { free } = pricingSplit(platforms, release.storesWith3);
  const devices = free.flatMap((id) => (id === "ios" ? ["iPhone", "iPad"] : ["Android"]));
  // From 3.1 the free phrase names messages (step 7b, PROVISIONAL until the app's final words)
  const what = reached("v31")
    ? ": write and reply to messages, and open anything sent to you. Encrypting files, and adding photos, videos or files to a message, is a one-time purchase."
    : ", including text encryption and opening anything sent to you. Encrypting files, photos and videos is a one-time purchase.";
  const on = `On ${devices.length > 2 ? `${devices.slice(0, -1).join(", ")} and ${devices.at(-1)}` : devices.join(" and ")}, Doughnut Forge is free to download and use${what}`;
  for (const path of ["/pricing/", "/support/", "/press/"]) {
    await page.goto(path);
    // textContent: the FAQ answers sit in closed <details>
    const main = ((await page.locator("main").textContent()) ?? "").replace(/\s+/g, " ");
    expect(main, path).toContain(on);
    expect(main, path).toContain("Mac and Windows are paid apps, bought once in");
    expect(main, path).not.toMatch(/\bunlock\w*[^.]*\b(?:purchase|buy)|\b(?:purchase|buy)\w*[^.]*\bunlock/i);
    expect(main, path).not.toContain("paid once");
  }
});

// The price lines carry {free}, {paid}, {stores} and {store} slots; every page that
// shows one fills them (the features FAQ showed "On {free}," at the mobile pricing stage)
test("no page shows an unfilled pricing slot", async ({ page }) => {
  for (const path of ["/", "/features/", "/pricing/", "/download/", "/support/", "/press/", "/de/features/", "/ja/features/"]) {
    await page.goto(path);
    const text = `${await page.title()}\n${(await page.locator("body").textContent()) ?? ""}`;
    expect(text, path).not.toMatch(/\{(?:free|paid|stores|store)\}/);
  }
});

// A store is named only once it sells the app: with only the App Store selling
// 3.0, the buying answers name no Google Play account (copy sweep A2-7)
test("mobile pricing stage: Google Play is named only once Android is on sale", async ({ page }) => {
  for (const path of ["/pricing/", "/support/"]) {
    await page.goto(path);
    if (!reached("android")) expect(await page.locator("main").innerText(), path).not.toContain("Google Play");
  }
});

// The network tile and paragraph say what the final white paper says (principle 1:
// the store's own app and the operating system talk to the store), so neither waits
// for a stage any more (owner, 26 November 2026; was held, copy sweep A2-11)
test("the network tile and paragraph are not held for a stage", async ({ page }) => {
  const stages = gated as Record<string, string>;
  for (const key of ["technical.glance.network", "technical.network.none"]) expect(stages[key], key).toBeUndefined();
  await page.goto("/security/technical-details/");
  expect((await page.locator("main").innerText()).includes("No network connections of its own")).toBe(true);
});

test("no English page says pay once, or that every platform is a one-time purchase, once phones are free", async ({ page }) => {
  const posts = ["can-whatsapp-read-my-messages", "doughnut-forge-vs-cryptomator", "doughnut-forge-vs-veracrypt", "encrypt-files-on-mac-without-cloud", "harvest-now-decrypt-later", "protect-personal-files-from-data-breaches"];
  for (const path of ["/", "/pricing/", "/download/", "/features/", "/support/", "/press/", ...posts.map((p) => `/blog/${p}/`)]) {
    await page.goto(path);
    const text = `${await page.title()}\n${await page.locator("body").innerText()}`;
    expect(text, path).not.toMatch(/\bpay once\b|the app is yours/i);
    if (reached("mobileFree")) expect(text, path).not.toMatch(/one-time purchase on each platform|for each platform you use|separate purchase from its own store\. Buying on iPhone/i);
  }
});

// From the first store with 3.0, the home page's v2 section and the features
// page's closing line no longer say "New in Doughnut Forge 2" or list only
// the v2 platforms (copy sweep A2-18; owner, 21 November 2026)
test("first 3.0 store: no \"New in Doughnut Forge 2\", and the features closing line follows", async ({ page }) => {
  const on = reached("first3");
  await page.goto("/");
  expect((await page.locator("#home-phones").innerText()).includes("New in Doughnut Forge 2"), "home v2 title").toBe(!on);
  await page.goto("/features/");
  const cta = await page.locator("section.cta .section-text").innerText();
  expect(cta.includes(await uiNow("en", on ? "features.cta.text" : "home.phones.text")), "features closing line").toBe(true);
  expect(cta.includes("A new look, an easier start"), "v2 line in the closing line").toBe(!on);
});

// The owner's picks of 24 November 2026 (REVIEW.md item 28)
test("download cards: one requirement line each, and the badge at the bottom", async ({ page }) => {
  await page.goto("/download/");
  for (const card of await each(page.locator(".card.on-sale"))) {
    await expect(card.locator("p.status")).toHaveCount(1);
    await expect(card.locator("p.status")).toHaveText(/^Needs /);
  }
  await expect(page.locator('.card[data-platform="ios"] p.status')).toHaveText("Needs iOS or iPadOS 17 or later.");
  await expect(page.locator(".card", { hasText: "WebView" })).toHaveCount(0);
});

// Folders are a Mac and Windows feature: under the feature list, the owner's approved
// line (A2-16, 21 November 2026, word for word), once Android is on sale (claims review, 26 November 2026)
test("Home and Features: folders are named as Mac and Windows only, once Android is on sale", async ({ page }) => {
  const LINE = "On iPhone, iPad and Android you encrypt and open files, photos and videos. Folders are encrypted and opened on Mac and Windows.";
  for (const path of ["/", "/features/"]) {
    await page.goto(path);
    await expect(page.locator("main p", { hasText: LINE }), path).toHaveCount(reached("android") ? 1 : 0);
  }
});

// The paper's limit for identities from before 3.0, in the list of what the app does not
// protect against, once the paper is published (claims review, 26 November 2026)
test("Technical details: the quantum limit for identities from before 3.0", async ({ page }) => {
  await page.goto("/security/technical-details/");
  const item = page.locator("main li", { hasText: "A future quantum computer, for an identity from before Doughnut Forge 3.0." });
  await expect(item).toHaveCount(reached("all3") ? 1 : 0);
  if (reached("all3")) await expect(item).toContainText("Only a new identity (new recovery words) protects later files.");
});

test("Home: the free line once a phone store sells 3.0, and only on Home", async ({ page }) => {
  const on = reached("mobileFree");
  const free = page.locator(".free-line");
  await page.goto("/");
  await expect(free).toHaveCount(on ? 1 : 0);
  if (on) await expect(free).toHaveText(/^On .+, Doughnut Forge is free to download and use\.$/);
  // Hero (a), owner 25 November 2026: with the free line the blue tagline goes; the grey summary stays
  await expect(page.locator(".hero .tagline")).toHaveCount(on ? 0 : 1);
  await expect(page.locator(".hero .summary")).toHaveCount(1);
  if (on) {
    const line = await free.boundingBox();
    const headline = await page.locator("#home-title").boundingBox();
    const summary = await page.locator(".hero .summary").boundingBox();
    expect(line!.y, "the free line sits directly under the headline").toBeGreaterThan(headline!.y + headline!.height - 1);
    expect(line!.y, "and above the summary").toBeLessThan(summary!.y);
  }
  for (const path of ["/download/", "/pricing/"]) {
    await page.goto(path);
    await expect(free).toHaveCount(0);
  }
});

test("Home: what is next, once the new roadmap is live", async ({ page }) => {
  await page.goto("/");
  const next = page.locator("#home-next");
  await expect(next).toHaveCount(v3() ? 1 : 0);
  if (!v3()) return;
  await expect(next).toHaveText("Next");
  const block = page.locator("section", { has: next });
  // On release day the block shows 3.2's agreed summary and its five lines (Darren, 7 December 2026)
  if (reached("v31")) {
    await expect(block.locator("h3")).toHaveText("Doughnut Forge 3.2");
    await expect(block.locator(".next-summary")).toHaveText("More ways to keep your messages private.");
    await expect(block.locator("li")).toHaveCount(5);
    await expect(block.locator("li").first()).toContainText("send a message as three pieces");
  } else {
    await expect(block.locator("h3")).toHaveText("Doughnut Forge 3.1");
    await expect(block.locator(".next-summary")).toHaveCount(0);
    await expect(block.locator("li")).toHaveText([
      "Arabic, Hebrew, Persian and Urdu on iPhone, iPad and Android, laid out right to left.",
      "Private messages: write a message, add photos, videos or files, and send it as a small file. Only you and the people you choose can open it.",
    ]);
  }
  // The security review stays on the roadmap page only (owner, 25 November 2026)
  await expect(block).not.toContainText("A full security review");
  await expect(block.locator('a[href="/roadmap/"]')).toHaveText("See the roadmap");
});

test("Support: the WebView answer once Android is on sale", async ({ page }) => {
  await page.goto("/support/");
  await expect(page.locator("#faq-webview")).toHaveCount(reached("android") ? 1 : 0);
  await expect(page.locator("main")).not.toContainText("(its name ends in .vlt2)");
});

test("Roadmap: the format entry, where it shows, does not tie .vlt2 to earlier versions", async ({ page }) => {
  const shown = reached("all3") && !v3();
  await page.goto("/roadmap/");
  const entry = page.locator('[data-roadmap="shipped"] li', { has: page.locator("h3", { hasText: "A new file format" }) });
  await expect(entry).toHaveCount(shown ? 1 : 0);
  if (shown) await expect(entry.locator("p")).toHaveText(/Every file made with an earlier version still opens\.$/);
  await expect(page.locator("main")).not.toContainText("(its name ends in .vlt2)");
});

// Store cards in two columns from desktop width on Download and Pricing (owner, 25 November
// 2026): phones on top at every stage (Android's card says "coming" until it is on sale),
// computers below; one column on phones.
for (const path of ["/download/", "/pricing/"]) {
  test(`${path}: store cards two by two at desktop width`, async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.goto(path);
    const boxes = await Promise.all((await each(page.locator(".cards > .card"), 4)).map(async (c) => ({ id: await c.getAttribute("data-platform"), box: (await c.boundingBox())! })));
    // Cards in one row can sit a fraction of a pixel apart (sub-pixel layout), so within 1px
    const sameLine = (a: number, b: number) => expect(Math.abs(a - b)).toBeLessThan(1);
    sameLine(boxes[0].box.y, boxes[1].box.y);
    sameLine(boxes[2].box.y, boxes[3].box.y);
    expect(boxes[2].box.y).toBeGreaterThan(boxes[0].box.y + 1);
    sameLine(boxes[2].box.x, boxes[0].box.x);
    expect(boxes.map((b) => b.id), "phones on top at every stage").toEqual(["ios", "android", "mac", "windows"]);
    await page.setViewportSize({ width: 390, height: 900 });
    const narrow = await Promise.all((await each(page.locator(".cards > .card"), 4)).map(async (c) => (await c.boundingBox())!.x));
    expect(new Set(narrow).size, "one column on a phone").toBe(1);
  });
}

// The harvest post's audit line follows the Security page from 3.0 (owner, 25 November 2026)
test("harvest post: the audit line from 3.0", async ({ page }) => {
  await page.goto("/blog/harvest-now-decrypt-later/");
  const main = page.locator("main");
  if (v3()) {
    await expect(main).toContainText("Doughnut Forge has not had an independent security audit. A full security review is planned (roadmap).");
    await expect(main).not.toContainText("One is planned");
  } else {
    await expect(main).toContainText("Doughnut Forge has not had an independent security audit yet. One is planned (roadmap).");
    await expect(main).not.toContainText("A full security review is planned");
  }
});

// The comparison posts' audit line follows the Security page from 3.0, as the harvest post does (owner, 1 December 2026)
for (const slug of ["doughnut-forge-vs-veracrypt", "doughnut-forge-vs-cryptomator"]) {
  test(`${slug}: the audit line from 3.0`, async ({ page }) => {
    await page.goto(`/blog/${slug}/`);
    const main = page.locator("main");
    if (v3()) {
      await expect(main).toContainText("Doughnut Forge has not had an independent security audit. A full security review is planned.");
      await expect(main).not.toContainText("independent security audit yet");
    } else {
      await expect(main).toContainText("It has had no independent security audit yet.");
      await expect(main).not.toContainText("A full security review is planned");
    }
  });
}

// Step 7b (owner, 3 December 2026): five new FAQ entries about messages and checking, from release day
const FAQ_V31 = ["send", "tick", "oneTimeCode", "fileCards", "photoDetails"];
test("3.1 released: the new FAQ entries on messages and checking", async ({ page }) => {
  const on = reached("v31");
  for (const id of FAQ_V31) for (const part of ["q", "a"]) expect((gated as Record<string, string>)[`faq.${id}.${part}`], `faq.${id}.${part}`).toBe("v31");
  await page.goto("/support/");
  for (const id of FAQ_V31) await expect(page.locator(`#faq-${id}`), id).toHaveCount(on ? 1 : 0);
});

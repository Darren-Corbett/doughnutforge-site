// The privacy policy (src/content/legal/privacy/, the source of truth since
// 13 November 2026): every language has the same parts and links as English,
// the website has its own section, the opening is about the app, and the
// built pages say exactly what the files say (scripts/check-privacy-wording.mjs).
import { expect, test } from "@playwright/test";
import { execFile } from "node:child_process";
import { readdirSync, readFileSync } from "node:fs";
import { promisify } from "node:util";
import { heldUntilV31, siteLanguages } from "../../src/i18n/site-languages";

const root = new URL("../../", import.meta.url).pathname;
const dir = `${root}src/content/legal/privacy/`;
type Policy = { links: Record<string, string>; strings: Record<string, string> };
const read = (code: string): Policy => JSON.parse(readFileSync(`${dir}${code}.json`, "utf8"));
const languages = siteLanguages;
const en = read("en");
const tokens = (s: string) => [...s.matchAll(/\[\[\/?(\w+)\]\]/g)].map((m) => m[0]).join("");
const ui = async (code: string, key: string): Promise<string> => {
  const own = (await import(`../../src/i18n/ui/${code}.ts`)).default as Record<string, string>;
  return own[key] ?? ((await import("../../src/i18n/ui/en.ts")).default as Record<string, string>)[key]!;
};

const WEBSITE = ["sec6Title", "sec6Counts", "sec6Never", "sec6Device", "sec6Processor", "sec6Basis", "sec6OptOut", "sec6Public", "sec6Hosting"];

test("every language has a policy file, and the only others are the languages that come with 3.1", () => {
  const files = readdirSync(dir).filter((f) => f.endsWith(".json"));
  for (const l of languages) expect(files, l.code).toContain(`${l.code}.json`);
  const others = files.filter((f) => !languages.some((l) => `${l.code}.json` === f)).map((f) => f.slice(0, -5));
  for (const code of others) expect(heldUntilV31, code).toContain(code);
});

test("the English opening is about the app, and the website has its own section", () => {
  expect(en.strings.hero).toContain("The Doughnut Forge app");
  expect(en.strings.hero).not.toContain("we do not collect");
  for (const key of WEBSITE) expect(en.strings[key], key).toBeTruthy();
  expect(en.strings.sec6Title).toBe("6. This Website");
  expect(en.strings.effectiveDate).toBe("Effective Date: November 2026");
});

test("no English sentence still says the website does not track or count", () => {
  const all = Object.values(en.strings).join(" ");
  expect(all).not.toContain("We do not add any tracking or analytics");
  expect(all).not.toContain("because we do not track you");
  expect(en.strings.sec2Desc).toContain("The Doughnut Forge app contains no");
});

// Owner, 14 November 2026: the opening says what the app is without
// "zero-knowledge", and section 2 names Google Play beside Apple and Microsoft
test("the opening and section 2 say what the owner approved", () => {
  expect(en.strings.hero).toContain("The Doughnut Forge app works on your device, with no account and no servers.");
  expect(en.strings.hero).not.toMatch(/zero-knowledge|architecture/i);
  expect(en.strings.sec2Desc).toContain("Apple App Store, Microsoft Store or Google Play, Apple, Microsoft or Google may provide the developer with aggregated statistics");
  expect(en.strings.sec2Desc).not.toContain("provide us");
});

test("the website section states each fact", () => {
  const s = en.strings;
  expect(s.sec6Counts).toContain("daily totals only");
  for (const fact of ["pages viewed", "language", "two-letter code, never a city", "domain only", "taps on store buttons", "never stored together"]) expect(s.sec6Counts, fact).toContain(fact);
  // The counter, not the website: GitHub may log IP addresses (sec6Hosting)
  for (const fact of ["The counter never keeps", "IP addresses", "browser identity strings", "full addresses", "times", "links one visit to another", "Neither the counter nor this website sets cookies"])
    expect(s.sec6Never, fact).toContain(fact);
  for (const fact of ["The counter stores nothing on your device", "opt-out flag", "build number", "session storage"]) expect(s.sec6Device, fact).toContain(fact);
  for (const fact of ["Cloudflare", "Workers and D1", "Western Europe", "IP address", "never reads or stores it", "report connection failures to Cloudflare", "[[cf]]"]) expect(s.sec6Processor, fact).toContain(fact);
  for (const fact of ["legitimate interest", "which pages help people", "13 months"]) expect(s.sec6Basis, fact).toContain(fact);
  for (const fact of ["Do Not Track", "Global Privacy Control", "JavaScript", "Content blockers", "[[stats]]the statistics page[[/stats]]"]) expect(s.sec6OptOut, fact).toContain(fact);
  for (const fact of ["[[stats]]the statistics page[[/stats]]", "analytics-worker/", "[[repo]]"]) expect(s.sec6Public, fact).toContain(fact);
});

for (const { code, path } of languages)
  test(`${code}: the same parts, links and link places as English`, async () => {
    const policy = read(code);
    expect(Object.keys(policy.strings).sort()).toEqual(Object.keys(en.strings).sort());
    expect(Object.keys(policy.links).sort()).toEqual(Object.keys(en.links).sort());
    for (const key of Object.keys(en.strings)) expect(tokens(policy.strings[key]!), `${code} ${key}`).toBe(tokens(en.strings[key]!));
    for (const key of Object.keys(en.links)) if (key !== "stats") expect(policy.links[key], `${code} ${key}`).toBe(en.links[key]);
    expect(policy.links.stats).toBe(path === "en" ? "/stats/" : `/${path}/stats/`);
    expect(policy.strings.sec2Desc, `${code} names Google Play`).toContain("Google Play");
    // The policy names the opt-out button by the words on it
    expect(policy.strings.sec6OptOut).toContain(await ui(code, "stats.optout.off"));
  });

test("the built privacy pages say exactly what the policy files say, in every language", async () => {
  const { stdout } = await promisify(execFile)(process.execPath, [`${root}scripts/check-privacy-wording.mjs`], { cwd: root });
  expect(stdout).toContain(`${languages.length} language(s)`);
  expect(stdout).toContain("0 differences from src/content/legal/privacy");
  expect(stdout).not.toContain("forge-privacy");
});

// From 3.0.0 the phone apps sell one in-app purchase, so the policy says what
// Apple and Google keep (owner, 20 November 2026); the line waits for its launch
// stage, and the wording check accepts it as missing only until then
test("the in-app purchase line is held back until the mobile pricing stage, in every language", () => {
  const held = (JSON.parse(readFileSync(`${dir}en.json`, "utf8")) as { held?: Record<string, string> }).held;
  expect(held).toEqual({ sec2Purchase: "mobileFree", sec1Permissions: "v31", sec1DescV31: "v31" });
  expect(en.strings.sec2Purchase).toBe(
    "If you buy the in-app purchase, Apple or Google keeps a record of the purchase under its own privacy policy. The developer does not receive your files, keys or contacts.",
  );
  for (const { code } of languages) expect(read(code).strings.sec2Purchase, code).toBeTruthy();
});

// Copy rules: the policy never says "we", "our" or "us" (it says "the
// developer"), and .vltc2 files are contact cards, not identities (owner, 21
// November 2026; copy sweep A1-5, A1-6)
test("the English policy says the developer, never we, and calls .vltc2 files contact cards", () => {
  for (const [key, text] of Object.entries(en.strings)) expect(text, key).not.toMatch(/\b(we|our|us)\b/i);
  expect(en.strings.sec1Desc).toContain('<code class="k1">.vltc2</code> contact cards');
});

// Section 1 says where the password and identity are kept on each platform (owner,
// 27 November 2026; white paper 9.2 and 9.4): never keys in the Keychain or Credential Manager
const SEC1 =
  'All cryptographic keys, <code class="k1">.vltc2</code> contact cards and <code class="k2">.vlt2</code> files generated by Doughnut Forge are stored exclusively on your local device. No information leaves your device unless you explicitly export and share a file yourself. On iPhone, iPad and Android, if you turn on Face ID, Touch ID, fingerprint or face unlock, your password is kept on the device, in the iOS Keychain or encrypted under an Android Keystore key. On iPhone and iPad, iOS may keep this saved password on the device after the app is deleted. It is never included in backups or moved to another device, and it is removed when you next set up Doughnut Forge. On Android it is removed when the app is uninstalled. On Mac and Windows your identity is stored only in the app\'s own settings file, encrypted with a key made from your password. It is never put in the Keychain or the Credential Manager. Uninstalling the app removes the software, but it does not remove files you have saved elsewhere on your device. You can delete these manually.';
for (const code of ["en", "en-US"])
  test(`${code}: section 1 says where the password and identity are kept`, () => {
    expect(read(code).strings.sec1Desc).toBe(SEC1);
  });


// From 3.1 the app can add photos and videos to a message and take them with the
// camera, so section 1 says what it asks for (final, app side 7 December 2026: on
// Android no prompts for photos, videos or the camera); held back until 3.1 is released
const PERMISSIONS =
  "The app asks for a permission only when it needs one, and says why in one line. On every device, you choose photos, videos and files in the system's own picker, and the app sees only what you pick: it does not ask for access to your photo library. On iPhone and iPad, it asks to use the camera and microphone only when you tap to take a photo or video; if you say no, everything else works. On Android, it shows no permission prompts for photos, videos or the camera: taking a photo hands over to your phone's own camera app. Nothing you choose or take leaves your device unless you send it yourself.";

test("the permissions paragraph is held back until 3.1 is released, in every language", () => {
  const held = (JSON.parse(readFileSync(`${dir}en.json`, "utf8")) as { held?: Record<string, string> }).held;
  expect(held?.sec1Permissions).toBe("v31");
  expect(en.strings.sec1Permissions).toBe(PERMISSIONS);
  for (const { code } of languages) expect(read(code).strings.sec1Permissions, code).toBeTruthy();
});

// From 3.1 section 1 also lists .vltm2 message files as kept on your device
// (Darren, 7 December 2026): sec1DescV31 replaces sec1Desc at v31 ("retired" is
// shown until its stage, "held" from it); every language names the file in code
test("section 1 lists message files from v31, replacing today's paragraph, in every language", () => {
  const policy = JSON.parse(readFileSync(`${dir}en.json`, "utf8")) as { retired?: Record<string, string> };
  expect(policy.retired).toEqual({ sec1Desc: "v31" });
  expect(en.strings.sec1DescV31).toBe(
    en.strings.sec1Desc!.replace(
      'contact cards and <code class="k2">.vlt2</code> files generated',
      'contact cards, <code class="k2">.vlt2</code> files and <code class="k3">.vltm2</code> message files generated',
    ),
  );
  for (const { code } of languages) expect(read(code).strings.sec1DescV31, code).toContain('<code class="k3">.vltm2</code>');
});

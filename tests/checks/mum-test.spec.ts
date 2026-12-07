// The mum test's word check (scripts/mum-test.mjs, run by scripts/check-copy.mjs):
// everyday copy from 3.1 never uses a word a visitor would have to look up, or a
// second name for something the app names (Darren, 3 and 7 December 2026). It reads
// the English as it will be at v31; until then it only reports.
import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";

const root = new URL("../../", import.meta.url).pathname;
type Mum = {
  mumHits: (text: string) => string[];
  inScopeKey: (key: string) => boolean;
  postText: (mdx: string) => { exempt: string | undefined; text: string };
  approved: (text: string, known: { text: string; reason: string }[]) => boolean;
};
const load = async () => (await import(`${root}scripts/mum-test.mjs`)) as Mum;

for (const [text, word] of [
  ["Everything you send them then gets a second lock.", "second lock"],
  ["Files keep their normal protection.", "normal protection"],
  ["Double the protection.", "Double"],
  ["Stronger encryption for everyone.", "Stronger"],
  ["Files from a verified contact open at once.", "verified"],
  ["Verify a contact with a code.", "Verify"],
  ["It uses a suite of methods.", "suite"],
  ["Each slot holds a key.", "slot"],
  ["The handover is automatic.", "handover"],
  ["It is built on lattice maths.", "lattice"],
  ["A hybrid of old and new.", "hybrid"],
  ["It uses post-quantum encryption.", "post-quantum"],
  ["Your keys stay with you.", "keys"],
  ["Put it in your vault.", "vault"],
  ["Military-grade encryption.", "Military-grade"],
  ["Try it today!", "!"],
  ["Quantum computers cannot touch the extra protection.", "quantum + extra protection"],
] as const)
  test(`flags "${word}"`, async () => {
    const { mumHits } = await load();
    expect(mumHits(text)).toContain(word);
  });

test("passes plain everyday words", async () => {
  const { mumHits } = await load();
  expect(mumHits("Check a contact with a short code you pass on yourself. Your identity stays with you.")).toEqual([]);
  // "quantum" alone, or "extra protection" alone, is fine
  expect(mumHits("Designed to keep your files private even against future quantum computers.")).toEqual([]);
  expect(mumHits("What you send each other gets extra protection, set up automatically.")).toEqual([]);
});

test("in scope: everyday keys, /hello and the FAQ; not the technical page, the Security page's technical parts, the white paper card or the roadmap", async () => {
  const { inScopeKey } = await load();
  for (const key of ["home.lead", "faq.storage.a", "hello.title", "meta.home.description", "security.keys.text"]) expect(inScopeKey(key), key).toBe(true);
  for (const key of ["technical.text.intro", "security.technical.text", "security.whitePaper.text", "roadmap.v32.keys"]) expect(inScopeKey(key), key).toBe(false);
});

test("a post's words are read as at v31: today's Stage text left out, its title and description included", async () => {
  const { postText } = await load();
  const mdx = `---\ntitle: "Keys and vaults"\ndescription: A plain guide.\ndraft: false\n---\nimport Stage from "../../../components/blog/Stage.astro";\n\n<Stage until="v31">old keys line</Stage><Stage from="v31">new identity line</Stage> See [the guide](/blog/some-vault-url/).`;
  const { exempt, text } = postText(mdx);
  expect(exempt).toBeUndefined();
  expect(text).toContain("Keys and vaults");
  expect(text).toContain("new identity line");
  expect(text).not.toContain("old keys line");
  expect(text).not.toContain("some-vault-url");
  expect(text).not.toContain("import Stage");
});

test("a post is exempt only with mumTest: exempt and a reason", async () => {
  const { postText } = await load();
  expect(postText(`---\ntitle: T\nmumTest: "exempt: technical explainer"\n---\nBody`).exempt).toBe("technical explainer");
  expect(postText(`---\ntitle: T\nmumTest: "exempt"\n---\nBody`).exempt).toBeUndefined();
});

const EXEMPT = [
  "quantum-safe-encryption-explained",
  "what-post-quantum-encryption-means-for-your-files",
  "harvest-now-decrypt-later",
  "offline-encryption-privacy",
  "is-a-password-protected-zip-file-secure",
  "does-encryption-protect-against-hackers",
  "doughnut-forge-vs-veracrypt",
  "doughnut-forge-vs-cryptomator",
  "whats-new-in-doughnut-forge-3-0",
];
test("the posts Darren named are exempt, each with a reason", async () => {
  const { postText } = await load();
  for (const slug of EXEMPT) expect(postText(readFileSync(`${root}src/content/blog/en/${slug}.mdx`, "utf8")).exempt, slug).toBeTruthy();
});

test("the approved exceptions: those Darren named (3 and 7 December), each with a reason, and no others", async () => {
  const known = JSON.parse(readFileSync(`${root}scripts/mum-test-known.json`, "utf8")) as { text: string; reason: string }[];
  expect(known.map((k) => k.text)).toEqual([
    "spare key",
    "keyboard shortcuts",
    "fingerprint or face unlock",
    "What does post-quantum encryption mean?",
    "faq.quantum.a",
    "security.report.include",
    "meta.technical.title",
    "meta.technical.description",
    "2-step verification",
    "Kim Key",
    "Keep the key with you",
    "store the key in the same cloud storage",
    "with the key in your hands",
    "may hold a key that could help recover files",
    "access tokens and keys",
  ]);
  for (const k of known) expect(k.reason.trim(), k.text).not.toBe("");
  const { approved } = await load();
  expect(approved("Hi Sam, the spare key is in the blue pot by the back door.", known)).toBe(true);
  expect(approved("Your keys stay with you.", known)).toBe(false);
});

// Rewritten for 3.1 (Darren, 7 December 2026): the Mac post says recovery words, and
// the WhatsApp post says what someone else can see, behind Stage until v31
test("the Mac and WhatsApp posts drop their key words at v31", () => {
  const mac = readFileSync(`${root}src/content/blog/en/encrypt-files-on-mac-without-cloud.mdx`, "utf8");
  expect(mac).toContain('<Stage from="v31">No one can unlock them for you, because your password and recovery words are never stored on a server.</Stage>');
  const whatsapp = readFileSync(`${root}src/content/blog/en/can-whatsapp-read-my-messages.mdx`, "utf8");
  expect(whatsapp).toContain('<Stage from="v31">what someone else can see</Stage>');
});

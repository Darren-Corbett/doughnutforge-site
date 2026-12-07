// The roadmap, security and technical details pages, in every language: the
// first two are linked from the footer, the roadmap says nothing it must not
// (dates, finding codes, versions) and marks every item not yet shipped as
// planned, the security page sends vulnerability reports to GitHub's private
// advisories, never to public issues, and the technical details page is linked
// from the security page and the FAQ and keeps every algorithm name in English.
import { expect, test } from "../support/browser";
import { siteLanguages } from "../../src/i18n/site-languages";
import { each } from "../support/each";
import { ui } from "../support/ui";
import { reached, uiNow } from "../support/release";
import { readFileSync } from "node:fs";
import { securityReviewPath } from "../../src/data/roadmap";
// The sender check's approved lines (scripts/sender-claims-approved.json), read when the tests run
const senderApproved: { keys: string[]; lines: Record<string, string[]> } = JSON.parse(readFileSync(new URL("../../scripts/sender-claims-approved.json", import.meta.url), "utf8"));

// LANGS narrows the run, as in the other layout tests ("en" for English)
const languages = siteLanguages.filter((l) => !process.env.LANGS || process.env.LANGS.split(",").includes(l.path));
const prefix = (l: (typeof languages)[number]) => (l.code === "en" ? "" : `/${l.path}`);
const ADVISORIES = "https://github.com/Darren-Corbett/forge-privacy/security/advisories/new";
const SECURITY_EMAIL = "support@doughnut-forge.app";
const SECTIONS = ["shipped", "next", "then", "later"];
const V31_POINTS = ["roadmap.v31.rtl", "roadmap.v31.messages", "roadmap.v31.unlocked", "roadmap.v31.check", "roadmap.v31.layer"];
// Names that stay untranslated on the technical details page, in every language;
// the new format's names appear once every store sells 3.0
const TECHNICAL_NAMES = ["AES-256-GCM", "X25519", "ML-KEM-768", ...(reached("all3") ? ["ML-KEM-1024", "ML-DSA-87"] : []), "Ed25519", "HKDF-SHA-256", "Argon2id", "BIP-39", "aes-gcm (RustCrypto)", "BEGIN FORGE ENCLAVE"];

for (const lang of languages) {
  test.describe(lang.code, () => {
    test(`footer links ${lang.code}`, async ({ page }) => {
      await page.goto(`${prefix(lang)}/`);
      await expect(page.locator(`footer a[href="${prefix(lang)}/roadmap/"]`)).toHaveCount(1);
      await expect(page.locator(`footer a[href="${prefix(lang)}/security/"]`)).toHaveCount(1);
      await expect(page.locator(`footer a[href="${prefix(lang)}/security/technical-details/"]`)).toHaveText(await ui(lang.code, "technical.title"));
    });

    test(`roadmap ${lang.code}`, async ({ page }) => {
      const res = await page.goto(`${prefix(lang)}/roadmap/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      // Shipped, next, then and later only, in that order; next and later always have items
      const sections = await page.locator("[data-roadmap]").evaluateAll((els) => els.map((e) => e.getAttribute("data-roadmap")));
      expect(sections.every((s) => SECTIONS.includes(s!)), `sections: ${sections}`).toBe(true);
      expect(sections).toEqual([...sections].sort((a, b) => SECTIONS.indexOf(a!) - SECTIONS.indexOf(b!)));
      expect(sections).toContain("next");
      expect(sections).toContain("later");
      // Next and Later say they are planned in their headings, so no item repeats it
      for (const status of ["next", "later"]) {
        await expect(page.locator(`[data-roadmap="${status}"] h2`)).toHaveText(await ui(lang.code, `roadmap.${status}`));
        expect(await page.locator(`[data-roadmap="${status}"] li`).count(), `${status} items`).toBeGreaterThan(0);
      }
      await expect(page.locator("[data-planned]")).toHaveCount(0);
      // Shipped, newest first: the new file format (once every store sells 3.0),
      // Android (once on sale) and Doughnut Forge 2; next, Android until then, and
      // smaller improvements. Nothing describes internal security work (owner,
      // 10 November 2026).
      // Once 3.0 is live, one Doughnut Forge 3.0 entry takes the place of both (src/data/roadmap.ts)
      // On release day 3.1 joins them, newest first (v31)
      const shipped = reached("live3")
        ? [...(reached("v31") ? ["roadmap.v31.title"] : []), "roadmap.v3.title", "roadmap.v2.title"]
        : [...(reached("all3") ? ["roadmap.format.title"] : []), ...(reached("android") ? ["roadmap.android.title"] : []), "roadmap.v2.title"];
      const next = reached("live3") ? [reached("v31") ? "roadmap.v32.title" : "roadmap.v31.title"] : [...(reached("android") ? [] : ["roadmap.android.title"]), "roadmap.small.title"];
      await expect(page.locator('[data-roadmap="shipped"] h3')).toHaveText(await Promise.all(shipped.map((k) => ui(lang.code, k))));
      await expect(page.locator('[data-roadmap="next"] h3')).toHaveText(await Promise.all(next.map((k) => ui(lang.code, k))));
      // The roadmap of 30 November 2026 (owner): 3.2 then; 3.3, 4.0 and 4.1 later; 3.1's points
      // in the owner's order; the security review keeps its anchor for Security and Technical details
      // On release day (v31): 3.1 shipped, 3.2 next, the new 3.3 then, and 3.4 (the security review), 4.0 and 4.1 later
      if (reached("live3")) {
        const v31 = reached("v31");
        const then = v31 ? "roadmap.v33.title" : "roadmap.v32.title";
        const later = [v31 ? "roadmap.v34.title" : "roadmap.v33.title", "roadmap.v4.title", "roadmap.v41.title"];
        await expect(page.locator('[data-roadmap="then"] h3')).toHaveText([await uiNow(lang.code, then)]);
        await expect(page.locator('[data-roadmap="later"] h3')).toHaveText(await Promise.all(later.map((k) => uiNow(lang.code, k))));
        const v31Points = page.locator(`[data-roadmap="${v31 ? "shipped" : "next"}"] > .items > li`, { has: page.locator("h3", { hasText: await ui(lang.code, "roadmap.v31.title") }) }).locator(".points li");
        await expect(v31Points).toHaveText(await Promise.all(V31_POINTS.map((k) => uiNow(lang.code, k))));
        await expect(page.locator('[data-roadmap="later"] #security-review')).toHaveText(await uiNow(lang.code, "roadmap.v34.review"));
      }
      // The Doughnut Forge 2 entry lists its highlights
      expect(await page.locator('[data-roadmap="shipped"] .points li').count(), "v2 highlights").toBeGreaterThan(0);
      // No dates, finding codes or version numbers, in any language
      const text = await page.locator("main").innerText();
      expect(text).not.toMatch(/\b20\d\d\b/);
      expect(text).not.toMatch(/\d{4}-\d{2}-\d{2}/);
      expect(text).not.toMatch(/\b[CHML]\d+\b/);
      expect(text).not.toMatch(/\d+\.\d+\.\d+/);
      // "Verified" only in the owner's approved contact lines (scripts/sender-claims-approved.json)
      const unapproved = senderApproved.lines.en.reduce((rest, line) => rest.replace(line, ""), text);
      if (lang.code === "en") expect(unapproved).not.toMatch(/severity|branch|weakness|finding|audited|verified|military/i);
    });

    // All three pages exist in every language: hreflang lists them all, and the
    // language menu goes to the same page, not each language's home page
    test(`roadmap, security and technical details hreflang and language menu ${lang.code}`, async ({ page }) => {
      for (const path of ["/roadmap/", "/security/", "/security/technical-details/"]) {
        await page.goto(`${prefix(lang)}${path}`);
        await expect(page.locator('link[rel="alternate"][hreflang="x-default"]'), `${path} x-default`).toHaveAttribute("href", `https://doughnut-forge.app${path}`);
        for (const l of siteLanguages) {
          await expect(page.locator(`link[rel="alternate"][hreflang="${l.hreflang}"]`), `${path} hreflang ${l.hreflang}`).toHaveAttribute(
            "href",
            `https://doughnut-forge.app${prefix(l)}${path}`,
          );
          await expect(page.locator(`details.lang-switch .panel a[hreflang="${l.hreflang}"]`), `${path} menu ${l.hreflang}`).toHaveAttribute("href", `${prefix(l)}${path}`);
        }
      }
    });

    test(`security ${lang.code}`, async ({ page }) => {
      const res = await page.goto(`${prefix(lang)}/security/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      // Reports go to private advisories, in a new tab, never to public issues
      const report = page.locator(`main a[href="${ADVISORIES}"]`);
      expect(await report.count()).toBeGreaterThan(0);
      for (const a of await each(report)) {
        await expect(a).toHaveAttribute("target", "_blank");
        await expect(a).toHaveAttribute("rel", /noopener/);
      }
      await expect(page.locator('main a[href*="/issues"]')).toHaveCount(0);
      // Or by email (decision 1), the address written out in every language
      const email = page.locator(`main a[href="mailto:${SECURITY_EMAIL}"]`);
      await expect(email).toHaveCount(1);
      await expect(email).toHaveText(SECURITY_EMAIL);
      // The page links to the roadmap, where the planned audit is listed
      await expect(page.locator(`main a[href="${prefix(lang)}/${securityReviewPath}"]`)).toHaveCount(1);
      if (lang.code === "en") {
        const text = await page.locator("main").innerText();
        expect(text).not.toMatch(/military|unbreakable|guarantee|verified sender|has been audited|was audited/i);
        expect(text).not.toMatch(/\bwe\b|n't\b/i);
      }
    });

    test(`technical details ${lang.code}`, async ({ page }) => {
      const res = await page.goto(`${prefix(lang)}/security/technical-details/`);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      // A name with a Finnish ending ("BEGIN FORGE ENCLAVE -rivin") is joined with no-break spaces (src/middleware.ts)
      const text = (await page.locator("main").innerText()).replaceAll("\u00a0", " ");
      for (const name of TECHNICAL_NAMES) expect(text, name).toContain(name);
      // Four facts at a glance, then an "On this page" list that reaches every section
      await expect(page.locator(".glance li")).toHaveCount(4);
      const targets = await page.locator("nav ol a").evaluateAll((as) => as.map((a) => a.getAttribute("href")));
      expect(targets.length).toBeGreaterThan(5);
      for (const href of targets) await expect(page.locator(`main h2${href}`), href!).toHaveCount(1);
      // Every section ends with a way back to that list, in the page language
      const back = page.locator('main a[href="#toc"]');
      await expect(back).toHaveCount(targets.length);
      for (const link of await each(back, targets.length)) await expect(link).toHaveText(await ui(lang.code, "technical.back"));
      // The settings, unlock, visibility and library facts are tables, each with column headers
      await expect(page.locator("main table")).toHaveCount(4);
      for (const table of await each(page.locator("main table"), 4)) await expect(table.locator('thead th[scope="col"]')).toHaveCount(2);
      // The page describes the app as it is, not one release of it
      expect(text).not.toContain("0.4.46");
      // It says plainly that there has been no audit yet, and links to the plan: the
      // security review on the roadmap once 3.0 is live (src/data/roadmap.ts)
      expect(text).toContain(await uiNow(lang.code, "security.audit.text"));
      await expect(page.locator(`main a[href="${prefix(lang)}/${securityReviewPath}"]`)).toHaveCount(1);
      if (lang.code === "en") {
        // "does not guarantee" is a limit the page must state, never a promise
        expect(text).not.toMatch(/military|unbreakable|(?<!not )guarantee|verified sender|has been audited|was audited|open.source|certified|passphrase/i);
        expect(text).not.toMatch(/\bwe\b|n't\b/i);
      }
    });

    test(`technical details is linked from security and the FAQ ${lang.code}`, async ({ page }) => {
      const href = `${prefix(lang)}/security/technical-details/`;
      await page.goto(`${prefix(lang)}/security/`);
      await expect(page.locator(`main a[href="${href}"]`)).toHaveCount(1);
      await page.goto(`${prefix(lang)}/support/`);
      await expect(page.locator(`#faq a[href="${href}"]`)).toHaveCount(1);
    });

    test(`FAQ answers why not a messaging app ${lang.code}`, async ({ page }) => {
      await page.goto(`${prefix(lang)}/support/`);
      const question = await ui(lang.code, "faq.messaging.q");
      await expect(page.locator("#faq")).toContainText(question);
      const jsonLd = await page.locator('script[type="application/ld+json"]').allTextContents();
      const faq = jsonLd.map((j) => JSON.parse(j)).find((j) => j["@type"] === "FAQPage");
      expect(faq.mainEntity.map((q: { name: string }) => q.name)).toContain(question);
    });
  });
}

// The two posts on how the encryption works point technical readers to the details
for (const slug of ["quantum-safe-encryption-explained", "offline-encryption-privacy", "can-whatsapp-read-my-messages"]) {
  test(`blog post ${slug} links to the technical details`, async ({ page }) => {
    await page.goto(`/blog/${slug}/`);
    expect(await page.locator('main a[href="/security/technical-details/"]').count()).toBeGreaterThan(0);
  });
}

// The messaging post points to the FAQ answer it expands on
test("blog post can-whatsapp-read-my-messages links to the FAQ", async ({ page }) => {
  await page.goto("/blog/can-whatsapp-read-my-messages/");
  expect(await page.locator('main a[href="/support/#faq"]').count()).toBeGreaterThan(0);
});

test("security.txt", async ({ request }) => {
  const res = await request.get("/.well-known/security.txt");
  expect(res.status()).toBe(200);
  const body = await res.text();
  expect(body).toContain(`Contact: ${ADVISORIES}`);
  expect(body).toContain("Policy: https://doughnut-forge.app/security/");
  // The white paper is named once it is published
  expect(body.includes("Policy: https://doughnut-forge.app/security/white-paper/"), "white paper policy").toBe(reached("all3"));
  expect(body).toContain("Canonical: https://doughnut-forge.app/.well-known/security.txt");
  expect(body).not.toContain("/issues");
  // RFC 9116: one Expires, in the future and no more than a year ahead
  const expires = [...body.matchAll(/^Expires: (.+)$/gm)].map((m) => Date.parse(m[1]!));
  expect(expires).toHaveLength(1);
  expect(expires[0]! > Date.now()).toBe(true);
  expect(expires[0]! - Date.now()).toBeLessThanOrEqual(366 * 24 * 3600 * 1000);
});

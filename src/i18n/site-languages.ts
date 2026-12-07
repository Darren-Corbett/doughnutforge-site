// The languages the site builds. Arabic, Hebrew, Persian and Urdu come with 3.1:
// until the v31 stage (src/data/release.json) they get no pages and appear in no
// picker, header, footer, hreflang, sitemap or feed. scripts/check-held-urls.mjs
// fails the build if one of their pages is built early.
// Plain imports only, so build scripts can load this file with Node.
import languageData from "./languages.json" with { type: "json" };
import release from "../data/release.json" with { type: "json" };

export const heldUntilV31 = ["ar", "he", "fa", "ur"];

export const siteLanguages = languageData.languages.filter((l) => release.v31 || !heldUntilV31.includes(l.code));

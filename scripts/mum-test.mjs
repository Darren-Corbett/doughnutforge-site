// The mum test's word check (Darren, 3 and 7 December 2026), run by check-copy.mjs.
// From 3.1, everyday copy never uses a word a visitor would have to look up, or a
// second name for something the app names: "Would my mum manage this?" Approved
// exceptions, each with a reason, are in scripts/mum-test-known.json.
//
// In scope: the site's strings as English will read at v31 (src/i18n/ui/en.ts),
// except the technical page, the Security page's technical parts, the white paper
// card and the roadmap (its hits are only listed); /hello; and the blog posts, unless
// a post's front matter says mumTest: "exempt: <reason>".

const WORDS = [
  "second lock",
  "normal protection",
  "double",
  "stronger",
  "verif\\p{L}*",
  "suites?",
  "slots?",
  "handovers?",
  "lattice",
  "hybrid",
  "post-quantum",
  "key\\p{L}*",
  "vaults?",
  "military-grade",
];
const WORD = new RegExp(`(?<![\\p{L}\\p{N}-])(?:${WORDS.join("|")})(?![\\p{L}\\p{N}])`, "giu");
const sentencesOf = (text) => text.split(/(?<=[.?!])\s+/u);

/** The words in a text that fail the mum test, as written */
export const mumHits = (text) => [
  // A CamelCase name (an icon or component in a post) is code, not words a visitor reads
  ...[...text.matchAll(WORD)].map((m) => m[0]).filter((w) => !/^\p{Lu}\p{Ll}+\p{Lu}/u.test(w)),
  ...(/!(?=\s|$|["”’)])/u.test(text) ? ["!"] : []),
  // "Quantum" never describes the extra protection
  ...sentencesOf(text).filter((s) => /quantum/i.test(s) && /extra protection/i.test(s)).map(() => "quantum + extra protection"),
];

/** Whether a site string is everyday copy the mum test covers */
export const inScopeKey = (key) => !/^(?:technical\.|security\.technical|security\.whitePaper|roadmap\.)/.test(key);

/** A text with its approved exceptions taken out */
const withoutApproved = (text, known) => known.reduce((t, k) => t.split(k.text).join(" "), text);

/** Whether a text passes once its approved exceptions are taken out */
export const approved = (text, known) => mumHits(withoutApproved(text, known)).length === 0;

/** The hits left in a text once its approved exceptions are taken out */
export const openHits = (text, known) => mumHits(withoutApproved(text, known));

/**
 * A post as a visitor reads it at v31: its title and description, and its body
 * without imports, link addresses or the text that Stage shows only until a stage
 * (every such stage is reached by v31). `exempt` is the reason, when it has one.
 */
export const postText = (mdx) => {
  const [, front = "", body = mdx] = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/.exec(mdx) ?? [];
  const field = (name) => new RegExp(`^${name}:\\s*(.*)$`, "m").exec(front)?.[1]?.trim().replace(/^"(.*)"$/, "$1");
  const exempt = /^exempt:\s*(\S.*)$/.exec(field("mumTest") ?? "")?.[1];
  const text = body
    .replace(/^import .*$/gm, "")
    .replace(/<Stage until="[^"]*">[\s\S]*?<\/Stage>/g, "")
    .replace(/<\/?Stage[^>]*>/g, "")
    .replace(/```[\s\S]*?```/g, "")
    .replace(/\]\([^)]*\)/g, "]");
  return { exempt, text: [field("title"), field("description"), text].filter(Boolean).join("\n\n") };
};

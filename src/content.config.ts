// Blog posts: one Markdown or MDX file per post per language, in src/content/blog/<lang>/.
// MDX is for posts with figures (src/components/blog/).
// Every field below is required unless marked optional, so a post missing its
// search phrase or date fails the build. The author is always the organisation
// (src/layouts/Post.astro), so posts carry no author field.
import { defineCollection } from "astro:content";
import { glob, type Loader } from "astro/loaders";
import { z } from "astro/zod";
import { reached } from "./data/stages";

const BASE = "./src/content/blog";
const posts = glob({ pattern: "*/[^_]*.{md,mdx}", base: BASE });

// The glob loader warns on every build while the blog has no posts yet, so it
// only runs once a post file exists. (In `npm run dev`, restart after adding the first post.)
const hasPosts = Object.keys(import.meta.glob("./content/blog/*/[^_]*.{md,mdx}")).length > 0;
const loader: Loader = {
  name: "blog-posts",
  load: async (context) => (hasPosts ? posts.load(context) : context.store.clear()),
};

const blog = defineCollection({
  loader,
  schema: ({ image }) =>
    z.object({
      title: z.string().max(70),
      description: z.string().min(50).max(160),
      /** The one main search phrase the post answers */
      keyphrase: z.string(),
      date: z.coerce.date(),
      updated: z.coerce.date().optional(),
      /** Among posts with the same date, the higher number is listed first */
      sameDayOrder: z.number().int().optional(),
      /** New posts start as drafts; they are published only after approval */
      draft: z.boolean().default(true),
      /** Held until this release stage is reached (src/data/stages.ts): the 3.0 launch posts went live with the launch; the 3.1 post goes live on release day (v31) */
      stage: z.enum(["android", "mobileFree", "first3", "all3", "live3", "v31"]).optional(),
      /** Out of the mum test's word check (scripts/mum-test.mjs), always with a reason: "exempt: <reason>" */
      mumTest: z.string().regex(/^exempt: \S/).optional(),
      image: image().optional(),
      imageAlt: z.string().optional(),
      lang: z.string(),
      /** The title and description from release day (src/data/stages.ts), approved with 3.1 */
      v31: z
        .object({ title: z.string().optional(), description: z.string().optional() })
        .optional(),
    })
    // From v31 a post shows its release-day title and description, everywhere it is read
    .transform((data) => (reached("v31") && data.v31 ? { ...data, ...data.v31 } : data)),
});

// The security white paper: one Markdown file per language, in
// src/content/white-paper/<lang code>.md. English is the reference; each
// translation says so. Its PDF is made from the built page
// (scripts/make-white-paper-pdf.mjs) and checked by scripts/check-white-paper.mjs.
// Its texts come in once every store sells 3.0 (src/data/stages.ts); until then
// the collection is empty.
const whitePaper = defineCollection({
  // Ids keep the file name's case ("es-MX", not Astro's default "es-mx"), so each
  // language's page finds its own text
  loader: reached("all3")
    ? glob({ pattern: "*.md", base: "./src/content/white-paper", generateId: ({ entry }) => entry.replace(/\.md$/, "") })
    : () => [],
  schema: z.object({
    title: z.string().max(70),
    description: z.string().min(50).max(160),
    lead: z.string(),
    /** The link to this language's PDF */
    pdf: z.string(),
    /** Translations only: "This is a translation. The English version is the reference." */
    reference: z.string().optional(),
    lang: z.string(),
  }),
});

export const collections = { blog, whitePaper };

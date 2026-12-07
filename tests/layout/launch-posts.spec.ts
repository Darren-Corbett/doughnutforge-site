// Posts held for a release stage (owner, 1 December 2026: the 3.0 launch posts
// go live with the launch). A post whose front matter names a `stage` is on the
// site, in the blog list and in the feed only once that stage is reached
// (src/data/stages.ts); before that its page does not exist.
import { expect, test } from "../support/browser";
import { readdirSync, readFileSync } from "node:fs";
import { reached } from "../support/release";
import type { Stage } from "../../src/data/stages";

const blogDir = new URL("../../src/content/blog/en/", import.meta.url).pathname;
const frontMatter = (file: string) => readFileSync(`${blogDir}${file}`, "utf8").split(/^---$/m)[1]!;
const field = (fm: string, name: string) => new RegExp(`^${name}:\\s*(.+)$`, "m").exec(fm)?.[1]?.trim().replace(/^["']|["']$/g, "");
const posts = readdirSync(blogDir)
  .filter((f) => /^[^_].*\.mdx?$/.test(f))
  .map((f) => ({ slug: f.replace(/\.mdx?$/, ""), fm: frontMatter(f) }));

// The 3.0 launch posts (the third independently reviewed at the owner's request), each held until 3.0 is live
const LAUNCH_POSTS = ["whats-new-in-doughnut-forge-3-0", "how-to-encrypt-a-file-on-your-phone", "what-post-quantum-encryption-means-for-your-files"];

test("every approved 3.0 launch post is published and held until 3.0 is live", () => {
  for (const slug of LAUNCH_POSTS) {
    const post = posts.find((p) => p.slug === slug);
    expect(post, slug).toBeTruthy();
    expect(field(post!.fm, "draft"), `${slug} draft`).toBe("false");
    expect(field(post!.fm, "stage"), `${slug} stage`).toBe("live3");
  }
});

// The 3.1 post (owner, 7 December 2026) is held until release day, whether or not it is approved yet
test("the 3.1 post is held until 3.1 is out", () => {
  const post = posts.find((p) => p.slug === "whats-new-in-doughnut-forge-3-1");
  expect(post, "whats-new-in-doughnut-forge-3-1").toBeTruthy();
  expect(field(post!.fm, "stage")).toBe("v31");
});

for (const post of posts.filter((p) => field(p.fm, "stage") && field(p.fm, "draft") === "false")) {
  const stage = field(post.fm, "stage") as Stage;
  const shown = reached(stage);
  test(`${post.slug} is ${shown ? "shown" : "held"} at this stage (${stage})`, async ({ page, request }) => {
    const res = await page.goto(`/blog/${post.slug}/`);
    expect(res?.status()).toBe(shown ? 200 : 404);
    if (shown) await expect(page.locator("h1")).toHaveText(field(post.fm, "title")!);
    await page.goto("/blog/");
    await expect(page.locator(`main a[href="/blog/${post.slug}/"]`)).toHaveCount(shown ? 1 : 0);
    const feed = await (await request.get("/rss.xml")).text();
    expect(feed.includes(`/blog/${post.slug}/`), "in the feed").toBe(shown);
  });
}

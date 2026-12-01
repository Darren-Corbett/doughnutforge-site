// The public roadmap: shipped, next, then and later, and nothing else. Items not yet
// shipped are always shown as planned, with no dates. When an item ships, change
// its status here; its wording stays the same in every language. Doughnut Forge 2
// is built from roadmap-status.md in the v2 website pack, and its points are the
// short changelog, from the release notes.
import type { UiKey } from "../i18n";
import { reached } from "./stages";

export type RoadmapStatus = "shipped" | "next" | "then" | "later";

export type RoadmapItem = { status: RoadmapStatus; title: UiKey; text?: UiKey; points?: UiKey[] };

export const roadmapStatuses: RoadmapStatus[] = ["shipped", "next", "then", "later"];

// Once 3.0 is live the roadmap is the owner's order of 30 November 2026: one 3.0 entry
// (v2, approved by Darren 21 November 2026), then 3.1 next (four new languages, private
// messages and extra protection for the people you trust), 3.2 then (pieces and keys
// that keep changing; it takes in the old 3.4), and later 3.3 (the security review,
// formerly 3.2), 4.0 (the terminal tool) and 4.1 (groups, formerly 3.3), each with a
// summary line. Until then the new format and Android ship by stage (src/data/stages.ts).
const v3 = reached("live3");

/** Anchors on single points, so other pages can link to them */
export const pointIds: Partial<Record<UiKey, string>> = { "roadmap.v33.review": "security-review" };

/** Where the audit line on the Security and Technical details pages links: the security review once it is on the roadmap */
export const securityReviewPath = v3 ? "roadmap/#security-review" : "roadmap/";

const V3: RoadmapItem = {
  status: "shipped",
  title: "roadmap.v3.title",
  points: ["roadmap.v3.android", "roadmap.v3.free", "roadmap.v3.format", "roadmap.v3.sender", "roadmap.v3.sealed", "roadmap.v3.cards", "roadmap.v3.older"],
};

const AFTER_3: RoadmapItem[] = [
  {
    status: "next",
    title: "roadmap.v31.title",
    text: "roadmap.v31.text",
    points: ["roadmap.v31.rtl", "roadmap.v31.messages", "roadmap.v31.unlocked", "roadmap.v31.verify", "roadmap.v31.layer"],
  },
  {
    status: "then",
    title: "roadmap.v32.title",
    text: "roadmap.v32.text",
    points: ["roadmap.v32.messages", "roadmap.v32.files", "roadmap.v32.keys", "roadmap.v32.proof", "roadmap.v32.forget"],
  },
  { status: "later", title: "roadmap.v33.title", text: "roadmap.v33.text", points: ["roadmap.v33.review", "roadmap.v33.fixes", "roadmap.v33.paper"] },
  { status: "later", title: "roadmap.v4.title", text: "roadmap.v4.text", points: ["roadmap.v4.cli", "roadmap.v4.identity", "roadmap.v4.split", "roadmap.v4.both", "roadmap.v4.free"] },
  { status: "later", title: "roadmap.v41.title", text: "roadmap.v41.text", points: ["roadmap.v41.make", "roadmap.v41.encrypt", "roadmap.v41.only"] },
];

const BEFORE_3: RoadmapItem[] = [
  { status: "next", title: "roadmap.small.title", text: "roadmap.small.text" },
  { status: "later", title: "roadmap.audit.title", text: "roadmap.audit.text" },
];

export const roadmap: RoadmapItem[] = [
  ...(v3 ? [V3] : []),
  ...(reached("all3") && !v3 ? [{ status: "shipped", title: "roadmap.format.title", text: "roadmap.format.text" } as const] : []),
  ...(reached("android") && !v3 ? [{ status: "shipped", title: "roadmap.android.title" } as const] : []),
  {
    status: "shipped",
    title: "roadmap.v2.title",
    text: "roadmap.v2.text",
    points: [
      "v2.notes.reset",
      "v2.notes.words",
      "v2.notes.start",
      "v2.notes.design",
      "home.v2.cancel.text",
      "v2.notes.backups",
      "v2.notes.ios",
      "v2.notes.desktop",
    ],
  },
  ...(reached("android") ? [] : [{ status: "next", title: "roadmap.android.title" } as const]),
  // The 3.0.1 maintenance items are left out on purpose (roadmap.md). The security
  // review replaces the independent security audit (Darren, 23 November 2026).
  ...(v3 ? AFTER_3 : BEFORE_3),
];

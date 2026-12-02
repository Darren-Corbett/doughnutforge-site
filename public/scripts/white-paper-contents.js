// The white paper's "On this page" list marks the section being read: the last
// section whose heading has passed the top quarter of the screen (owner, 2 December 2026).
const links = new Map([...document.querySelectorAll("nav.contents a")].map((a) => [a.hash.slice(1), a]));
const headings = [...document.querySelectorAll(".paper h2[id]")].filter((h) => links.has(h.id));
let current = null;
let queued = false;
const mark = () => {
  queued = false;
  const line = innerHeight / 4;
  const reading = headings.findLast((h) => h.getBoundingClientRect().top <= line) ?? headings[0];
  const link = reading && links.get(reading.id);
  if (link === current) return;
  current?.removeAttribute("aria-current");
  link?.setAttribute("aria-current", "location");
  current = link;
};
const queue = () => {
  if (!queued) requestAnimationFrame(mark);
  queued = true;
};
mark();
addEventListener("scroll", queue, { passive: true });
addEventListener("resize", queue);

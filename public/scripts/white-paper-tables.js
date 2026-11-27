// A white paper table wider than the screen scrolls sideways in its own box; it can then
// be reached and scrolled by keyboard. A table that fits gets no extra tab stop.
const tables = document.querySelectorAll(".paper table");
const markScrolling = () => {
  for (const table of tables) {
    if (table.scrollWidth > table.clientWidth) table.tabIndex = 0;
    else table.removeAttribute("tabindex");
  }
};
markScrolling();
addEventListener("resize", markScrolling);

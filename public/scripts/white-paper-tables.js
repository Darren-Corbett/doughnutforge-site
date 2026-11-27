// A white paper table or diagram wider than the screen scrolls sideways in its own box; it
// can then be reached and scrolled by keyboard. One that fits gets no extra tab stop.
const boxes = document.querySelectorAll(".paper table, .paper figure.diagram");
const markScrolling = () => {
  for (const box of boxes) {
    if (box.scrollWidth > box.clientWidth) box.tabIndex = 0;
    else box.removeAttribute("tabindex");
  }
};
markScrolling();
addEventListener("resize", markScrolling);

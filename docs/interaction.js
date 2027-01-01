"use strict";

// Each plate is a reading selector. Original content remains readable without JavaScript.
document.querySelectorAll("[data-gallery]").forEach(gallery => {
  const controls = gallery.querySelector(".exhibit-controls");
  const buttons = Array.from(gallery.querySelectorAll("[data-choice]"));
  const panels = Array.from(gallery.querySelectorAll("[data-panel]"));
  const marks = Array.from(gallery.querySelectorAll("[data-mark]"));
  if (!controls || !buttons.length || buttons.length !== panels.length ||
      buttons.some(button => !panels.some(panel => panel.id === button.getAttribute("aria-controls")))) return;

  function select(button) {
    const id = button.getAttribute("aria-controls");
    buttons.forEach(candidate => candidate.setAttribute("aria-pressed", String(candidate === button)));
    panels.forEach(panel => { panel.hidden = panel.id !== id; });
    marks.forEach(mark => mark.toggleAttribute("data-active", mark.getAttribute("data-mark") === id));
  }

  buttons.forEach(button => button.addEventListener("click", () => select(button)));
  marks.forEach(mark => {
    const button = buttons.find(candidate => candidate.getAttribute("aria-controls") === mark.getAttribute("data-mark"));
    if (button) mark.addEventListener("click", () => select(button));
  });
  select(buttons.find(button => button.getAttribute("aria-controls") === gallery.getAttribute("data-initial")) || buttons[0]);
  controls.hidden = false;
  gallery.setAttribute("data-ready", "");
});

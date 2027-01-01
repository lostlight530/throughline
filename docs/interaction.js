"use strict";

// All records remain visible if JavaScript is unavailable.
document.querySelectorAll(".research-map").forEach(map => {
  const controls = map.querySelector(".map-choices");
  const buttons = Array.from(map.querySelectorAll("[data-map-choice]"));
  const panels = Array.from(map.querySelectorAll(".map-panel"));
  if (!controls || !buttons.length || buttons.length !== panels.length ||
      buttons.some(button => !panels.some(panel => panel.id === button.getAttribute("aria-controls")))) return;

  function select(button) {
    const id = button.getAttribute("aria-controls");
    buttons.forEach(candidate => candidate.setAttribute("aria-pressed", String(candidate === button)));
    panels.forEach(panel => { panel.hidden = panel.id !== id; });
  }

  buttons.forEach(button => button.addEventListener("click", () => select(button)));
  select(buttons[0]);
  controls.hidden = false;
});

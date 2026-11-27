// --- Imports ---
import * as selectors from "./selectors.js";

// --- Prevent background scrolling ---
function preventPanelBackgroundScroll(event) {
  if (
    selectors.settingsOverlay.style.display !== "flex" &&
    selectors.helpOverlay.style.display !== "flex" &&
    selectors.locationsOverlay.style.display !== "block"
  ) {
    return;
  }

  if (
    selectors.locationsOverlay.contains(event.target) ||
    selectors.settingsPanel.contains(event.target) ||
    selectors.helpPanel.contains(event.target) ||
    selectors.helpInfoOverlay.contains(event.target)
  ) {
    return;
  }
  event.preventDefault();
}

document.addEventListener("wheel", preventPanelBackgroundScroll, {
  capture: true,
  passive: false,
});

document.addEventListener("touchmove", preventPanelBackgroundScroll, {
  capture: true,
  passive: false,
});

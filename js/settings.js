// --- Imports ---
import * as selectors from "./selectors.js";

// --- Private variable ---
let settingsOverlayOpener;

// --- Private functions ---
function handleOptionSelection(options) {
  options.forEach((option) => {
    option.addEventListener("click", () => {
      options.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      });

      option.classList.add("active");
      option.setAttribute("aria-pressed", "true");
    });
  });
}

// --- Settings overlay: open and close ---
selectors.openSettingsButton.addEventListener("click", (event) => {
  selectors.settingsOverlay.style.display = "flex";
  document.documentElement.classList.add("settings-open");
  settingsOverlayOpener = event.currentTarget;
  selectors.settingsOverlay.focus();
});

selectors.closeSettingsButton.addEventListener("click", () => {
  selectors.settingsOverlay.style.display = "none";
  document.documentElement.classList.remove("settings-open");
  settingsOverlayOpener.focus();
});

// --- Settings overlay: keyboard navigation ---
document.addEventListener("keydown", (event) => {
  if (selectors.settingsOverlay.style.display !== "flex") return;
  if (event.key === "Escape") {
    selectors.settingsOverlay.style.display = "none";
    document.documentElement.classList.remove("settings-open");

    settingsOverlayOpener.focus();
    return;
  }

  if (event.key === "Tab") {
    const firstElement = selectors.settingsFocusableButtons[0];
    const lastElement =
      selectors.settingsFocusableButtons[
        selectors.settingsFocusableButtons.length - 1
      ];

    if (
      event.shiftKey &&
      (document.activeElement === firstElement ||
        document.activeElement === selectors.settingsOverlay)
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

// --- Settings overlay: outside click ---
document.addEventListener("click", (event) => {
  if (!event.isTrusted) return;
  if (selectors.settingsOverlay.style.display !== "flex") return;

  if (
    !selectors.settingsPanel.contains(event.target) &&
    !selectors.openSettingsButton.contains(event.target)
  ) {
    selectors.settingsOverlay.style.display = "none";
    document.documentElement.classList.remove("settings-open");
    settingsOverlayOpener.focus();
  }
});

// --- Settings options: active state ---
handleOptionSelection(selectors.temperatureOptions);
handleOptionSelection(selectors.forecastOptions);

// --- Settings options: temperature ---
selectors.temperatureOptions.forEach((option) => {
  option.addEventListener("click", () => {
    if (option.dataset.unit === "C") {
      selectors.celsiusButton.click();
    } else if (option.dataset.unit === "F") {
      selectors.fahrenheitButton.click();
    }
  });
});

// --- Settings options: forecast ---
selectors.forecastOptions.forEach((option) => {
  option.addEventListener("click", () => {
    if (option.dataset.view === "today") {
      selectors.todayBtn.click();
    } else if (option.dataset.view === "week") {
      selectors.weekBtn.click();
    }
  });
});

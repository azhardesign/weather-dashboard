// --- Imports ---
import * as selectors from "./selectors.js";

// --- Private variable ---
let helpTrigger = null;
let helpInfoTrigger = null;

// --- Help overlay: open and close ---
selectors.openHelpButton.addEventListener("click", (event) => {
  selectors.helpOverlay.style.display = "flex";
  document.documentElement.classList.add("help-open");
  helpTrigger = event.currentTarget;
  selectors.closeHelpButton.focus();
});

selectors.closeHelpButton.addEventListener("click", () => {
  selectors.helpOverlay.style.display = "none";

  document.documentElement.classList.remove("help-open");

  selectors.helpInfoOverlay.style.display = "none";
  selectors.helpPanel.inert = false;
  helpTrigger.focus();
});

// --- Help topics: display information ---
selectors.helpOptions.forEach((option) => {
  option.addEventListener("click", (event) => {
    selectors.helpInfoOverlay.style.display = "block";
    selectors.helpPanel.inert = true;
    helpInfoTrigger = event.currentTarget;
    selectors.closeHelpInfoButton.focus();

    if (option.dataset.topic === "guide") {
      selectors.helpInfoImage.src = "icons/guide.svg";

      selectors.helpInfoTitle.textContent = "How to use this website";

      selectors.helpInfoDescription.textContent =
        "Search for a city using the search bar or use the My Location button to view local weather. Explore current conditions, hourly forecasts and the 7-day outlook from the Forecast panel. Check Weather Highlights for details such as humidity, wind speed, UV index and visibility. Use the sidebar to explore nearby locations, refresh weather data and access Settings to customize your experience.";
    } else if (option.dataset.topic === "forecast") {
      selectors.helpInfoImage.src = "icons/calendar.svg";

      selectors.helpInfoTitle.textContent = "Forecast views";

      selectors.helpInfoDescription.textContent =
        "Switch between Today and Week from the Forecast panel to explore different forecast details. Today displays current weather conditions and the hourly forecast, while Week provides a 7-day outlook with daily temperatures and weather conditions. You can also change the forecast view from Settings.";
    } else if (option.dataset.topic === "temperature") {
      selectors.helpInfoImage.src = "icons/temperature.svg";

      selectors.helpInfoTitle.textContent = "Temperature units";

      selectors.helpInfoDescription.textContent =
        "Choose between Celsius (°C) and Fahrenheit (°F) to view temperatures in your preferred unit. You can change the temperature unit directly from Settings or use the temperature options in the dashboard. Your selection updates temperature readings throughout the dashboard.";
    } else if (option.dataset.topic === "data") {
      selectors.helpInfoImage.src = "icons/data.svg";

      selectors.helpInfoTitle.textContent = "Data & accuracy";

      selectors.helpInfoDescription.innerHTML =
        'Weather information is provided by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>, using weather models to generate forecasts. Current conditions and forecasts are estimates, so actual weather may differ. The dashboard can also use location information to retrieve weather data for your selected city.';
    } else if (option.dataset.topic === "about") {
      selectors.helpInfoImage.src = "icons/about.svg";

      selectors.helpInfoTitle.textContent = "About";

      selectors.helpInfoDescription.textContent =
        "This Weather Dashboard is a personal frontend development project built with HTML, CSS and JavaScript. It combines weather forecasts, location search and interactive features in a clean, responsive interface.";
    }
  });
});

// --- Help information overlay: close ---
selectors.closeHelpInfoButton.addEventListener("click", () => {
  selectors.helpInfoOverlay.style.display = "none";
  selectors.helpPanel.inert = false;
  helpInfoTrigger.focus();
});

// --- Help overlay: keyboard navigation ---
document.addEventListener("keydown", (event) => {
  if (selectors.helpOverlay.style.display !== "flex") return;

  if (event.key === "Escape") {
    if (selectors.helpInfoOverlay.style.display === "block") {
      selectors.helpInfoOverlay.style.display = "none";
      selectors.helpPanel.inert = false;
      helpInfoTrigger.focus();
      return;
    } else {
      selectors.helpOverlay.style.display = "none";
      selectors.helpInfoOverlay.style.display = "none";
      selectors.helpPanel.inert = false;

      document.documentElement.classList.remove("help-open");
      helpTrigger.focus();
    }
  }

  if (event.key === "Tab") {
    const isInfoOpen = selectors.helpInfoOverlay.style.display === "block";

    const focusableElements = isInfoOpen
      ? selectors.helpInfoFocusableElements
      : selectors.helpPanelFocusableElements;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const activeContainer = isInfoOpen
      ? selectors.helpInfoOverlay
      : selectors.helpOverlay;

    if (
      event.shiftKey &&
      (document.activeElement === firstElement ||
        document.activeElement === activeContainer)
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

// --- Help overlay: outside click ---
document.addEventListener("click", (event) => {
  if (selectors.helpOverlay.style.display !== "flex") return;

  if (
    !selectors.helpPanel.contains(event.target) &&
    !selectors.helpInfoOverlay.contains(event.target) &&
    !selectors.openHelpButton.contains(event.target)
  ) {
    if (selectors.helpInfoOverlay.style.display === "block") {
      selectors.helpInfoOverlay.style.display = "none";
      selectors.helpPanel.inert = false;
      helpInfoTrigger.focus();
      return;
    }

    selectors.helpOverlay.style.display = "none";
    selectors.helpPanel.inert = false;

    document.documentElement.classList.remove("help-open");
    helpTrigger.focus();
  }
});

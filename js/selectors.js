// --- Sidebar selectors ---
export const useLocationButton = document.querySelector("#use-location");
export const locationSidebarButton = document.querySelector("#locations");
export const refreshWeatherButton = document.querySelector("#refresh-weather");
export const openSettingsButton = document.querySelector("#open-settings");

// --- Search selectors ---
export const searchInput = document.querySelector("#search");
export const searchResults = document.querySelector(".search-box__results");
export const searchBox = document.querySelector(".search-box");

// --- Weather card selectors ---
export const locationName = document.querySelector(
  ".weather-card__location-name",
);
export const locationDate = document.querySelector("#local-date");
export const locationTime = document.querySelector("#local-time");
export const currentTemperature = document.querySelector(
  ".weather-card__current-temperature",
);
export const currentApparentTemperature = document.querySelector(
  ".weather-card__apparent-temperature",
);
export const celsiusButton = document.querySelector("#celsius-btn");
export const fahrenheitButton = document.querySelector("#fahrenheit-btn");
export const weatherIcon = document.querySelector(".weather-card__icon");
export const weatherDescription = document.querySelector(
  ".weather-card__description",
);
export const weatherHigh = document.querySelector("#weather-high");
export const weatherLow = document.querySelector("#weather-low");

// --- Forecast card selectors ---
export const todayBtn = document.querySelector("#today-btn");
export const weekBtn = document.querySelector("#week-btn");
export const forecastPanels = document.querySelectorAll(
  ".forecast__temperature-panel",
);
export const tomorrowMaxTemp = document.querySelector("#tomorrow-max-temp");
export const tomorrowMinTemp = document.querySelector("#tomorrow-min-temp");
export const tomorrowDescription = document.querySelector(
  "#tomorrow-description",
);
export const tomorrowIcon = document.querySelector("#tomorrow-icon");
export const sunriseTime = document.querySelector("#sunrise-time");
export const sunsetTime = document.querySelector("#sunset-time");
export const totalDayLength = document.querySelector("#total-day-length");

// --- Weather highlights selectors ---
export const visibilityStatus = document.querySelector("#visibility-status");
export const visibilityDescription = document.querySelector(
  "#visibility-description",
);
export const currentWindSpeed = document.querySelector("#wind-speed");
export const currentWindDirection = document.querySelector("#wind-direction");
export const currentWindGusts = document.querySelector("#wind-gusts");
export const uvStatus = document.querySelector("#uv-status");
export const uvDescription = document.querySelector("#uv-description");
export const currentHumidity = document.querySelector("#humidity");
export const currentDewPoint = document.querySelector("#dew-point");
export const humidityStatus = document.querySelector("#humidity-status");

// --- Locations card selectors ---
export const locationsOverlayButton = document.querySelector(
  "#open-locations-overlay",
);
export const locationsCityInfo = document.querySelectorAll(
  ".locations__card-info",
);
export const locationsCityIcons = document.querySelectorAll(".locations__icon");
export const locationsCityTemperatures = document.querySelectorAll(
  ".locations__temperature",
);
export const locationsCityCards = document.querySelectorAll(".locations__card");

// --- Locations panel selectors ---
export const locationsOverlay = document.querySelector("#locations-overlay");
export const closeOverlayBtn = document.querySelector(
  "#close-locations-overlay",
);
export const locationsOverlayCityInfo = document.querySelectorAll(
  ".locations__overlay-card-info",
);
export const locationsOverlayCityIcons = document.querySelectorAll(
  ".locations__overlay-icon",
);
export const locationsOverlayCityTemperatures = document.querySelectorAll(
  ".locations__overlay-temperature",
);
export const locationsOverlayCityCards = document.querySelectorAll(
  ".locations__overlay-card",
);
export const locationsFocusableButtons = locationsOverlay.querySelectorAll(
  "button:not([disabled])",
);

// --- Settings panel selectors ---
export const settingsOverlay = document.querySelector(".settings-overlay");
export const closeSettingsButton = document.querySelector(
  ".settings-panel__close",
);
export const temperatureOptions = document.querySelectorAll("[data-unit]");
export const forecastOptions = document.querySelectorAll("[data-view]");
export const settingsPanel = document.querySelector(".settings-panel");
export const settingsFocusableButtons = settingsOverlay.querySelectorAll(
  "button:not([disabled])",
);

// --- Help panel and information Selectors ---
export const openHelpButton = document.querySelector("#open-help");
export const helpOverlay = document.querySelector(".help-overlay");
export const helpPanel = document.querySelector(".help-panel");
export const closeHelpButton = document.querySelector(".help-panel__close");
export const helpOptions = document.querySelectorAll(".help-option");
export const helpInfoOverlay = document.querySelector(".help-info-overlay");
export const helpInfoImage = document.querySelector(".help-info__icon img");
export const closeHelpInfoButton = document.querySelector(".help-info__close");
export const helpInfoTitle = document.querySelector("#help-info-title");
export const helpInfoDescription = document.querySelector(
  "#help-info-description",
);

export const helpPanelFocusableElements = helpPanel.querySelectorAll(
  "button:not([disabled])",
);

export const helpInfoFocusableElements = helpInfoOverlay.querySelectorAll(
  "button:not([disabled])",
);

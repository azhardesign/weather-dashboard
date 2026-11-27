// --- Feature modules ---
import "./search.js";
import "./settings.js";
import "./help.js";
import "./ui.js";

// --- Application dependencies ---
import { state } from "./state.js";
import * as selectors from "./selectors.js";
import { fetchWeather } from "./weather.js";
import { setFetchWeather } from "./locations.js";

// --- Module connections ---
setFetchWeather(fetchWeather);

// --- Initial location ---
const savedCity = localStorage.getItem("savedCity");
const savedLatitude = localStorage.getItem("savedLatitude");
const savedLongitude = localStorage.getItem("savedLongitude");

if (savedCity !== null) {
  selectors.searchInput.value = savedCity;
  state.latitude = Number(savedLatitude);
  state.longitude = Number(savedLongitude);
} else {
  state.latitude = 12.9716;
  state.longitude = 77.5946;
  selectors.searchInput.value = "Bengaluru";
}

// --- Initial weather load ---
fetchWeather();

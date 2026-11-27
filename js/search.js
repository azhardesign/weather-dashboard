// --- Imports ---
import * as selectors from "./selectors.js";
import { state } from "./state.js";
import { fetchWeather } from "./weather.js";

// --- Private variables ---
let controller;
let activeIndex = -1;

// --- Private functions ---
function selectCity(selectedResult) {
  state.latitude = Number(selectedResult.dataset.latitude);
  state.longitude = Number(selectedResult.dataset.longitude);
  selectors.searchInput.value = selectedResult.textContent;

  localStorage.setItem("savedCity", selectors.searchInput.value);
  localStorage.setItem("savedLatitude", selectedResult.dataset.latitude);
  localStorage.setItem("savedLongitude", selectedResult.dataset.longitude);
}

// --- Highlight selected search result ---
function highlightResults(index) {
  const results = selectors.searchResults.querySelectorAll("li");
  results.forEach((result) => {
    result.classList.remove("active");
  });

  if (index < 0 || index >= results.length) return;

  results[index].classList.add("active");
  activeIndex = index;
}

// --- Show search suggestions on click ---
selectors.searchInput.addEventListener("click", () => {
  selectors.searchResults.classList.remove("hidden");
});

// --- Keyboard navigation ---
selectors.searchInput.addEventListener("keydown", (event) => {
  if (event.key === "ArrowDown") {
    event.preventDefault();

    const results = selectors.searchResults.querySelectorAll("li");
    if (results.length === 0) return;

    if (activeIndex < results.length - 1) {
      activeIndex++;
      highlightResults(activeIndex);
    }
  }

  if (event.key === "ArrowUp") {
    event.preventDefault();

    if (activeIndex > 0) {
      activeIndex--;
      highlightResults(activeIndex);
    }
  }

  if (event.key === "Enter") {
    event.preventDefault();

    const results = selectors.searchResults.querySelectorAll("li");

    if (activeIndex < 0 || activeIndex >= results.length) return;

    const selectedResult = results[activeIndex];

    selectCity(selectedResult);
    fetchWeather();
  }
});

// --- Fetch city suggestions ---
selectors.searchInput.addEventListener("input", async () => {
  controller?.abort();

  controller = new AbortController();

  const searchTerm = selectors.searchInput.value.trim();
  const cityName =
    searchTerm.toLowerCase() === "gulbarga" ? "Kalaburagi" : searchTerm;

  selectors.searchResults.innerHTML = "";
  activeIndex = -1;
  selectors.searchResults.classList.remove("hidden");

  if (searchTerm === "") {
    return;
  }

  const keyword = encodeURIComponent(cityName);
  try {
    const response = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${keyword}&count=10&language=en&format=json`,
      { signal: controller.signal },
    );

    if (!response.ok) {
      throw new Error("HTTP request failed");
    }

    const city = await response.json();

    const matches = (city.results ?? []).filter((city) =>
      city.name.toLowerCase().includes(cityName.toLowerCase()),
    );

    matches.forEach((city) => {
      const li = document.createElement("li");
      li.textContent = city.name;
      li.dataset.latitude = city.latitude;
      li.dataset.longitude = city.longitude;
      selectors.searchResults.append(li);
    });

    if (matches.length > 0) {
      highlightResults(0);
    }

    if (matches.length === 0) {
      console.log("no matches found");
    }
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }
    console.log(error.message);
  }
});

// Close suggestions when clicking outside
document.addEventListener("click", (event) => {
  if (!selectors.searchBox.contains(event.target)) {
    selectors.searchResults.classList.add("hidden");
  }
});

// Select a city from search suggestions
selectors.searchResults.addEventListener("click", (event) => {
  if (event.target.tagName === "LI") {
    selectCity(event.target);
    fetchWeather();
  }
});

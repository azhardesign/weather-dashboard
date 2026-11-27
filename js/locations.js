// --- imports ---
import * as selectors from "./selectors.js";
import { state } from "./state.js";
import { getWeatherIcon, getWeatherDescription } from "./weather-utils.js";

// --- Private variables ---
let fetchWeather;
let citiesController;
let nearbyWeatherController;
let locationsDialogOpener;

export function setFetchWeather(callback) {
  fetchWeather = callback;
}

// --- Fetch nearby cities and their weather data ---
export async function getNearbyCities() {
  const north = state.latitude + 0.45;
  const south = state.latitude - 0.45;
  const east = state.longitude + 0.45;
  const west = state.longitude - 0.45;

  citiesController?.abort();
  citiesController = new AbortController();

  try {
    const response = await fetch(
      `https://secure.geonames.org/citiesJSON?north=${north}&south=${south}&east=${east}&west=${west}&maxRows=30&username=azhardesign`,
      {
        signal: citiesController.signal,
      },
    );

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    const nearbyLocations = data.geonames
      .filter(
        (place) =>
          place.name.toLowerCase() !==
          selectors.searchInput.value.toLowerCase(),
      )
      .slice(0, 9);

    nearbyWeatherController?.abort();
    nearbyWeatherController = new AbortController();

    nearbyLocations.forEach(async (nearbyLocation, index) => {
      try {
        const response = await fetch(
          `https://api.open-meteo.com/v1/forecast?latitude=${nearbyLocation.lat}&longitude=${nearbyLocation.lng}&current=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,uv_index&timezone=auto&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset&hourly=temperature_2m,weather_code,is_day`,
          {
            signal: nearbyWeatherController.signal,
          },
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const data = await response.json();
        state.locationsWeatherData[index] = data;
        updateLocationsTemperatureDisplay();

        if (index < 2) {
          selectors.locationsCityInfo[index].firstElementChild.textContent =
            nearbyLocation.name
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "");
          selectors.locationsCityInfo[index].children[1].textContent =
            getWeatherDescription(data.current.weather_code);
          selectors.locationsCityIcons[index].src = getWeatherIcon(
            data.current.weather_code,
            data.current.is_day,
          );
          selectors.locationsCityCards[index].dataset.latitude =
            nearbyLocation.lat;
          selectors.locationsCityCards[index].dataset.longitude =
            nearbyLocation.lng;
          selectors.locationsCityCards[index].dataset.name =
            nearbyLocation.name;
        }

        selectors.locationsOverlayCityInfo[
          index
        ].firstElementChild.textContent = nearbyLocation.name
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "");
        selectors.locationsOverlayCityInfo[index].children[1].textContent =
          getWeatherDescription(data.current.weather_code);
        selectors.locationsOverlayCityIcons[index].src = getWeatherIcon(
          data.current.weather_code,
          data.current.is_day,
        );
        selectors.locationsOverlayCityCards[index].dataset.latitude =
          nearbyLocation.lat;
        selectors.locationsOverlayCityCards[index].dataset.longitude =
          nearbyLocation.lng;
        selectors.locationsOverlayCityCards[index].dataset.name =
          nearbyLocation.name;
      } catch (error) {
        if (error.name === "AbortError") {
          return;
        }
        console.log(error.message);
      }
    });
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }
    console.log("Error:", error.name, error.message);
  }
}

// --- Update nearby city temperatures ---
export function updateLocationsTemperatureDisplay() {
  state.locationsWeatherData.forEach((nearbyWeather, index) => {
    if (index < 2) {
      selectors.locationsCityTemperatures[index].textContent =
        state.currentUnit === "C"
          ? `${Math.round(nearbyWeather.current.temperature_2m)}°C`
          : `${Math.round((nearbyWeather.current.temperature_2m * 9) / 5 + 32)}°F`;
    }
  });

  // --- Update nearby city temperatures ---
  state.locationsWeatherData.forEach((nearbyWeather, index) => {
    selectors.locationsOverlayCityTemperatures[index].textContent =
      state.currentUnit === "C"
        ? `${Math.round(nearbyWeather.current.temperature_2m)}°C`
        : `${Math.round((nearbyWeather.current.temperature_2m * 9) / 5 + 32)}°F`;
  });
}

// --- Nearby city selection ---
selectors.locationsCityCards.forEach((otherLocation) => {
  otherLocation.addEventListener("click", () => {
    state.latitude = Number(otherLocation.dataset.latitude);
    state.longitude = Number(otherLocation.dataset.longitude);
    selectors.searchInput.value = otherLocation.dataset.name;
    localStorage.setItem("savedCity", selectors.searchInput.value);
    localStorage.setItem("savedLatitude", otherLocation.dataset.latitude);
    localStorage.setItem("savedLongitude", otherLocation.dataset.longitude);
    fetchWeather();
  });
});

// --- Locations overlay ---
selectors.locationsOverlayCityCards.forEach((overlayLocation) => {
  overlayLocation.addEventListener("click", () => {
    state.latitude = Number(overlayLocation.dataset.latitude);
    state.longitude = Number(overlayLocation.dataset.longitude);
    selectors.searchInput.value = overlayLocation.dataset.name;
    selectors.locationsOverlay.style.display = "none";
    document.documentElement.classList.remove("locations-open");
    localStorage.setItem("savedCity", selectors.searchInput.value);
    localStorage.setItem("savedLatitude", overlayLocation.dataset.latitude);
    localStorage.setItem("savedLongitude", overlayLocation.dataset.longitude);
    fetchWeather();
  });
});

selectors.locationsOverlayButton.addEventListener("click", (event) => {
  selectors.locationsOverlay.style.display = "block";
  document.documentElement.classList.add("locations-open");

  locationsDialogOpener = event.currentTarget;
  selectors.locationsOverlay.focus();
});

selectors.closeOverlayBtn.addEventListener("click", () => {
  selectors.locationsOverlay.style.display = "none";
  document.documentElement.classList.remove("locations-open");
  locationsDialogOpener.focus();
});

document.addEventListener("keydown", (event) => {
  if (selectors.locationsOverlay.style.display !== "block") return;

  if (event.key === "Escape") {
    selectors.locationsOverlay.style.display = "none";
    document.documentElement.classList.remove("locations-open");
    locationsDialogOpener.focus();
    return;
  }

  if (event.key === "Tab") {
    const firstElement = selectors.locationsFocusableButtons[0];
    const lastElement =
      selectors.locationsFocusableButtons[
        selectors.locationsFocusableButtons.length - 1
      ];

    if (
      event.shiftKey &&
      (document.activeElement === firstElement ||
        document.activeElement === selectors.locationsOverlay)
    ) {
      event.preventDefault();
      lastElement.focus();
    } else if (!event.shiftKey && document.activeElement === lastElement) {
      event.preventDefault();
      firstElement.focus();
    }
  }
});

// --- Geolocation ---
selectors.useLocationButton.addEventListener("click", () => {
  selectors.useLocationButton.disabled = true;
  selectors.useLocationButton.classList.add("loading");

  const resetButton = () => {
    selectors.useLocationButton.disabled = false;
    selectors.useLocationButton.classList.remove("loading");
  };

  if (!navigator.geolocation) {
    console.error("Geolocation is not supported by this browser.");
    resetButton();
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (position) => {
      state.latitude = position.coords.latitude;
      state.longitude = position.coords.longitude;

      try {
        const response = await fetch(
          `https://secure.geonames.org/findNearbyPlaceNameJSON?lat=${state.latitude}&lng=${state.longitude}&cities=cities15000&username=azhardesign`,
        );

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        const place = await response.json();

        if (!place.geonames?.length) {
          throw new Error("No nearby city found.");
        }

        selectors.searchInput.value = place.geonames[0].name;

        localStorage.setItem("savedCity", selectors.searchInput.value);
        localStorage.setItem("savedLatitude", state.latitude);
        localStorage.setItem("savedLongitude", state.longitude);

        fetchWeather();
      } catch (error) {
        console.log("Error:", error.name, error.message);
      } finally {
        resetButton();
      }
    },
    (error) => {
      const messages = {
        1: "Location permission was denied.",
        2: "Your location is currently unavailable.",
        3: "The location request timed out.",
      };

      console.error(messages[error.code] || error.message);
      resetButton();
    },
    {
      timeout: 10000,
      maximumAge: 300000,
    },
  );
});

// --- Sidebar overlay trigger ---
selectors.locationSidebarButton.addEventListener("click", (event) => {
  selectors.locationsOverlay.style.display = "block";
  document.documentElement.classList.add("locations-open");
  locationsDialogOpener = event.currentTarget;
  selectors.locationsOverlay.focus();
});

// --- Location tooltip ---
const tooltipSeen = localStorage.getItem("tooltipSeen");

if (tooltipSeen === "true") {
  selectors.useLocationButton.classList.remove("show-tooltip");
} else {
  selectors.useLocationButton.classList.add("show-tooltip");
}

document.addEventListener("click", () => {
  selectors.useLocationButton.classList.remove("show-tooltip");
  localStorage.setItem("tooltipSeen", "true");
});

// --- Imports ---
import * as selectors from "./selectors.js";
import { state } from "./state.js";
import { getWeatherIcon, getWeatherDescription } from "./weather-utils.js";
import {
  getNearbyCities,
  updateLocationsTemperatureDisplay,
} from "./locations.js";

// --- Private variables ---
let weatherController;
let timeInterval;

// --- Fetch and display weather data ---
export async function fetchWeather() {
  weatherController?.abort();
  weatherController = new AbortController();
  selectors.locationName.textContent = selectors.searchInput.value;
  selectors.searchResults.innerHTML = "";
  selectors.searchResults.classList.add("hidden");

  try {
    const response = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${state.latitude}&longitude=${state.longitude}&current=temperature_2m,relative_humidity_2m,dew_point_2m,apparent_temperature,weather_code,is_day,wind_speed_10m,wind_direction_10m,wind_gusts_10m,visibility,uv_index&timezone=auto&daily=temperature_2m_max,temperature_2m_min,weather_code,sunrise,sunset&hourly=temperature_2m,weather_code,is_day`,
      { signal: weatherController.signal },
    );

    if (!response.ok) {
      throw new Error("HTTP request failed");
    }

    state.weather = await response.json();

    updateTemperatureDisplay();
    updateLocationsTemperatureDisplay();
    updateCurrentForecast();
    getNearbyCities();

    // Update location time
    function updateLocationTime() {
      selectors.locationTime.textContent = new Date().toLocaleTimeString(
        "en-IN",
        {
          timeZone: state.weather.timezone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        },
      );

      selectors.locationDate.textContent = new Date().toLocaleDateString(
        "en-IN",
        {
          timeZone: state.weather.timezone,
          weekday: "long",
          day: "numeric",
          month: "long",
          year: "numeric",
        },
      );
    }
    updateLocationTime();
    clearInterval(timeInterval);
    timeInterval = setInterval(updateLocationTime, 60000);

    // Current weather conditions
    const weatherCode = state.weather.current.weather_code;
    const isDay = state.weather.current.is_day;
    selectors.weatherIcon.src = getWeatherIcon(weatherCode, isDay);

    selectors.weatherDescription.textContent =
      getWeatherDescription(weatherCode);

    // Weather highlights
    const visibility = state.weather.current.visibility;
    selectors.visibilityStatus.textContent = `${Math.round(visibility / 1000)} km`;

    if (visibility / 1000 < 1) {
      selectors.visibilityDescription.textContent = "Very Poor";
    } else if (visibility / 1000 <= 2) {
      selectors.visibilityDescription.textContent = "Poor";
    } else if (visibility / 1000 <= 5) {
      selectors.visibilityDescription.textContent = "Moderate";
    } else if (visibility / 1000 <= 10) {
      selectors.visibilityDescription.textContent = "Good";
    } else {
      selectors.visibilityDescription.textContent = "Excellent";
    }

    const windSpeed = state.weather.current.wind_speed_10m;
    selectors.currentWindSpeed.textContent = `${Math.round(windSpeed)} km/h`;

    const windDirection = state.weather.current.wind_direction_10m;
    selectors.currentWindDirection.textContent = `${Math.round(windDirection)}°`;

    const windGusts = state.weather.current.wind_gusts_10m;
    selectors.currentWindGusts.textContent = `${Math.round(windGusts)} km/h`;

    const uv = state.weather.current.uv_index;
    selectors.uvStatus.textContent = uv;

    if (uv <= 2) {
      selectors.uvDescription.textContent = "Low";
    } else if (uv <= 5) {
      selectors.uvDescription.textContent = "Moderate";
    } else if (uv <= 7) {
      selectors.uvDescription.textContent = "High";
    } else if (uv <= 10) {
      selectors.uvDescription.textContent = "Very High";
    } else {
      selectors.uvDescription.textContent = "Extreme";
    }

    const humidity = state.weather.current.relative_humidity_2m;
    selectors.currentHumidity.textContent = `${Math.round(humidity)}%`;

    const dewPoint = state.weather.current.dew_point_2m;
    if (dewPoint < 10) {
      selectors.humidityStatus.textContent = "Dry";
    } else if (dewPoint <= 15) {
      selectors.humidityStatus.textContent = "Comfortable";
    } else if (dewPoint <= 18) {
      selectors.humidityStatus.textContent = "Slightly humid";
    } else if (dewPoint <= 21) {
      selectors.humidityStatus.textContent = "Humid";
    } else if (dewPoint <= 24) {
      selectors.humidityStatus.textContent = "Very humid";
    } else {
      selectors.humidityStatus.textContent = "Oppressive";
    }
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }
    console.log(error.message);
  }
}

// --- Update temperature displays across the dashboard ---
function updateTemperatureDisplay() {
  if (!state.weather) return;

  // Current temperature
  const temperature = Math.round(state.weather.current.temperature_2m);
  selectors.currentTemperature.textContent =
    state.currentUnit === "C"
      ? `${temperature}°C`
      : `${Math.round((temperature * 9) / 5 + 32)}°F`;

  const apparentTemperature = Math.round(
    state.weather.current.apparent_temperature,
  );
  selectors.currentApparentTemperature.textContent =
    state.currentUnit === "C"
      ? `Feels like ${apparentTemperature}°C`
      : `Feels like ${Math.round((apparentTemperature * 9) / 5 + 32)}°F`;

  // Today's high and low
  const high = Math.round(state.weather.daily.temperature_2m_max[0]);
  selectors.weatherHigh.textContent =
    state.currentUnit === "C"
      ? `High: ${high}°C`
      : `High: ${Math.round((high * 9) / 5 + 32)}°F`;

  const low = Math.round(state.weather.daily.temperature_2m_min[0]);
  selectors.weatherLow.textContent =
    state.currentUnit === "C"
      ? `Low: ${low}°C`
      : `Low: ${Math.round((low * 9) / 5 + 32)}°F`;

  // Dew point
  const dewPoint = state.weather.current.dew_point_2m;
  selectors.currentDewPoint.textContent =
    state.currentUnit === "C"
      ? `${Math.round(dewPoint)}°C`
      : `${Math.round((dewPoint * 9) / 5 + 32)}°F`;

  // Hourly / weekly forecast temperatures
  const firstHour = state.weather.hourly.time.findIndex(
    (hour) => hour > state.weather.current.time,
  );

  const hourlyTemperature = state.weather.hourly.temperature_2m.slice(
    firstHour,
    firstHour + 7,
  );

  const dailyTemperature = state.weather.daily.temperature_2m_max.slice(1, 8);

  state.currentForecast === "today"
    ? hourlyTemperature.forEach((temperature, index) => {
        selectors.forecastPanels[index].lastElementChild.textContent =
          state.currentUnit === "C"
            ? `${Math.round(temperature)}°C`
            : `${Math.round((temperature * 9) / 5 + 32)}°F`;
      })
    : dailyTemperature.forEach((temperature, index) => {
        selectors.forecastPanels[index].lastElementChild.textContent =
          state.currentUnit === "C"
            ? `${Math.round(temperature)}°C`
            : `${Math.round((temperature * 9) / 5 + 32)}°F`;
      });

  // Tomorrow's forecast
  const maxTemperature = state.weather.daily.temperature_2m_max[1];
  selectors.tomorrowMaxTemp.textContent =
    state.currentUnit === "C"
      ? `${Math.round(maxTemperature)}°`
      : `${Math.round((maxTemperature * 9) / 5 + 32)}°`;

  const minTemperature = state.weather.daily.temperature_2m_min[1];
  selectors.tomorrowMinTemp.textContent =
    state.currentUnit === "C"
      ? `/ ${Math.round(minTemperature)}°C`
      : `/ ${Math.round((minTemperature * 9) / 5 + 32)}°F`;
}

// --- Update forecast information ---
function updateCurrentForecast() {
  if (!state.weather) return;

  // Forecast time and day labels
  const firstHour = state.weather.hourly.time.findIndex(
    (hour) => hour > state.weather.current.time,
  );
  const hourlyTime = state.weather.hourly.time.slice(firstHour, firstHour + 7);

  const dailyDates = state.weather.daily.time.slice(1, 8);

  state.currentForecast === "today"
    ? hourlyTime.forEach((hour, index) => {
        selectors.forecastPanels[index].firstElementChild.textContent =
          new Date(hour).toLocaleTimeString("en-IN", {
            timeZone: state.weather.timezone,
            hour: "numeric",
            hour12: true,
          });
      })
    : dailyDates.forEach((day, index) => {
        selectors.forecastPanels[index].firstElementChild.textContent =
          new Date(day).toLocaleDateString("en-IN", {
            weekday: "short",
          });
      });

  // Forecast weather icons
  const hourlyWeather = state.weather.hourly.weather_code.slice(
    firstHour,
    firstHour + 7,
  );
  const hourlyIsDay = state.weather.hourly.is_day.slice(
    firstHour,
    firstHour + 7,
  );

  const dailyWeather = state.weather.daily.weather_code.slice(1, 8);

  state.currentForecast === "today"
    ? hourlyWeather.forEach((hour, index) => {
        selectors.forecastPanels[index].children[1].src = getWeatherIcon(
          hour,
          hourlyIsDay[index],
        );

        selectors.forecastPanels[index].children[1].alt =
          getWeatherDescription(hour);
      })
    : dailyWeather.forEach((day, index) => {
        selectors.forecastPanels[index].children[1].src = getWeatherIcon(day);
        selectors.forecastPanels[index].children[1].alt =
          getWeatherDescription(day);
      });

  // Tomorrow's weather
  const tomorrowWeatherCode = state.weather.daily.weather_code[1];
  selectors.tomorrowIcon.src = getWeatherIcon(tomorrowWeatherCode);
  selectors.tomorrowDescription.textContent =
    getWeatherDescription(tomorrowWeatherCode);

  // Sunrise, sunset and daylight duration
  const tomorrowSunrise = new Date(state.weather.daily.sunrise[1]);

  selectors.sunriseTime.textContent = tomorrowSunrise
    .toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .replace(/\s?(am|pm)/i, "");

  const tomorrowSunset = new Date(state.weather.daily.sunset[1]);
  selectors.sunsetTime.textContent = tomorrowSunset
    .toLocaleTimeString("en-IN", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    })
    .replace(/\s?(am|pm)/i, "");

  const totalHour = Math.floor(
    (tomorrowSunset.getTime() - tomorrowSunrise.getTime()) / 3_600_000,
  );

  const totalMinutes = Math.floor(
    (((tomorrowSunset.getTime() - tomorrowSunrise.getTime()) / 3_600_000) % 1) *
      60,
  );

  selectors.totalDayLength.textContent = `${totalHour}hr ${totalMinutes}min`;
}

// --- Celsius button listener ---
selectors.celsiusButton.addEventListener("click", () => {
  if (state.currentUnit === "F") {
    state.currentUnit = "C";
    selectors.celsiusButton.classList.add("active");
    selectors.fahrenheitButton.classList.remove("active");

    selectors.celsiusButton.setAttribute("aria-pressed", "true");
    selectors.fahrenheitButton.setAttribute("aria-pressed", "false");

    selectors.temperatureOptions[0].classList.add("active");
    selectors.temperatureOptions[1].classList.remove("active");
    selectors.temperatureOptions[0].setAttribute("aria-pressed", "true");
    selectors.temperatureOptions[1].setAttribute("aria-pressed", "false");

    updateTemperatureDisplay();
    updateLocationsTemperatureDisplay();
  }
});

// --- Fahrenheit button listener ---
selectors.fahrenheitButton.addEventListener("click", () => {
  if (state.currentUnit === "C") {
    state.currentUnit = "F";
    selectors.fahrenheitButton.classList.add("active");
    selectors.celsiusButton.classList.remove("active");

    selectors.fahrenheitButton.setAttribute("aria-pressed", "true");
    selectors.celsiusButton.setAttribute("aria-pressed", "false");

    selectors.temperatureOptions[1].classList.add("active");
    selectors.temperatureOptions[0].classList.remove("active");
    selectors.temperatureOptions[1].setAttribute("aria-pressed", "true");
    selectors.temperatureOptions[0].setAttribute("aria-pressed", "false");

    updateTemperatureDisplay();
    updateLocationsTemperatureDisplay();
  }
});

// --- Today button listener ---
selectors.todayBtn.addEventListener("click", () => {
  if (state.currentForecast === "week") {
    state.currentForecast = "today";
    selectors.weekBtn.classList.add("inactive");
    selectors.todayBtn.classList.remove("inactive");
    selectors.forecastOptions[0].classList.add("active");
    selectors.forecastOptions[1].classList.remove("active");
    selectors.forecastOptions[0].setAttribute("aria-pressed", "true");
    selectors.forecastOptions[1].setAttribute("aria-pressed", "false");
    updateCurrentForecast();
    updateTemperatureDisplay();
    updateLocationsTemperatureDisplay();
  }
});

// --- Week button listener ---
selectors.weekBtn.addEventListener("click", () => {
  if (state.currentForecast === "today") {
    state.currentForecast = "week";
    selectors.todayBtn.classList.add("inactive");
    selectors.weekBtn.classList.remove("inactive");
    selectors.forecastOptions[1].classList.add("active");
    selectors.forecastOptions[0].classList.remove("active");
    selectors.forecastOptions[1].setAttribute("aria-pressed", "true");
    selectors.forecastOptions[0].setAttribute("aria-pressed", "false");
    updateCurrentForecast();
    updateTemperatureDisplay();
    updateLocationsTemperatureDisplay();
  }
});

// --- Refresh weather ---
selectors.refreshWeatherButton.addEventListener("click", async () => {
  selectors.refreshWeatherButton.disabled = true;
  selectors.refreshWeatherButton.classList.add("loading");

  const startTime = Date.now();

  try {
    await fetchWeather();

    const elapsedTime = Date.now() - startTime;
    const remainingTime = Math.max(0, 1000 - elapsedTime);

    await new Promise((resolve) => setTimeout(resolve, remainingTime));
  } finally {
    selectors.refreshWeatherButton.disabled = false;
    selectors.refreshWeatherButton.classList.remove("loading");
  }
});

// --- Weather icon ---
export function getWeatherIcon(weatherCode, isDay) {
  if (weatherCode === 0) {
    if (isDay === 0) {
      return "icons/clear-sky-moon.svg";
    } else {
      return "icons/clear-sky.svg";
    }
  } else if (weatherCode >= 1 && weatherCode <= 3) {
    if (isDay === 0) {
      return "icons/partly-cloudy-moon.svg";
    } else {
      return "icons/partly-cloudy.svg";
    }
  } else if (weatherCode === 45 || weatherCode === 48) {
    return "icons/fog.svg";
  } else if (weatherCode >= 51 && weatherCode <= 67) {
    return "icons/drizzle-rain.svg";
  } else if (weatherCode >= 71 && weatherCode <= 77) {
    return "icons/snow.svg";
  } else if (weatherCode >= 80 && weatherCode <= 82) {
    return "icons/rain-showers.svg";
  } else if (weatherCode >= 95 && weatherCode <= 99) {
    return "icons/thunderstorm.svg";
  } else {
    return "icons/weather.svg";
  }
}

// --- Weather description ---
export function getWeatherDescription(weatherCode) {
  if (weatherCode === 0) {
    return "Clear sky";
  } else if (weatherCode >= 1 && weatherCode <= 3) {
    return "Mainly clear";
  } else if (weatherCode === 45 || weatherCode === 48) {
    return "Foggy";
  } else if (weatherCode >= 51 && weatherCode <= 67) {
    return "Drizzle / Rain";
  } else if (weatherCode >= 71 && weatherCode <= 77) {
    return "Snow";
  } else if (weatherCode >= 80 && weatherCode <= 82) {
    return "Rain showers";
  } else if (weatherCode >= 95 && weatherCode <= 99) {
    return "Thunderstorm";
  } else {
    return "Unknown conditions";
  }
}

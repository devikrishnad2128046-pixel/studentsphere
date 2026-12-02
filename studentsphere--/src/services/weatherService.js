import api from "./api";

export async function getWeather(city) {

  const geoResponse = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
  );

  if (!geoResponse.ok) {
    throw new Error("Could not find that city.");
  }

  const geo = await geoResponse.json();

  const place = geo.results?.[0];

  if (!place) {
    throw new Error("City not found. Try another name.");
  }

  const response = await api.get("/forecast", {

    params: {

      latitude: place.latitude,

      longitude: place.longitude,

      current:
        "temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m,weather_code",

      daily:
        "weather_code,temperature_2m_max,temperature_2m_min",

      timezone: "auto"

    }

  });

  return {
    place,
    weather: response.data
  };

}
import { useState } from "react";

import {
  CloudSun,
  Search,
  Droplets,
  Wind,
  Thermometer,
  MapPin
} from "lucide-react";

import { getWeather } from "../services/weatherService";

import { PageTitle } from "../components/UI";

export default function Weather() {

  const [city, setCity] = useState("Kozhikode");

  const [data, setData] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const search = async (e) => {

    e.preventDefault();

    if (!city.trim()) return;

    setLoading(true);

    setError("");

    try {

      setData(await getWeather(city));

    } catch (err) {

      setError(
        err.message || "Unable to load weather."
      );

    } finally {

      setLoading(false);

    }

  };

  const current = data?.weather?.current;

  const code = current?.weather_code ?? 2;

  const condition =
    code === 0
      ? "Clear sky"
      : code <= 3
      ? "Partly cloudy"
      : code < 60
      ? "Cloudy"
      : "Rain";

  return (

    <div className="page-enter">

      <PageTitle
        eyebrow="Around your campus"
        title="Weather & conditions"
        description="Check live weather information for any city."
      />

      <section className="card mx-auto max-w-4xl p-5 sm:p-7">

        <form
          onSubmit={search}
          className="flex flex-col gap-3 sm:flex-row"
        >

          <div className="relative flex-1">

            <MapPin
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
              size={17}
            />

            <input
              className="field pl-10"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Enter a city name"
            />

          </div>

          <button
            className="btn-primary"
            disabled={loading}
          >

            <Search size={16} />

            {loading
              ? "Searching..."
              : "Search weather"}

          </button>

        </form>

        {error && (

          <p className="mt-4 rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-600">
            {error}
          </p>

        )}

        {!data && !error && (

          <div className="py-16 text-center">

            <CloudSun
              size={48}
              className="mx-auto text-teal-600"
            />

            <p className="mt-4 font-bold text-slate-800">
              Weather for your city
            </p>

            <p className="mt-1 text-sm text-slate-400">
              Search for a city to see current conditions.
            </p>

          </div>

        )}

        {data && current && (

          <div className="mt-7">

            <div className="rounded-2xl bg-gradient-to-br from-[#164d57] to-[#54a995] p-7 text-white sm:p-9">

              <p className="flex items-center gap-2 text-sm font-semibold text-teal-100">

                <MapPin size={15} />

                {data.place.name}, {data.place.country}

              </p>

              <div className="mt-5 flex flex-col justify-between gap-5 sm:flex-row sm:items-center">

                <div>

                  <p className="text-7xl font-extrabold tracking-tighter">

                    {Math.round(current.temperature_2m)}°

                  </p>

                  <p className="mt-2 text-lg font-semibold">
                    {condition}
                  </p>

                  <p className="mt-1 text-sm text-teal-100">

                    Feels like {Math.round(current.apparent_temperature)}°C

                  </p>

                </div>

                <CloudSun
                  size={100}
                  strokeWidth={1.2}
                  className="text-[#ffe2a7]"
                />

              </div>

            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-3">

              {[
                {
                  icon: Droplets,
                  label: "Humidity",
                  value: `${current.relative_humidity_2m}%`
                },
                {
                  icon: Wind,
                  label: "Wind speed",
                  value: `${current.wind_speed_10m} km/h`
                },
                {
                  icon: Thermometer,
                  label: "Feels like",
                  value: `${Math.round(current.apparent_temperature)}°C`
                }
              ].map(({
                icon: Icon,
                label,
                value
              }) => (

                <div
                  key={label}
                  className="rounded-2xl bg-slate-50 p-5"
                >

                  <Icon
                    className="text-teal-700"
                    size={20}
                  />

                  <p className="mt-4 text-xs font-semibold text-slate-400">
                    {label}
                  </p>

                  <p className="mt-1 text-2xl font-extrabold text-slate-800">
                    {value}
                  </p>

                </div>

              ))}

            </div>

            <p className="mt-4 text-right text-[11px] text-slate-400">

              Weather data by Open-Meteo · {data.weather.timezone}

            </p>

          </div>

        )}

      </section>

    </div>

  );

}
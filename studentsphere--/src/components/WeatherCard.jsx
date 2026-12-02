import {
  CloudSun,
  Droplets,
  Wind
} from "lucide-react";

export default function WeatherCard({
  place = "Kozhikode",
  weather
}) {

  const current = weather?.current;

  const code = current?.weather_code ?? 2;

  const label =
    code === 0
      ? "Clear sky"
      : code <= 3
      ? "Partly cloudy"
      : code < 60
      ? "Cloudy conditions"
      : "Rain expected";

  return (

    <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#164d57] via-[#176b70] to-[#52a99a] p-6 text-white shadow-soft">

      <div className="absolute -right-8 -top-10 h-48 w-48 rounded-full border-[28px] border-white/5" />

      <div className="relative flex items-start justify-between">

        <div>

          <p className="text-xs font-bold uppercase tracking-[.18em] text-teal-100">
            Weather snapshot
          </p>

          <h3 className="mt-1 text-lg font-extrabold">
            {place}
          </h3>

          <p className="mt-1 text-xs text-teal-100">
            {label}
          </p>

        </div>

        <CloudSun
          size={38}
          className="text-[#ffe1a8]"
        />

      </div>

      <div className="relative mt-6 flex items-end gap-2">

        <span className="text-6xl font-extrabold tracking-tighter">

          {current
            ? Math.round(current.temperature_2m)
            : "28"}°

        </span>

        <span className="mb-2 text-sm text-teal-100">
          Celsius
        </span>

      </div>

      <div className="relative mt-6 grid grid-cols-2 gap-3 border-t border-white/15 pt-4">

        <div className="flex items-center gap-2 text-xs text-teal-50">

          <Droplets size={16} />

          Humidity

          <b className="ml-auto text-white">
            {current?.relative_humidity_2m ?? 72}%
          </b>

        </div>

        <div className="flex items-center gap-2 text-xs text-teal-50">

          <Wind size={16} />

          Wind

          <b className="ml-auto text-white">
            {current?.wind_speed_10m ?? 12} km/h
          </b>

        </div>

      </div>

    </div>

  );

}
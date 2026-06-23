import { useEffect, useState } from "react";
import { getWeather } from "../services/weatherApi";

function WeatherWidget() {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    getWeather().then(setWeather);
  }, []);

  if (!weather) return <p>Loading weather...</p>;

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 shadow-lg hover:shadow-green-500/20 transition-all">
      <h2 className="text-xl font-semibold text-green-400 mb-4">🌤 Weather</h2>

      <p className="text-4xl font-bold">{weather.main.temp}°C</p>

      <p className="text-zinc-400 mt-2">Hyderabad</p>

    <div className="flex justify-between mt-4 text-sm">
        <span>💧 {weather.main.humidity}%</span>
        <span>🌬 {weather.wind.speed} m/s</span>
    </div>
    </div>
  );
}

export default WeatherWidget;
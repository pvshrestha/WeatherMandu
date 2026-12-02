import { useEffect, useState } from "react";
import { CITIES, fetchCurrentWeather } from "./weather";

function getInitialCity() {
  const savedCity = window.localStorage.getItem("weather-city");
  return CITIES.find((city) => city.name === savedCity)?.name ?? "Kathmandu";
}

export default function Home({ unit, setUnit, theme, setTheme }) {
  const [cityName, setCityName] = useState(getInitialCity);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const city = CITIES.find((item) => item.name === cityName) ?? CITIES[0];

  useEffect(() => {
    window.localStorage.setItem("weather-city", cityName);
  }, [cityName]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadWeather() {
      setLoading(true);
      setError("");

      try {
        const currentWeather = await fetchCurrentWeather(city, controller.signal);
        setWeather(currentWeather);
      } catch (fetchError) {
        if (fetchError.name !== "AbortError") {
          setError(fetchError.message || "Weather data could not be loaded.");
          setWeather(null);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadWeather();
    return () => controller.abort();
  }, [city]);

  const temperature =
    weather && unit === "fahrenheit"
      ? (weather.temperature * 9) / 5 + 32
      : weather?.temperature;

  return (
    <section className="weather-page">
      <div className="weather-intro">
        <p className="eyebrow">YOUR LOCAL WEATHER, ANYWHERE</p>
        <h1>Know before you go.</h1>
        <p>Current conditions and a little more clarity for your day.</p>
      </div>

      <section className="weather-card" aria-labelledby="weather-heading">
        <div className="weather-card-top">
          <div>
            <label className="field-label" htmlFor="city-select">Choose a city</label>
            <select
              id="city-select"
              value={cityName}
              onChange={(event) => setCityName(event.target.value)}
            >
              {CITIES.map((option) => (
                <option key={option.name} value={option.name}>
                  {option.name}, {option.country}
                </option>
              ))}
            </select>
          </div>
          <div className="preferences" aria-label="Weather preferences">
            <label className="field-label" htmlFor="unit-select">Temperature</label>
            <select
              id="unit-select"
              value={unit}
              onChange={(event) => setUnit(event.target.value)}
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="fahrenheit">Fahrenheit (°F)</option>
            </select>
            <button
              className="theme-toggle"
              type="button"
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-pressed={theme === "dark"}
            >
              {theme === "dark" ? "☀ Light mode" : "☾ Dark mode"}
            </button>
          </div>
        </div>
        <div className="weather-current">
          <div>
            <p className="eyebrow">CURRENT CONDITIONS</p>
            <h2 id="weather-heading">{city.name}</h2>
            <p className="country-name">{city.country}</p>
          </div>
          {loading && <p role="status">Loading current weather…</p>}
          {!loading && error && <p className="error-message" role="alert">{error}</p>}
          {!loading && weather && (
            <div className="weather-metrics" aria-live="polite">
              <div className="temperature">
                {Math.round(temperature)}<span>°{unit === "celsius" ? "C" : "F"}</span>
              </div>
              <p className="condition">{weather.condition}</p>
              <div className="humidity">
                <span aria-hidden="true">◌</span>
                <span>Humidity</span>
                <strong>{weather.humidity}%</strong>
              </div>
              <p className="updated-time">Updated {weather.updatedAt}</p>
            </div>
          )}
        </div>
        <p className="data-credit">Live weather data from Open-Meteo</p>
      </section>
      <p className="preference-note">Your city, temperature unit, and theme are saved in this browser.</p>
    </section>
  );
}

import { useEffect, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import About from "./About";
import Contact from "./Contact";
import Home from "./Home";
import Navbar from "./navbar";

function getStoredPreference(key, allowedValues, fallback) {
  const storedValue = window.localStorage.getItem(key);
  return allowedValues.includes(storedValue) ? storedValue : fallback;
}
export default function App() {
  const [unit, setUnit] = useState(() =>
    getStoredPreference("weather-unit", ["celsius", "fahrenheit"], "celsius"),
  );
  const [theme, setTheme] = useState(() =>
    getStoredPreference("weather-theme", ["light", "dark"], "light"),
  );
  useEffect(() => {
    window.localStorage.setItem("weather-unit", unit);
  }, [unit]);
  useEffect(() => {
    window.localStorage.setItem("weather-theme", theme);
  }, [theme]);
  return (
    <BrowserRouter>
      <div className={`app-shell theme-${theme}`}>
        <Navbar />
        <main className="page-content">
          <Routes>
            <Route
              path="/"
              element={
                <Home
                  unit={unit}
                  setUnit={setUnit}
                  theme={theme}
                  setTheme={setTheme}
                />
              }
            />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<section className="content-card"><h1>Page not found</h1><p>The page you requested does not exist.</p></section>} />
          </Routes>
        </main>
        <footer className="site-footer">WeatherMandu · Weather for wherever you are</footer>
      </div>
    </BrowserRouter>
  );
}

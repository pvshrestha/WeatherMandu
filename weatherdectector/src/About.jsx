export default function About() {
  return (
    <article className="content-card">
      <p className="eyebrow">ABOUT THE PROJECT</p>
      <h1>Weather, made simple.</h1>
      <p className="page-lead">
        WeatherMandu is a lightweight weather dashboard built to make current
        conditions easy to check across the world.
      </p>
      <p>API used: OpenWeatherMap Current Weather API.</p>
      <p>API key setting: <code>VITE_OPENWEATHER_API_KEY</code></p>
      <p>Endpoint: <code>https://api.openweathermap.org/data/2.5/weather</code></p>
      <h2>Built with</h2>
      <ul className="stack-list">
        <li><strong>React</strong><span>Reusable, responsive user interfaces</span></li>
        <li><strong>Vite</strong><span>Fast local development and production builds</span></li>
        <li><strong>React Router</strong><span>Client-side navigation between pages</span></li>
        <li><strong>OpenWeatherMap</strong><span>Live weather data for the selected city</span></li>
        <li><strong>Browser Local Storage</strong><span>Persistent city and display preferences</span></li>
      </ul>
    </article>
  );
}

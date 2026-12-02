# WeatherMandu

A React weather dashboard with Home, About, and Contact pages. It shows
temperature, humidity, and weather conditions for several cities. The selected
city, temperature unit, and theme are saved in the browser's Local Storage.

## Weather API

WeatherMandu uses the Open-Meteo Forecast API for live current conditions:

```text
https://api.open-meteo.com/v1/forecast
```

The app requests temperature, relative humidity, and weather code for the
selected city's coordinates. Open-Meteo does not require an API key.

## Run locally

Install dependencies:

```sh
npm install
```

Start the app:

```sh
npm run dev
```

## Build

```sh
npm run build
npm run preview
```

## Requirements

- Node.js 20.19+ or 22.12+
- npm

The Contact form is a front-end demonstration and does not send messages to a
server.

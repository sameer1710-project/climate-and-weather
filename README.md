# SkyCast – Weather & Climate Clone App

A beginner-friendly, frontend-only weather and climate website with four pages. Users can search for a city and view current weather, a 7-day forecast, and a simple recent-weather snapshot.

## 1. Project pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Landing page, city search and links to features |
| Current Weather | `weather.html` | Temperature, feels-like temperature, humidity, wind and precipitation |
| 7-Day Forecast | `forecast.html` | Daily weather conditions, maximum/minimum temperature and rain probability |
| Climate Insights | `climate.html` | Recent temperature and rain-probability indicators with a weather-vs-climate explanation |
| live site | file:///C:/Users/HP/Downloads/weather_climate_clone/weather_climate_clone/index.html

## 2. Technologies used

- **HTML5** – creates the four web pages and their content.
- **CSS3** – provides layout, colors, cards and responsive design.
- **JavaScript** – handles city search, API requests and page updates.
- **Open-Meteo API** – supplies geocoding and weather data. It can be used without an API key for this educational project.
- **Local Storage** – remembers the last selected city in the browser.

## 3. Folder structure

```text
weather_climate_clone/
│
├── index.html
├── weather.html
├── forecast.html
├── climate.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    └── app.js
```

## 4. How to run the project

1. Download and extract `weather_climate_clone.zip`.
2. Open the extracted folder in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html`.
5. Select **Open with Live Server**.
6. Enter a city name, such as Chennai, Mumbai or Bengaluru.
7. Use the navigation links to open the other three pages.

An internet connection is required because the app fetches live data from Open-Meteo. If the data does not appear, check your internet connection and try again.

## 5. API used

The app uses these public Open-Meteo endpoints:

- Geocoding: `https://geocoding-api.open-meteo.com/v1/search`
- Forecast: `https://api.open-meteo.com/v1/forecast`

The geocoding API converts a city name into latitude and longitude. The forecast API uses those coordinates to return current weather and daily forecast information. No secret API key is stored in the project.

## 6. Main features

- Search weather by city name.
- Display current temperature and weather condition.
- Show feels-like temperature, humidity, wind speed and precipitation.
- Display a 7-day forecast.
- Show a small recent-weather snapshot on the Climate page.
- Save the last searched city using browser local storage.
- Responsive layout for desktop and mobile screens.

## 7. Important note about climate data

Weather and climate are not the same. Weather means short-term atmospheric conditions. Climate means long-term patterns, usually assessed over periods of around 30 years or more.

For a simple beginner demonstration, the Climate page calculates indicators from the latest 7-day forecast data. These are **recent-weather indicators, not official long-term climate averages**. A future version can use historical climate datasets to calculate 30-year averages.

## 8. Limitations and future improvements

- This is a frontend-only project. It has no database, login system or custom backend.
- API data requires an internet connection.
- City names must be recognised by the geocoding service.
- Climate information is a simplified recent snapshot.

Possible future improvements include adding charts, air-quality information, severe-weather alerts, saved favourite cities, historical climate charts and a backend database.

## 9. Credits

Weather and geocoding data: [Open-Meteo](https://open-meteo.com/)

This project is created for learning and academic demonstration. It is not intended for emergency weather decisions.

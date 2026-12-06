// SkyCast frontend: city search and weather data using the free Open-Meteo API.
const SkyCast = (() => {
  const geoUrl = 'https://geocoding-api.open-meteo.com/v1/search';
  const weatherUrl = 'https://api.open-meteo.com/v1/forecast';

  async function findCity(city) {
    try {
      const response = await fetch(`${geoUrl}?name=${encodeURIComponent(city)}&count=1&language=en&format=json`);
      if (!response.ok) throw new Error('City search failed');
      const data = await response.json();
      if (!data.results || !data.results.length) return null;
      const p = data.results[0];
      return { name: p.name, country: p.country || '', latitude: p.latitude, longitude: p.longitude };
    } catch (error) {
      console.error(error); return null;
    }
  }
  function savePlace(place) { localStorage.setItem('skycastPlace', JSON.stringify(place)); }
  function getPlace() {
    try { return JSON.parse(localStorage.getItem('skycastPlace')); } catch { return null; }
  }
  async function getWeather(place, extra = '') {
    const params = new URLSearchParams({
      latitude: place.latitude, longitude: place.longitude,
      current: 'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,wind_speed_10m,weather_code',
      daily: 'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max',
      forecast_days: '7', timezone: 'auto'
    });
    if (extra) params.set('past_days', '0');
    const response = await fetch(`${weatherUrl}?${params}`);
    if (!response.ok) throw new Error('Weather service is unavailable');
    return response.json();
  }
  function condition(code) {
    if (code === 0) return ['Clear sky', '☀️'];
    if ([1,2].includes(code)) return ['Mainly clear / partly cloudy', '🌤️'];
    if (code === 3) return ['Overcast', '☁️'];
    if ([45,48].includes(code)) return ['Fog', '🌫️'];
    if ([51,53,55,56,57].includes(code)) return ['Drizzle', '🌦️'];
    if ([61,63,65,66,67,80,81,82].includes(code)) return ['Rain', '🌧️'];
    if ([71,73,75,77,85,86].includes(code)) return ['Snow', '❄️'];
    if ([95,96,99].includes(code)) return ['Thunderstorm', '⛈️'];
    return ['Variable conditions', '🌥️'];
  }
  const round = n => Math.round(n);
  async function showCurrent(place) {
    const status = document.getElementById('status'), panel = document.getElementById('weatherResult');
    try {
      status.textContent = 'Loading latest conditions…';
      const d = await getWeather(place), c = d.current, info = condition(c.weather_code);
      panel.innerHTML = `<div class="weather-main"><div><div class="place-name">${place.name}, ${place.country}</div><p class="condition">${info[1]} ${info[0]}</p><p class="condition">Updated: ${c.time.replace('T',' ')}</p></div><div class="temperature">${round(c.temperature_2m)}°C</div></div><div class="metric-grid"><div class="metric"><span>Feels like</span><strong>${round(c.apparent_temperature)}°C</strong></div><div class="metric"><span>Humidity</span><strong>${c.relative_humidity_2m}%</strong></div><div class="metric"><span>Wind speed</span><strong>${c.wind_speed_10m} km/h</strong></div><div class="metric"><span>Precipitation</span><strong>${c.precipitation} mm</strong></div></div>`;
      panel.classList.remove('hidden'); status.textContent = 'Current conditions for ' + place.name; savePlace(place);
    } catch(e) { status.textContent = 'Unable to load weather. Check your internet connection and try again.'; console.error(e); }
  }
  async function showForecast(place) {
    const status = document.getElementById('status'), grid = document.getElementById('forecastResult');
    try {
      status.textContent = 'Loading 7-day forecast…';
      const d = await getWeather(place);
      grid.innerHTML = d.daily.time.map((date,i) => {
        const info = condition(d.daily.weather_code[i]);
        const day = new Date(date + 'T12:00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short'});
        return `<article class="day-card"><div class="day">${day}</div><div class="emoji">${info[1]}</div><div>${info[0]}</div><p><strong>${round(d.daily.temperature_2m_max[i])}°</strong> / ${round(d.daily.temperature_2m_min[i])}°</p><small>Rain chance: ${d.daily.precipitation_probability_max[i] ?? '—'}%</small></article>`;
      }).join('');
      status.textContent = `Forecast for ${place.name}, ${place.country}`; savePlace(place);
    } catch(e) { status.textContent = 'Unable to load forecast. Check your internet connection.'; console.error(e); }
  }
  async function showClimate(place) {
    const status = document.getElementById('status'), panel = document.getElementById('climateResult');
    try {
      status.textContent = 'Loading climate snapshot…';
      // This uses the current 7-day dataset to provide simple recent indicators, not 30-year climate normals.
      const d = await getWeather(place), days = d.daily;
      const highs = days.temperature_2m_max.filter(Number.isFinite), lows = days.temperature_2m_min.filter(Number.isFinite);
      const avgHigh = highs.reduce((a,b)=>a+b,0)/highs.length, avgLow = lows.reduce((a,b)=>a+b,0)/lows.length;
      const rain = days.precipitation_probability_max.filter(Number.isFinite);
      const rainAvg = rain.reduce((a,b)=>a+b,0)/(rain.length || 1);
      panel.innerHTML = `<div class="place-name">${place.name}, ${place.country}</div><p class="condition">A recent 7-day weather snapshot</p><div class="climate-stats"><div class="climate-stat"><span>Average daily high</span><strong>${round(avgHigh)}°C</strong></div><div class="climate-stat"><span>Average daily low</span><strong>${round(avgLow)}°C</strong></div><div class="climate-stat"><span>Average rain probability</span><strong>${round(rainAvg)}%</strong></div></div>`;
      panel.classList.remove('hidden'); status.textContent = 'Snapshot loaded for ' + place.name; savePlace(place);
    } catch(e) { status.textContent = 'Unable to load climate indicators. Check your internet connection.'; console.error(e); }
  }
  return { findCity, savePlace, getPlace, showCurrent, showForecast, showClimate };
})();
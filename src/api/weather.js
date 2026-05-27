const GEO_API = 'https://geocoding-api.open-meteo.com/v1/search';
const WEATHER_API = 'https://api.open-meteo.com/v1/forecast';

export async function searchCities(query) {
  if (!query.trim()) return [];
  const url = `${GEO_API}?name=${encodeURIComponent(query)}&count=8&language=en&format=json`;
  const res = await fetch(url);
  const data = await res.json();
  return data.results || [];
}

export async function getWeather(lat, lon) {
  const url =
    `${WEATHER_API}?latitude=${lat}&longitude=${lon}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,pressure_msl,us_aqi_pm2_5,us_aqi_pm10` +
    `&hourly=temperature_2m,weather_code,precipitation_probability` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum,wind_speed_10m_max` +
    `&timezone=auto&forecast_days=7`;

  const res = await fetch(url);
  return await res.json();
}

// AQI categories based on US EPA standards
export function getAQICategory(aqi) {
  if (aqi == null || aqi === undefined || aqi === 0) return { label: 'N/A', color: '#94a3b8', level: 0 };
  if (aqi <= 50) return { label: 'Good', color: '#22c55e', level: 1 };
  if (aqi <= 100) return { label: 'Moderate', color: '#eab308', level: 2 };
  if (aqi <= 150) return { label: 'Unhealthy for Sensitive', color: '#f97316', level: 3 };
  if (aqi <= 200) return { label: 'Unhealthy', color: '#ef4444', level: 4 };
  if (aqi <= 300) return { label: 'Very Unhealthy', color: '#a855f7', level: 5 };
  return { label: 'Hazardous', color: '#7f1d1d', level: 6 };
}

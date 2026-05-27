import { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import WeatherIcon from './components/WeatherIcon';
import { getWeather, getAQICategory } from './api/weather';

// Default city coordinates (London)
const DEFAULT_COORDS = { lat: 51.5074, lon: -0.1278 };
const DEFAULT_NAME = 'London';

const WEATHER_DESC = {
  0: 'Clear sky', 1: 'Mainly clear', 2: 'Partly cloudy', 3: 'Overcast',
  45: 'Fog', 48: 'Depositing rime frost',
  51: 'Light drizzle', 53: 'Moderate drizzle', 55: 'Dense drizzle',
  56: 'Light freezing drizzle', 57: 'Dense freezing drizzle',
  61: 'Slight rain', 63: 'Moderate rain', 65: 'Heavy rain',
  66: 'Light freezing rain', 67: 'Heavy freezing rain',
  71: 'Slight snow', 73: 'Moderate snow', 75: 'Heavy snow',
  77: 'Snow grains',
  80: 'Slight rain showers', 81: 'Moderate rain showers', 82: 'Violent rain showers',
  85: 'Slight snow showers', 86: 'Heavy snow showers',
  95: 'Thunderstorm', 96: 'Thunderstorm with slight hail', 99: 'Thunderstorm with heavy hail',
};

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

function windDir(deg) {
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round(deg / 45) % 8];
}

function App() {
  const [weather, setWeather] = useState(null);
  const [cityName, setCityName] = useState(DEFAULT_NAME);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchWeather = useCallback(async (lat, lon, name) => {
    setLoading(true);
    setError('');
    try {
      const data = await getWeather(lat, lon);
      setWeather(data);
      setCityName(name);
    } catch (err) {
      setError('Failed to fetch weather data. Please try again.');
      console.error(err);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchWeather(DEFAULT_COORDS.lat, DEFAULT_COORDS.lon, DEFAULT_NAME);
  }, [fetchWeather]);

  const handleCitySelect = (city) => {
    fetchWeather(city.latitude, city.longitude, city.name);
  };

  const current = weather?.current;
  const daily = weather?.daily;
  const hourly = weather?.hourly;

  // Today's hourly forecast: filter to today's date
  const today = new Date().toISOString().split('T')[0];
  const todayHours = hourly
    ? hourly.time
        .map((t, i) => ({
          time: t.slice(11, 16),
          fullTime: t,
          temp: hourly.temperature_2m[i],
          code: hourly.weather_code[i],
          precipitation: hourly.precipitation_probability?.[i] ?? null,
        }))
        .filter((h) => h.fullTime.startsWith(today))
    : [];

  // Daily forecast
  const dailyForecast = daily
    ? daily.time.map((t, i) => ({
        date: t,
        weekday: WEEKDAYS[new Date(t + 'T00:00').getDay()],
        max: daily.temperature_2m_max[i],
        min: daily.temperature_2m_min[i],
        code: daily.weather_code[i],
        precipitation: daily.precipitation_sum[i],
        wind: daily.wind_speed_10m_max[i],
      }))
    : [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950">
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Header / Search */}
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 tracking-tight">
            {loading ? 'Loading...' : cityName}
          </h1>
          <p className="text-slate-400 mb-6">
            {current ? WEATHER_DESC[current.weather_code] || 'Unknown' : ''}
          </p>
          <SearchBar onCitySelect={handleCitySelect} />
        </header>

        {error && (
          <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-5 py-4 rounded-2xl text-center mb-6">
            {error}
          </div>
        )}

        {/* Current Weather */}
        {current && !loading && (
          <div className="animate-fade-in">
            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-sm mb-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-7xl font-bold text-white tracking-tighter">
                    {Math.round(current.temperature_2m)}°
                  </div>
                  <div className="text-slate-400 mt-1 text-lg">
                    Feels like {Math.round(current.apparent_temperature)}°
                  </div>
                  <div className="flex gap-6 mt-4 text-slate-300 text-sm">
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                      </svg>
                      <span>{Math.round(current.wind_speed_10m)} km/h {windDir(current.wind_direction_10m)}</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                      </svg>
                      <span>{current.relative_humidity_2m}% humidity</span>
                    </div>
                    {current.us_aqi_pm2_5 != null && (
                      <div className="flex items-center gap-1.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        {(() => {
                          const aqi = current.us_aqi_pm2_5;
                          const aqiInfo = getAQICategory(aqi);
                          return (
                            <span className="flex items-center gap-1.5" style={{ color: aqiInfo.color }}>
                              AQI {aqi} • {aqiInfo.label}
                            </span>
                          );
                        })()}
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                      </svg>
                      <span>{Math.round(current.pressure_msl)} hPa</span>
                    </div>
                  </div>
                </div>
                <WeatherIcon code={current.weather_code} size={128} />
              </div>
            </div>

            {/* Today's hourly */}
            {todayHours.length > 0 && (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm mb-4 animate-slide-up">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  Hourly Forecast
                </h2>
                <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-thin">
                  {todayHours.map((h, i) => (
                    <div key={i} className="flex flex-col items-center gap-2 min-w-[60px]">
                      <span className="text-xs text-slate-500">{h.time}</span>
                      <WeatherIcon code={h.code} size={32} />
                      <span className="text-sm font-semibold text-white">{Math.round(h.temp)}°</span>
                      {h.precipitation !== null && (
                        <span className="text-xs text-sky-400">{h.precipitation}%</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* 7-day forecast */}
            {dailyForecast.length > 0 && (
              <div className="bg-white/5 border border-white/10 rounded-3xl p-6 backdrop-blur-sm animate-slide-up">
                <h2 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
                  7-Day Forecast
                </h2>
                <div className="space-y-1">
                  {dailyForecast.map((d, i) => {
                    const range = Math.max(...dailyForecast.map((x) => x.max)) - Math.min(...dailyForecast.map((x) => x.min));
                    const left = range > 0 ? ((d.min - Math.min(...dailyForecast.map((x) => x.min))) / range) * 100 : 30;
                    const width = range > 0 ? ((d.max - d.min) / range) * 100 : 40;
                    return (
                      <div
                        key={d.date}
                        className="flex items-center gap-4 py-2.5 px-2 rounded-xl hover:bg-white/5 transition-colors"
                      >
                        <span className="w-12 text-sm font-medium text-slate-300">
                          {i === 0 ? 'Today' : d.weekday}
                        </span>
                        <WeatherIcon code={d.code} size={28} />
                        <span className="text-xs text-slate-500 w-6 text-right">{Math.round(d.min)}°</span>
                        <div className="flex-1 h-1.5 rounded-full bg-slate-800 relative mx-1">
                          <div
                            className="absolute h-full rounded-full bg-gradient-to-r from-sky-500 to-amber-500"
                            style={{ left: `${Math.max(0, left)}%`, width: `${Math.max(8, width)}%` }}
                          />
                        </div>
                        <span className="text-xs text-white w-6 font-medium">{(Math.round(d.max))}°</span>
                        {d.precipitation > 0 && (
                          <span className="text-xs text-sky-400 w-8 text-right">{d.precipitation.toFixed(1)}mm</span>
                        )}
                        {d.precipitation <= 0 && <span className="w-8" />}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Simple loader */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-16 h-16 border-4 border-slate-600 border-t-sky-400 rounded-full animate-spin mb-4" />
            <p className="text-slate-400">Fetching weather data...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
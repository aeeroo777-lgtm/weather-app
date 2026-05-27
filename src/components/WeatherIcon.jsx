function WeatherIcon({ code, size = 64, className = '' }) {
  // WMO weather codes -> icon mapping
  const iconFor = (c) => {
    if (c === 0) return 'clear'; // clear sky
    if (c === 1) return 'partly-cloudy'; // mainly clear
    if (c === 2) return 'cloudy'; // partly cloudy
    if (c === 3) return 'overcast'; // overcast
    if ([45, 48].includes(c)) return 'fog'; // fog
    if ([51, 53, 55, 56, 57].includes(c)) return 'drizzle'; // drizzle
    if ([61, 63, 65, 66, 67, 77, 80, 81, 82].includes(c)) return 'rain'; // rain
    if ([71, 73, 75, 78, 85, 86].includes(c)) return 'snow'; // snow
    if ([95, 96, 99].includes(c)) return 'thunderstorm'; // thunderstorm
    return 'clear';
  };

  const type = iconFor(code);

  const icons = {
    'clear': (
      <g>
        <circle cx="32" cy="32" r="14" fill="url(#sunGrad)" />
        <g stroke="#fbbf24" strokeWidth="2" strokeLinecap="round">
          <line x1="32" y1="4" x2="32" y2="8" />
          <line x1="32" y1="56" x2="32" y2="60" />
          <line x1="4" y1="32" x2="8" y2="32" />
          <line x1="56" y1="32" x2="60" y2="32" />
          <line x1="12.2" y1="12.2" x2="15.1" y2="15.1" />
          <line x1="48.9" y1="48.9" x2="51.8" y2="51.8" />
          <line x1="12.2" y1="51.8" x2="15.1" y2="48.9" />
          <line x1="48.9" y1="15.1" x2="51.8" y2="12.2" />
        </g>
      </g>
    ),
    'partly-cloudy': (
      <g>
        <circle cx="24" cy="24" r="10" fill="#fbbf24" />
        <path d="M32 30a10 10 0 0 1 10 10 9 9 0 0 1-9 9H22a9 9 0 0 1-9-9 9 9 0 0 1 6.5-8.6 10 10 0 0 1 12.5-1.4z" fill="url(#cloudGrad)" />
      </g>
    ),
    'cloudy': (
      <g>
        <path d="M20 28a10 10 0 0 1 10-10 10 10 0 0 1 10 10 9 9 0 0 1 7.9 13.2A9 9 0 0 1 49 50H20a9 9 0 0 1-9-9 9 9 0 0 1 9-9z" fill="url(#cloudGrad)" />
      </g>
    ),
    'overcast': (
      <g>
        <path d="M10 38a10 10 0 0 1 8-9.9 10 10 0 0 1 17.4-3.3A9 9 0 0 1 40 38a9 9 0 0 1-1.1 17.5H10A9 9 0 0 1 10 38z" fill="url(#cloudGrad)" />
        <path d="M14 42a10 10 0 0 1 10-10 10 10 0 0 1 10 10 9 9 0 0 1 7.9 13.2A9 9 0 0 1 49 50H14a9 9 0 0 1-9-9 9 9 0 0 1 9-9z" fill="#94a3b8" opacity="0.85" />
      </g>
    ),
    'fog': (
      <g>
        <line x1="8" y1="24" x2="56" y2="24" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        <line x1="8" y1="32" x2="56" y2="32" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
        <line x1="8" y1="40" x2="56" y2="40" stroke="#94a3b8" strokeWidth="4" strokeLinecap="round" />
      </g>
    ),
    'drizzle': (
      <g>
        <path d="M20 26a10 10 0 0 1 10-10 10 10 0 0 1 10 10 9 9 0 0 1 7.9 13.2A9 9 0 0 1 49 48H20a9 9 0 0 1-9-9 9 9 0 0 1 9-9z" fill="#94a3b8" />
        <line x1="24" y1="50" x2="20" y2="58" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="34" y1="50" x2="30" y2="58" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
        <line x1="44" y1="50" x2="40" y2="58" stroke="#60a5fa" strokeWidth="2.5" strokeLinecap="round" />
      </g>
    ),
    'rain': (
      <g>
        <path d="M20 24a10 10 0 0 1 10-10 10 10 0 0 1 10 10 9 9 0 0 1 7.9 13.2A9 9 0 0 1 49 46H20a9 9 0 0 1-9-9 9 9 0 0 1 9-9z" fill="#64748b" />
        <line x1="22" y1="48" x2="18" y2="58" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
        <line x1="34" y1="48" x2="30" y2="58" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
        <line x1="46" y1="48" x2="42" y2="58" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" />
      </g>
    ),
    'snow': (
      <g>
        <path d="M20 24a10 10 0 0 1 10-10 10 10 0 0 1 10 10 9 9 0 0 1 7.9 13.2A9 9 0 0 1 49 46H20a9 9 0 0 1-9-9 9 9 0 0 1 9-9z" fill="#94a3b8" />
        <text x="22" y="56" fill="#e2e8f0" fontSize="14" fontFamily="serif">&#10052;</text>
        <text x="34" y="56" fill="#e2e8f0" fontSize="14" fontFamily="serif">&#10052;</text>
        <text x="46" y="56" fill="#e2e8f0" fontSize="14" fontFamily="serif">&#10052;</text>
      </g>
    ),
    'thunderstorm': (
      <g>
        <path d="M20 24a10 10 0 0 1 10-10 10 10 0 0 1 10 10 9 9 0 0 1 7.9 13.2A9 9 0 0 1 49 46H20a9 9 0 0 1-9-9 9 9 0 0 1 9-9z" fill="#475569" />
        <path d="M32 44L26 56h6l-2 10 8-12h-6l2-10z" fill="#fbbf24" />
      </g>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      className={className}
      style={{ overflow: 'visible' }}
    >
      <defs>
        <linearGradient id="sunGrad" x1="0" y1="0" x2="64" y2="64">
          <stop offset="0%" stopColor="#fbbf24" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="cloudGrad" x1="0" y1="16" x2="64" y2="48">
          <stop offset="0%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      {icons[type]}
    </svg>
  );
}

export default WeatherIcon;

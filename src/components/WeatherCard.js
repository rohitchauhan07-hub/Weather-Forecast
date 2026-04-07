import React from 'react';

export default function WeatherCard({ data }) {
  const { name, sys, main, wind, weather, dt, timezone } = data;

  // Local time at the searched city
  const localTime = new Date((dt + timezone) * 1000);
  const dateStr = localTime.toUTCString().replace(' GMT', '');

  const iconUrl = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;

  return (
    <div className="weather-card">
      <div className="weather-card__header">
        <div>
          <h2>{name}, {sys.country}</h2>
          <p className="date">{dateStr}</p>
        </div>
        <img src={iconUrl} alt={weather[0].description} />
      </div>

      <p className="condition">{weather[0].description}</p>
      <p className="temp">{Math.round(main.temp)}°C</p>
      <p className="feels-like">Feels like {Math.round(main.feels_like)}°C</p>

      <div className="weather-card__details">
        <div>
          <span>💧</span>
          <span>{main.humidity}%</span>
          <small>Humidity</small>
        </div>
        <div>
          <span>💨</span>
          <span>{wind.speed} m/s</span>
          <small>Wind</small>
        </div>
        <div>
          <span>🌡️</span>
          <span>{main.pressure} hPa</span>
          <small>Pressure</small>
        </div>
        <div>
          <span>👁️</span>
          <span>{(data.visibility / 1000).toFixed(1)} km</span>
          <small>Visibility</small>
        </div>
      </div>
    </div>
  );
}

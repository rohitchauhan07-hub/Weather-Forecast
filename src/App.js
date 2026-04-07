import React, { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import ForecastChart from './components/ForecastChart';
import SearchHistory from './components/SearchHistory';
import { useWeather, useHistory } from './hooks/useWeather';
import './App.css';

export default function App() {
  const { weather, forecast, loading, error, search } = useWeather();
  const { history, fetchHistory, deleteEntry, toggleFavorite } = useHistory();
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => { fetchHistory(); }, [fetchHistory]);

  // Refresh history after a successful search
  useEffect(() => {
    if (weather) fetchHistory();
  }, [weather, fetchHistory]);

  const handleSearch = (city) => search(city);

  const handleGeolocate = () => {
    if (!navigator.geolocation) return;
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude: lat, longitude: lon } = pos.coords;
      // Use city name via reverse geocoding through our backend proxy
      const res = await fetch(`/api/weather?city=${lat},${lon}`);
      if (!res.ok) return;
      // Fallback: search by coords isn't supported in our route, so we just alert
      alert('Use the search bar — type your city name.');
    });
  };

  return (
    <div className={`app${darkMode ? ' dark' : ''}`}>
      <header className="app-header">
        <h1>🌤 WeatherApp</h1>
        <div className="header-actions">
          <button className="icon-btn" title="Use my location" onClick={handleGeolocate}>📍</button>
          <button className="icon-btn" title="Toggle theme" onClick={() => setDarkMode((d) => !d)}>
            {darkMode ? '☀️' : '🌙'}
          </button>
        </div>
      </header>

      <main className="app-main">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {loading && <div className="spinner" />}
        {error && <p className="error">{error}</p>}

        {weather && <WeatherCard data={weather} />}
        {forecast && <ForecastChart data={forecast} />}

        <SearchHistory
          history={history}
          onSelect={handleSearch}
          onDelete={deleteEntry}
          onToggleFavorite={toggleFavorite}
        />
      </main>
    </div>
  );
}

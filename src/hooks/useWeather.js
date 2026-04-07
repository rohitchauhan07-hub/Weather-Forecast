import { useState, useCallback } from 'react';
import axios from 'axios';

const BASE = process.env.REACT_APP_API_BASE;

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const search = useCallback(async (city) => {
    if (!city.trim()) return;
    setLoading(true);
    setError('');
    setWeather(null);
    setForecast(null);
    try {
      const [wRes, fRes] = await Promise.all([
        axios.get(`${BASE}/weather?city=${encodeURIComponent(city)}`),
        axios.get(`${BASE}/forecast?city=${encodeURIComponent(city)}`),
      ]);
      setWeather(wRes.data);
      setForecast(fRes.data);
    } catch (err) {
      setError(err.response?.data?.error || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  }, []);

  return { weather, forecast, loading, error, search };
}

export function useHistory() {
  const [history, setHistory] = useState([]);

  const fetchHistory = useCallback(async () => {
    const { data } = await axios.get(`${BASE}/history`);
    setHistory(data);
  }, []);

  const deleteEntry = useCallback(async (id) => {
    await axios.delete(`${BASE}/history/${id}`);
    setHistory((prev) => prev.filter((h) => h._id !== id));
  }, []);

  const toggleFavorite = useCallback(async (id) => {
    const { data } = await axios.patch(`${BASE}/history/${id}/favorite`);
    setHistory((prev) => prev.map((h) => (h._id === id ? data : h)));
  }, []);

  return { history, fetchHistory, deleteEntry, toggleFavorite };
}

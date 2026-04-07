import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function ForecastChart({ data }) {
  // Pick one entry per day (noon)
  const daily = data.list.filter((item) => item.dt_txt.includes('12:00:00')).slice(0, 5);

  const labels = daily.map((d) =>
    new Date(d.dt * 1000).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
  );
  const temps = daily.map((d) => Math.round(d.main.temp));

  const chartData = {
    labels,
    datasets: [
      {
        label: 'Temp (°C)',
        data: temps,
        fill: true,
        borderColor: '#4f9cf9',
        backgroundColor: 'rgba(79,156,249,0.15)',
        tension: 0.4,
        pointBackgroundColor: '#4f9cf9',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      y: { ticks: { color: 'var(--text-secondary)' }, grid: { color: 'var(--border)' } },
      x: { ticks: { color: 'var(--text-secondary)' }, grid: { display: false } },
    },
  };

  return (
    <div className="forecast-chart">
      <h3>5-Day Forecast</h3>
      <Line data={chartData} options={options} />
      <div className="forecast-cards">
        {daily.map((d) => (
          <div key={d.dt} className="forecast-day">
            <p>{new Date(d.dt * 1000).toLocaleDateString('en-US', { weekday: 'short' })}</p>
            <img
              src={`https://openweathermap.org/img/wn/${d.weather[0].icon}.png`}
              alt={d.weather[0].description}
            />
            <p>{Math.round(d.main.temp_max)}° / {Math.round(d.main.temp_min)}°</p>
          </div>
        ))}
      </div>
    </div>
  );
}

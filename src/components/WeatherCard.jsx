import React from 'react';

const WeatherCard = ({ weather, aqi }) => {
  const aqiText =
    aqi === 1
      ? 'Good'
      : aqi === 2
      ? 'Fair'
      : aqi === 3
      ? 'Moderate'
      : aqi === 4
      ? 'Poor'
      : 'Very Poor';

  return (
    <div className="w-full max-w-2xl bg-white p-6 rounded-2xl shadow-lg text-center flex flex-col gap-3">
      <h2 className="text-2xl font-semibold">{weather.name}</h2>
      <p className="text-lg">Temperature: {weather.main.temp}°C</p>
      <p className="text-lg">Humidity: {weather.main.humidity}%</p>
      <p className="text-lg">Airflow: {weather.wind.speed} m/s</p>
      <p className="text-lg">AQI: {aqiText}</p>
    </div>
  );
};

export default WeatherCard;
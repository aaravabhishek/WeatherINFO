import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Search from './components/Search';
import WeatherCard from './components/WeatherCard';
import axios from 'axios';

const App = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [aqi, setAqi] = useState(null);
  const [error, setError] = useState('');

  const API_KEY = '2acd3ed578360a3f6d0b55f0aa73d72d';

  const getWeather = async () => {
    try {
      const weatherRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
      );
      setWeatherData(weatherRes.data);

      const { lat, lon } = weatherRes.data.coord;
      const aqiRes = await axios.get(
        `https://api.openweathermap.org/data/2.5/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`
      );
      setAqi(aqiRes.data.list[0].main.aqi);

      setError('');
    } catch (err) {
      setError('City not found!');
      setWeatherData(null);
      setAqi(null);
    }
  };

  return (
    <div className="min-h-screen bg-blue-200 flex flex-col items-center p-6">
      <Navbar />
      <Search city={city} setCity={setCity} getWeather={getWeather} />
      {error && <p className="text-red-600 mt-4">{error}</p>}
      {weatherData && <WeatherCard weather={weatherData} aqi={aqi} />}
    </div>
  );
};

export default App;
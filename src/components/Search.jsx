import React from 'react';

const Search = ({ city, setCity, getWeather }) => {
  return (
    <div className="flex mb-6 w-full max-w-2xl">
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="flex-1 p-3 rounded-l-xl border border-gray-400 outline-none"
      />
      <button
        onClick={getWeather}
        className="p-3 bg-cyan-500 text-white rounded-r-xl hover:bg-cyan-600 transition"
      >
        Get Weather
      </button>
    </div>
  );
};

export default Search;
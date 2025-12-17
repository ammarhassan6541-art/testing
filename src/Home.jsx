import { useState } from 'react';
import WeatherCard from './WeatherCard';

const API_KEY = 'YOUR_API_KEY';

function Home() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState('');

  const getWeather = async () => {
    if (!city) return;

    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=f65e32faa80c40a876bd4112cd36e525`
      );
      const data = await res.json();

      if (data.cod !== 200) {
        setError('City not found');
        setWeather(null);
        return;
      }

      setWeather(data);
      setError('');
    } catch {
      setError('Something went wrong');
    }
  };

  return (
    <div className="p-6 flex flex-col items-center min-h-screen bg-gradient-to-br from-sky-100 to-blue-50">
      
      {/* Title */}
      <h2 className="text-4xl font-bold mb-8 text-gray-800 drop-shadow-sm">
        Search Weather
      </h2>

      {/* Input & Button */}
      <div className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-md">
        <input
          type="text"
          placeholder="Enter city name"
          className="flex-1 p-3 rounded-xl border border-gray-300 shadow-sm focus:outline-none focus:ring-2 focus:ring-sky-400 transition"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button
          onClick={getWeather}
          className="bg-sky-600 hover:bg-sky-700 text-white px-6 py-3 rounded-xl shadow-md transition transform hover:scale-105"
        >
          Search
        </button>
      </div>

      {/* Error message */}
      {error && <p className="text-red-500 mt-4 font-medium">{error}</p>}

      {/* Weather Card */}
      {weather && (
        <div className="mt-10 w-full max-w-lg">
          <WeatherCard weather={weather} />
        </div>
      )}
    </div>
  );
}

export default Home;

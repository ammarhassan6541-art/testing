import { 
  WiDaySunny, 
  WiCloudy, 
  WiRain, 
  WiSnow, 
  WiThunderstorm, 
  WiFog,
  WiCloud,
  WiDayCloudy,
  WiThermometer,
  WiStrongWind,
  WiHumidity
} from "react-icons/wi";
import { FaWind, FaTemperatureHigh, FaTimes } from "react-icons/fa";
import { useState } from 'react';

function WeatherCard({ weather }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  // Get appropriate weather icon component
  const getWeatherIcon = () => {
    const condition = weather.weather[0].main.toLowerCase();
    const iconSize = 48;
    
    if (condition.includes('clear')) return <WiDaySunny size={iconSize} className="text-yellow-500" />;
    if (condition.includes('cloud')) {
      if (condition.includes('few') || condition.includes('scattered')) {
        return <WiDayCloudy size={iconSize} className="text-gray-400" />;
      }
      return <WiCloudy size={iconSize} className="text-gray-500" />;
    }
    if (condition.includes('rain')) return <WiRain size={iconSize} className="text-blue-500" />;
    if (condition.includes('snow')) return <WiSnow size={iconSize} className="text-blue-300" />;
    if (condition.includes('thunder')) return <WiThunderstorm size={iconSize} className="text-purple-500" />;
    if (condition.includes('mist') || condition.includes('fog')) return <WiFog size={iconSize} className="text-gray-300" />;
    return <WiCloud size={iconSize} className="text-gray-400" />;
  };

  // Temperature color based on temp
  const getTempColor = () => {
    const temp = weather.main.temp;
    if (temp <= 0) return 'text-blue-600';
    if (temp <= 10) return 'text-blue-400';
    if (temp <= 20) return 'text-green-500';
    if (temp <= 30) return 'text-orange-500';
    return 'text-red-500';
  };

  // Handle delete click with animation
  const handleDelete = () => {
    setIsDeleting(true);
    // Wait for animation to complete before hiding
    setTimeout(() => {
      setIsVisible(false);
    }, 300);
  };

  // If card is not visible, return null
  if (!isVisible) {
    return null;
  }

  return (
    <div className={`
      bg-gradient-to-br from-blue-50 to-white shadow-xl rounded-2xl p-6 w-80 mx-auto 
      transform transition-all duration-300 hover:scale-105 relative group
      ${isDeleting ? 'opacity-0 scale-95 -translate-y-2' : 'opacity-100 scale-100'}
    `}>
      
      {/* Cancel/Delete Button - Top Right Corner */}
      <button
        onClick={handleDelete}
        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 
                 opacity-0 group-hover:opacity-100 transition-all duration-300 
                 hover:bg-red-600 transform hover:scale-110 z-10 shadow-lg"
        aria-label="Remove weather card"
        title="Remove this location"
      >
        <FaTimes size={16} />
      </button>
      
      {/* Alternative: Always visible delete button */}
      {/* <button
        onClick={handleDelete}
        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-2 
                 hover:bg-red-600 transform hover:scale-110 z-10 shadow-lg transition-all duration-200"
        aria-label="Remove weather card"
        title="Remove this location"
      >
        <FaTimes size={16} />
      </button> */}
      
      {/* Header with location and weather icon */}
      <div className="flex justify-between items-start mb-6">
        <div className="pr-4">
          <h3 className="text-2xl font-bold text-gray-800 truncate">{weather.name}</h3>
          <p className="text-gray-500 text-sm">{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })}</p>
        </div>
        <div className="text-center">
          {getWeatherIcon()}
          <p className="text-gray-600 text-sm capitalize mt-1 truncate max-w-[120px]">
            {weather.weather[0].description}
          </p>
        </div>
      </div>

      {/* Main Temperature */}
      <div className={`text-center mb-6 ${getTempColor()}`}>
        <div className="flex items-center justify-center gap-2">
          <FaTemperatureHigh className="text-xl" />
          <span className="text-5xl font-bold">{Math.round(weather.main.temp)}</span>
          <span className="text-3xl">°C</span>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 gap-4 mt-6">
        {/* Feels Like */}
        <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
          <WiThermometer className="text-blue-500 text-2xl" />
          <div>
            <p className="text-xs text-gray-500">Feels Like</p>
            <p className="font-semibold">{Math.round(weather.main.feels_like)}°C</p>
          </div>
        </div>

        {/* Humidity */}
        <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
          <WiHumidity className="text-blue-400 text-2xl" />
          <div>
            <p className="text-xs text-gray-500">Humidity</p>
            <p className="font-semibold">{weather.main.humidity}%</p>
          </div>
        </div>

        {/* Wind */}
        <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
          <WiStrongWind className="text-gray-500 text-2xl" />
          <div>
            <p className="text-xs text-gray-500">Wind</p>
            <p className="font-semibold">{weather.wind.speed} km/h</p>
          </div>
        </div>

        {/* Pressure */}
        <div className="bg-blue-50 rounded-xl p-3 flex items-center gap-3">
          <FaWind className="text-gray-600 text-xl" />
          <div>
            <p className="text-xs text-gray-500">Pressure</p>
            <p className="font-semibold">{weather.main.pressure} hPa</p>
          </div>
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-6 pt-4 border-t border-gray-100">
        <div className="flex justify-between text-sm text-gray-600">
          <span>Min: {Math.round(weather.main.temp_min)}°C</span>
          <span>Max: {Math.round(weather.main.temp_max)}°C</span>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;
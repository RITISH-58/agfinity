import React from 'react';
import { CloudRain, Thermometer, Wind, Droplets, Cloud } from 'lucide-react';

const WeatherCard = ({ weather }) => {
  if (!weather) return <div className="p-6 bg-white rounded-2xl shadow-sm animate-pulse h-32">Loading weather...</div>;

  return (
    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-6 shadow-sm border border-blue-200">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-xl font-bold text-gray-800">{weather.location}</h3>
          <p className="text-sm text-gray-500 capitalize">{weather.condition}</p>
        </div>
        <div className="text-4xl font-extrabold text-blue-600">
          {weather.temperature}°C
        </div>
      </div>
      
      <div className="grid grid-cols-2 gap-4 mt-6">
        <div className="flex items-center text-sm font-medium text-gray-700">
           <Droplets className="w-5 h-5 text-blue-500 mr-2" />
           {weather.humidity}% Humidity
        </div>
        <div className="flex items-center text-sm font-medium text-gray-700">
           <Wind className="w-5 h-5 text-gray-500 mr-2" />
           {weather.wind_speed} km/h
        </div>
        <div className="flex items-center text-sm font-medium text-gray-700">
           <CloudRain className="w-5 h-5 text-blue-400 mr-2" />
           {weather.rain_probability}% Rain Prob
        </div>
        <div className="flex items-center text-sm font-medium text-gray-700">
           <Cloud className="w-5 h-5 text-gray-400 mr-2" />
           {weather.cloud_coverage}% Clouds
        </div>
      </div>
    </div>
  );
};

export default WeatherCard;

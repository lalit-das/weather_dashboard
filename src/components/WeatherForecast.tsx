import React from 'react';
import { ForecastResponse } from '../types/weather';
import { weatherService } from '../services/weatherService';

interface WeatherForecastProps {
  data: ForecastResponse;
}

export const WeatherForecast: React.FC<WeatherForecastProps> = ({ data }) => {
  // Get one forecast per day (around noon)
  const dailyForecasts = data.list.filter((item, index) => {
    return index % 8 === 0; // Every 8th item (24 hours / 3 hours = 8)
  }).slice(0, 5);

  const formatDate = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-6">
      <h3 className="text-2xl font-bold text-white mb-6">5-Day Forecast</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        {dailyForecasts.map((forecast, index) => (
          <div
            key={forecast.dt}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-4 text-center hover:bg-white/15 transition-all duration-300"
          >
            <div className="text-sm font-medium text-gray-300 mb-2">
              {index === 0 ? 'Today' : formatDate(forecast.dt)}
            </div>
            
            <img
              src={weatherService.getWeatherIconUrl(forecast.weather[0].icon)}
              alt={forecast.weather[0].description}
              className="w-12 h-12 mx-auto mb-2"
            />
            
            <div className="text-lg font-bold text-white mb-1">
              {Math.round(forecast.main.temp)}°C
            </div>
            
            <div className="text-xs text-gray-300 mb-2 capitalize">
              {forecast.weather[0].description}
            </div>
            
            <div className="text-xs text-gray-400">
              {Math.round(forecast.main.temp_min)}° / {Math.round(forecast.main.temp_max)}°
            </div>
            
            {forecast.pop > 0 && (
              <div className="text-xs text-blue-300 mt-1">
                {Math.round(forecast.pop * 100)}% rain
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
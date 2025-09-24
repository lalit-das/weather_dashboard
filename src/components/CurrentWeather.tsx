import React from 'react';
import { 
  Thermometer, 
  Wind, 
  Droplets, 
  Eye, 
  Sunrise, 
  Sunset,
  Gauge
} from 'lucide-react';
import { CurrentWeatherResponse } from '../types/weather';
import { WeatherCard } from './WeatherCard';
import { weatherService } from '../services/weatherService';

interface CurrentWeatherProps {
  data: CurrentWeatherResponse;
}

export const CurrentWeather: React.FC<CurrentWeatherProps> = ({ data }) => {
  const formatTime = (timestamp: number) => {
    return new Date(timestamp * 1000).toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getWindDirection = (degrees: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    const index = Math.round(degrees / 45) % 8;
    return directions[index];
  };

  return (
    <div className="mb-8">
      {/* Main Weather Display */}
      <div className="bg-gradient-to-br from-blue-600/30 to-purple-600/30 backdrop-blur-md border border-white/20 rounded-2xl p-8 mb-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold text-white mb-2">
            {data.name}, {data.sys.country}
          </h2>
          <div className="flex items-center justify-center mb-4">
            <img
              src={weatherService.getWeatherIconUrl(data.weather[0].icon)}
              alt={data.weather[0].description}
              className="w-20 h-20"
            />
            <div className="ml-4">
              <div className="text-6xl font-bold text-white">
                {Math.round(data.main.temp)}°C
              </div>
              <div className="text-xl text-gray-300 capitalize">
                {data.weather[0].description}
              </div>
            </div>
          </div>
          <div className="text-gray-300">
            Feels like {Math.round(data.main.feels_like)}°C
          </div>
        </div>
      </div>

      {/* Weather Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        <WeatherCard
          title="Min/Max"
          value={`${Math.round(data.main.temp_min)}° / ${Math.round(data.main.temp_max)}°`}
          icon={<Thermometer className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Wind Speed"
          value={Math.round(data.wind.speed * 3.6)}
          unit="km/h"
          icon={<Wind className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Wind Direction"
          value={getWindDirection(data.wind.deg)}
          unit={`${data.wind.deg}°`}
          icon={<Wind className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Humidity"
          value={data.main.humidity}
          unit="%"
          icon={<Droplets className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Pressure"
          value={data.main.pressure}
          unit="hPa"
          icon={<Gauge className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Visibility"
          value={Math.round(data.visibility / 1000)}
          unit="km"
          icon={<Eye className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Sunrise"
          value={formatTime(data.sys.sunrise)}
          icon={<Sunrise className="w-5 h-5" />}
        />
        
        <WeatherCard
          title="Sunset"
          value={formatTime(data.sys.sunset)}
          icon={<Sunset className="w-5 h-5" />}
        />
      </div>
    </div>
  );
};
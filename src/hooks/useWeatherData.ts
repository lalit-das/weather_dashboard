import { useState, useEffect, useCallback } from 'react';
import { CurrentWeatherResponse, ForecastResponse } from '../types/weather';
import { weatherService } from '../services/weatherService';

interface WeatherState {
  currentWeather: CurrentWeatherResponse | null;
  forecast: ForecastResponse | null;
  loading: boolean;
  error: string | null;
}

export const useWeatherData = (initialCity: string = 'New York') => {
  const [state, setState] = useState<WeatherState>({
    currentWeather: null,
    forecast: null,
    loading: true,
    error: null,
  });

  const fetchWeatherData = useCallback(async (city: string) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const [currentWeather, forecast] = await Promise.all([
        weatherService.getCurrentWeather(city),
        weatherService.getForecast(city)
      ]);
      
      setState({
        currentWeather,
        forecast,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch weather data',
      }));
    }
  }, []);

  const fetchWeatherByCoords = useCallback(async (lat: number, lon: number) => {
    setState(prev => ({ ...prev, loading: true, error: null }));
    
    try {
      const [currentWeather, forecast] = await Promise.all([
        weatherService.getCurrentWeatherByCoords(lat, lon),
        weatherService.getForecastByCoords(lat, lon)
      ]);
      
      setState({
        currentWeather,
        forecast,
        loading: false,
        error: null,
      });
    } catch (error) {
      setState(prev => ({
        ...prev,
        loading: false,
        error: error instanceof Error ? error.message : 'Failed to fetch weather data',
      }));
    }
  }, []);

  const requestLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setState(prev => ({
        ...prev,
        error: 'Geolocation is not supported by this browser',
      }));
      return;
    }

    setState(prev => ({ ...prev, loading: true, error: null }));

    navigator.geolocation.getCurrentPosition(
      (position) => {
        fetchWeatherByCoords(
          position.coords.latitude,
          position.coords.longitude
        );
      },
      (error) => {
        setState(prev => ({
          ...prev,
          loading: false,
          error: 'Failed to get your location. Please search for a city instead.',
        }));
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 300000, // 5 minutes
      }
    );
  }, [fetchWeatherByCoords]);

  // Initial data fetch
  useEffect(() => {
    fetchWeatherData(initialCity);
  }, [fetchWeatherData, initialCity]);

  // Auto-refresh every 10 minutes
  useEffect(() => {
    const interval = setInterval(() => {
      if (state.currentWeather) {
        const city = state.currentWeather.name;
        fetchWeatherData(city);
      }
    }, 10 * 60 * 1000); // 10 minutes

    return () => clearInterval(interval);
  }, [state.currentWeather, fetchWeatherData]);

  return {
    ...state,
    fetchWeatherData,
    requestLocation,
    refetch: () => {
      if (state.currentWeather) {
        fetchWeatherData(state.currentWeather.name);
      }
    },
  };
};
import { Cloud, RefreshCw } from 'lucide-react';
import { SearchInput } from './components/SearchInput';
import { CurrentWeather } from './components/CurrentWeather';
import { WeatherForecast } from './components/WeatherForecast';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorMessage } from './components/ErrorMessage';
import { useWeatherData } from './hooks/useWeatherData';

function App() {
  const { 
    currentWeather, 
    forecast, 
    loading, 
    error, 
    fetchWeatherData, 
    requestLocation,
    refetch 
  } = useWeatherData();

  const handleSearch = (city: string) => {
    fetchWeatherData(city);
  };

  const handleLocationRequest = () => {
    requestLocation();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <Cloud className="w-12 h-12 text-white mr-3" />
            <h1 className="text-4xl font-bold text-white">Weather Dashboard</h1>
          </div>
          <p className="text-gray-300 text-lg">Real-time weather data and forecasts</p>
        </header>

        {/* Search Input */}
        <SearchInput
          onSearch={handleSearch}
          onLocationRequest={handleLocationRequest}
          loading={loading}
        />

        {/* Quick Location Access */}
        {!currentWeather && !loading && !error && (
          <div className="text-center mb-8">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 max-w-md mx-auto">
              <h3 className="text-lg font-semibold text-white mb-2">Get Started</h3>
              <p className="text-gray-300 mb-4">Search for a city or use your current location to see the weather</p>
              <button
                onClick={handleLocationRequest}
                className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 rounded-lg text-white font-medium transition-all duration-300 transform hover:scale-105"
              >
                <Cloud className="w-5 h-5 mr-2" />
                Get Weather for My Location
              </button>
            </div>
          </div>
        )}

        {/* Refresh Button */}
        {currentWeather && !loading && (
          <div className="text-center mb-8">
            <button
              onClick={refetch}
              className="inline-flex items-center px-4 py-2 bg-white/10 hover:bg-white/20 border border-white/30 rounded-lg text-white font-medium transition-all duration-300"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Refresh Data
            </button>
          </div>
        )}

        {/* Content */}
        <main>
          {loading && <LoadingSpinner />}
          
          {error && (
            <ErrorMessage 
              message={error} 
              onRetry={() => fetchWeatherData('New York')} 
            />
          )}
          
          {currentWeather && !loading && !error && (
            <>
              <CurrentWeather data={currentWeather} />
              {forecast && <WeatherForecast data={forecast} />}
            </>
          )}
        </main>

        {/* Footer */}
        <footer className="text-center mt-12 pt-8 border-t border-white/20">
          <p className="text-gray-400">
            Weather data provided by{' '}
            <a 
              href="https://openweathermap.org" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-400 hover:text-blue-300 transition-colors duration-200"
            >
              OpenWeatherMap
            </a>
          </p>
          <p className="text-gray-500 text-sm mt-2">
            Data updates automatically every 10 minutes
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
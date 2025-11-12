'use client';

import { useEffect, useState } from 'react';

interface WeatherCardProps {
  title: string;
  lat: number;
  lon: number;
  timezone: string;
  units: 'metric' | 'imperial';
  onTheme?: (theme: {background: string; text: 'light' | 'dark'}) => void;
}

interface WeatherData {
  currentTemp: number;
  conditions: string;
  maxTemp: number;
  minTemp: number;
  precipChance: number;
  isDay: boolean; // Add is_day information
}

export default function WeatherCard({ title, lat, lon, timezone, units, onTheme }: WeatherCardProps) {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/weather?lat=${lat}&lon=${lon}&tz=${encodeURIComponent(timezone)}`
        );

        if (!response.ok) {
          throw new Error('Failed to fetch weather data');
        }

        const data = await response.json();

        // Extract weather data
        const currentTemp = data.current_weather?.temperature ?? null;
        const weatherCode = data.current_weather?.weathercode ?? 0;
        const maxTemp = data.daily?.temperature_2m_max?.[0] ?? null;
        const minTemp = data.daily?.temperature_2m_min?.[0] ?? null;
        const precipChance = data.daily?.precipitation_probability_max?.[0] ?? 0;
        const isDay = data.current_weather?.is_day === 1;

        const weatherData = {
          currentTemp,
          conditions: getWeatherDescription(weatherCode),
          maxTemp,
          minTemp,
          precipChance,
          isDay,
        };

        setWeather(weatherData);

        // Update theme based on weather
        if (onTheme) {
          const theme = getWeatherTheme(weatherCode, isDay);
          onTheme(theme);
        }
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [lat, lon, timezone, onTheme]);

  // Map WMO weather codes to descriptions with adaptive icons
  const getWeatherDescription = (code: number): string => {
    if (code === 0) return '☀️ Clear';
    if (code === 1) return '🌤️ Mostly Clear';
    if (code === 2) return '⛅ Partly Cloudy';
    if (code === 3) return '☁️ Cloudy';
    if (code <= 48) return '🌫️ Foggy';
    if (code <= 57) return '🌧️ Drizzle';
    if (code <= 67) return '🌧️ Rain';
    if (code <= 77) return '❄️ Snow';
    if (code <= 82) return '🌧️ Showers';
    if (code <= 86) return '❄️ Snow Showers';
    if (code <= 99) return '⛈️ Thunderstorm';
    return '🌤️ Unknown';
  };

  // Get weather theme based on conditions
  const getWeatherTheme = (code: number, isDay: boolean): {background: string; text: 'light' | 'dark'} => {
    // Clear or mostly clear
    if (code <= 1) {
      if (isDay) {
        return { background: 'linear-gradient(180deg, #49B3FF, #9BE0FF)', text: 'dark' };
      } else {
        return { background: 'linear-gradient(180deg, #1a1a2e, #16213e)', text: 'light' };
      }
    }
    // Partly cloudy
    if (code === 2) {
      if (isDay) {
        return { background: 'linear-gradient(180deg, #6B9BD1, #A8C5E0)', text: 'dark' };
      } else {
        return { background: 'linear-gradient(180deg, #2d3561, #1f2937)', text: 'light' };
      }
    }
    // Cloudy
    if (code === 3) {
      return { background: 'linear-gradient(180deg, #9CA3AF, #D1D5DB)', text: 'dark' };
    }
    // Rain, drizzle, showers
    if (code <= 82) {
      return { background: 'linear-gradient(180deg, #4B5563, #6B7280)', text: 'light' };
    }
    // Snow
    if (code <= 86) {
      return { background: 'linear-gradient(180deg, #E5E7EB, #F3F4F6)', text: 'dark' };
    }
    // Thunderstorm
    if (code <= 99) {
      return { background: 'linear-gradient(180deg, #374151, #1F2937)', text: 'light' };
    }
    // Default
    return { background: 'linear-gradient(180deg, #49B3FF, #9BE0FF)', text: 'dark' };
  };

  // Convert Celsius to Fahrenheit
  const celsiusToFahrenheit = (celsius: number): number => {
    return (celsius * 9/5) + 32;
  };

  // Format temperature based on selected unit
  const formatTemp = (celsius: number): string => {
    if (units === 'metric') {
      return `${Math.round(celsius)}°C`;
    } else {
      return `${Math.round(celsiusToFahrenheit(celsius))}°F`;
    }
  };

  if (loading) {
    return (
      <div className="backdrop-blur bg-white/10 border border-white/10 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-2">
          {title}
        </h3>
        <div className="flex items-center justify-center h-24">
          <div className="animate-pulse opacity-70">Loading...</div>
        </div>
      </div>
    );
  }

  const handleRetry = () => {
    setError(null);
    setLoading(true);
    // Re-trigger the effect by forcing a re-render
    window.location.reload();
  };

  if (error) {
    return (
      <div className="backdrop-blur bg-white/10 border border-white/10 rounded-lg shadow-md p-6">
        <h3 className="text-lg font-semibold mb-3">
          {title}
        </h3>
        <div className="space-y-3">
          <div className="flex items-start space-x-2">
            <span className="text-red-400">⚠️</span>
            <p className="text-sm flex-1 opacity-90">{error}</p>
          </div>
          <button
            onClick={handleRetry}
            className="w-full bg-white/20 hover:bg-white/30 font-medium py-2 px-4 rounded-lg transition-colors text-sm"
          >
            🔄 Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="backdrop-blur bg-white/10 border border-white/10 rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-4">
        {title}
      </h3>

      {weather && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="text-4xl font-bold">
              {formatTemp(weather.currentTemp)}
            </div>
            <div className="text-2xl">{weather.conditions}</div>
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2 text-sm">
            <div className="flex justify-between opacity-80">
              <span>High / Low:</span>
              <span className="font-medium">
                {units === 'metric'
                  ? `${Math.round(weather.maxTemp)}° / ${Math.round(weather.minTemp)}°`
                  : `${Math.round(celsiusToFahrenheit(weather.maxTemp))}° / ${Math.round(celsiusToFahrenheit(weather.minTemp))}°`
                }
              </span>
            </div>
            <div className="flex justify-between opacity-80">
              <span>Precip. chance:</span>
              <span className="font-medium">
                {weather.precipChance}%
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


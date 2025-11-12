'use client';

import { useState } from 'react';
import { Location } from '@/utils/defaults';

interface LocationFormProps {
  onSave: (placeA: Location, placeB: Location) => void;
  showHelper?: boolean;
}

export default function LocationForm({ onSave, showHelper = false }: LocationFormProps) {
  const [placeA, setPlaceA] = useState('');
  const [placeB, setPlaceB] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [errorA, setErrorA] = useState<string | null>(null);
  const [errorB, setErrorB] = useState<string | null>(null);
  const [showSavedMessage, setShowSavedMessage] = useState(false);

  const handleSave = async () => {
    if (!placeA.trim() || !placeB.trim()) {
      setError('Please enter both locations');
      return;
    }

    setLoading(true);
    setError(null);
    setErrorA(null);
    setErrorB(null);
    setShowSavedMessage(false);

    try {
      // Fetch geocode data for both places
      const [responseA, responseB] = await Promise.all([
        fetch(`/api/geocode?q=${encodeURIComponent(placeA)}`),
        fetch(`/api/geocode?q=${encodeURIComponent(placeB)}`),
      ]);

      if (!responseA.ok) {
        const errorData = await responseA.json();
        setErrorA(errorData.error || 'Failed to geocode Place A');
        throw new Error('Failed to geocode Place A');
      }

      if (!responseB.ok) {
        const errorData = await responseB.json();
        setErrorB(errorData.error || 'Failed to geocode Place B');
        throw new Error('Failed to geocode Place B');
      }

      const dataA = await responseA.json();
      const dataB = await responseB.json();

      // Validate and ensure valid timezone, default to UTC if missing
      const validateTimezone = (tz: string | undefined | null): string => {
        if (!tz) return 'UTC';
        try {
          Intl.DateTimeFormat(undefined, { timeZone: tz });
          return tz;
        } catch {
          return 'UTC';
        }
      };

      const locationA: Location = {
        name: dataA.name,
        country: dataA.country,
        lat: dataA.latitude,
        lon: dataA.longitude,
        timezone: validateTimezone(dataA.timezone),
      };

      const locationB: Location = {
        name: dataB.name,
        country: dataB.country,
        lat: dataB.latitude,
        lon: dataB.longitude,
        timezone: validateTimezone(dataB.timezone),
      };

      // Show success message
      setShowSavedMessage(true);
      
      // Hide success message after 2 seconds and lift to parent
      setTimeout(() => {
        setShowSavedMessage(false);
        onSave(locationA, locationB);
      }, 2000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !loading) {
      e.preventDefault();
      handleSave();
    }
  };

  return (
    <div className="space-y-4">
      {showHelper && (
        <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <p className="text-sm text-blue-800 dark:text-blue-200">
            👋 Welcome! Try comparing cities like <strong>New York, US</strong> and <strong>Rio de Janeiro, BR</strong>
          </p>
        </div>
      )}
      
      <div>
        <label
          htmlFor="placeA"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          Place A
        </label>
        <input
          id="placeA"
          type="text"
          value={placeA}
          onChange={(e) => {
            setPlaceA(e.target.value);
            setErrorA(null);
          }}
          onKeyDown={handleKeyDown}
          placeholder="e.g., New York, US"
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
            errorA ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'
          }`}
          disabled={loading}
          aria-describedby={errorA ? 'placeA-error' : undefined}
        />
        {errorA && (
          <div id="placeA-error" className="mt-1 text-red-600 dark:text-red-400 text-xs" role="alert">
            {errorA}
          </div>
        )}
      </div>

      <div>
        <label
          htmlFor="placeB"
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          Place B
        </label>
        <input
          id="placeB"
          type="text"
          value={placeB}
          onChange={(e) => {
            setPlaceB(e.target.value);
            setErrorB(null);
          }}
          onKeyDown={handleKeyDown}
          placeholder="e.g., Rio de Janeiro, BR"
          className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white ${
            errorB ? 'border-red-500 dark:border-red-400' : 'border-gray-300 dark:border-gray-600'
          }`}
          disabled={loading}
          aria-describedby={errorB ? 'placeB-error' : undefined}
        />
        {errorB && (
          <div id="placeB-error" className="mt-1 text-red-600 dark:text-red-400 text-xs" role="alert">
            {errorB}
          </div>
        )}
      </div>

      {error && (
        <div className="text-red-600 dark:text-red-400 text-sm" role="alert">{error}</div>
      )}

      {showSavedMessage && (
        <div 
          className="text-green-600 dark:text-green-400 text-sm font-medium flex items-center gap-2 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-3"
          role="status"
          aria-live="polite"
        >
          <span className="text-lg">✓</span>
          <span>Saved successfully!</span>
        </div>
      )}

      <button
        onClick={handleSave}
        disabled={loading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        aria-label="Save locations and view comparison"
      >
        {loading ? 'Saving...' : 'Save'}
      </button>
    </div>
  );
}


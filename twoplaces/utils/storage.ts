import { Location, DEFAULT_A, DEFAULT_B } from './defaults';

export type Units = 'metric' | 'imperial';

/**
 * Get a place from localStorage, or return default if not found
 */
export function getPlace(key: 'placeA' | 'placeB'): Location {
  const defaultPlace = key === 'placeA' ? DEFAULT_A : DEFAULT_B;
  
  try {
    const stored = localStorage.getItem(key);
    if (!stored) {
      return defaultPlace;
    }
    return JSON.parse(stored) as Location;
  } catch (error) {
    console.error(`Error loading ${key}:`, error);
    return defaultPlace;
  }
}

/**
 * Save a place to localStorage
 */
export function setPlace(key: 'placeA' | 'placeB', location: Location): void {
  try {
    localStorage.setItem(key, JSON.stringify(location));
  } catch (error) {
    console.error(`Error saving ${key}:`, error);
  }
}

/**
 * Get units preference from localStorage (default: metric)
 */
export function getUnits(): Units {
  try {
    const stored = localStorage.getItem('units');
    if (stored === 'imperial') {
      return 'imperial';
    }
    return 'metric';
  } catch (error) {
    console.error('Error loading units:', error);
    return 'metric';
  }
}

/**
 * Save units preference to localStorage
 */
export function setUnits(unit: Units): void {
  try {
    localStorage.setItem('units', unit);
  } catch (error) {
    console.error('Error saving units:', error);
  }
}


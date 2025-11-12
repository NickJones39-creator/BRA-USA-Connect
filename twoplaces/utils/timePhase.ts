// utils/timePhase.ts
import { DateTime } from 'luxon';

export type Phase = 'night' | 'dawn' | 'day' | 'dusk';

/**
 * Determines the phase of the day based on current time and sunrise/sunset times.
 * Includes 45-minute transition periods for dawn and dusk.
 * 
 * @param nowISO - Current time in ISO format
 * @param sunriseISO - Sunrise time in ISO format
 * @param sunsetISO - Sunset time in ISO format
 * @param tz - Timezone identifier (e.g., 'America/New_York')
 * @returns The current phase: 'night', 'dawn', 'day', or 'dusk'
 */
export function phaseFromClock(nowISO: string, sunriseISO: string, sunsetISO: string, tz: string): Phase {
  const now = DateTime.fromISO(nowISO, { zone: tz });
  const sunrise = DateTime.fromISO(sunriseISO, { zone: tz });
  const sunset  = DateTime.fromISO(sunsetISO, { zone: tz });

  // 45-minute buffers to create gentle dawn/dusk ramps
  const dawnStart = sunrise.minus({ minutes: 45 });
  const dawnEnd   = sunrise.plus({ minutes: 45 });
  const duskStart = sunset.minus({ minutes: 45 });
  const duskEnd   = sunset.plus({ minutes: 45 });

  if (now < dawnStart || now > duskEnd) return 'night';
  if (now >= dawnStart && now <= dawnEnd) return 'dawn';
  if (now >= duskStart && now <= duskEnd) return 'dusk';
  return 'day';
}

/**
 * Gets an emoji icon representing the current phase
 */
export function getPhaseIcon(phase: Phase): string {
  switch (phase) {
    case 'night': return '🌙';
    case 'dawn': return '🌅';
    case 'day': return '☀️';
    case 'dusk': return '🌆';
  }
}

/**
 * Gets a color theme for the phase (useful for styling)
 */
export function getPhaseColor(phase: Phase): string {
  switch (phase) {
    case 'night': return '#1e3a8a'; // dark blue
    case 'dawn': return '#fb923c';  // orange
    case 'day': return '#fbbf24';   // yellow
    case 'dusk': return '#f97316';  // deep orange
  }
}


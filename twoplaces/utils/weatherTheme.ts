// utils/weatherTheme.ts

import { Phase } from './timePhase';

export type WeatherCategory = 'clear' | 'partly' | 'cloudy' | 'rain' | 'thunder' | 'snow' | 'fog';

export function categoryFromCode(code: number): WeatherCategory {
  if ([0].includes(code)) return 'clear';                   // clear
  if ([1,2].includes(code)) return 'partly';                // mainly/partly cloudy
  if ([3].includes(code)) return 'cloudy';                  // overcast
  if ([45,48].includes(code)) return 'fog';                 // fog/mist
  if ([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code)) return 'rain'; // drizzle/rain
  if ([71,73,75,77,85,86].includes(code)) return 'snow';    // snow
  if ([95,96,99].includes(code)) return 'thunder';          // thunderstorms
  return 'cloudy';
}

type Gradient = { background: string; text: 'dark' | 'light' };

function grad(from: string, to: string): string {
  return `linear-gradient(180deg, ${from} 0%, ${to} 100%)`;
}

export function gradientFor(category: WeatherCategory, phase: Phase): Gradient {
  // Clear sky shifts with time
  if (category === 'clear') {
    if (phase === 'dawn')  return { background: grad('#FFB35C', '#FFD9A1'), text: 'dark' };   // warm orange → peach
    if (phase === 'day')   return { background: grad('#49B3FF', '#9BE0FF'), text: 'dark' };   // sky blues
    if (phase === 'dusk')  return { background: grad('#FF8A5B', '#4C5BD4'), text: 'light' };  // orange → indigo
    return { background: grad('#0B1536', '#1F2B5C'), text: 'light' };                         // deep night
  }

  // Partly cloudy: soften saturation
  if (category === 'partly') {
    if (phase === 'day')   return { background: grad('#7FC0E6', '#CFE9F8'), text: 'dark' };
    if (phase === 'dawn')  return { background: grad('#E6B28F', '#F6D7C0'), text: 'dark' };
    if (phase === 'dusk')  return { background: grad('#B08BD9', '#2A3B8F'), text: 'light' };
    return { background: grad('#101829', '#2A354F'), text: 'light' };
  }

  // Overcast/cloudy
  if (category === 'cloudy') return { background: grad('#7A8799', '#C0C8D3'), text: 'dark' };

  // Rain
  if (category === 'rain')   return { background: grad('#485A7E', '#9CB3D1'), text: 'light' };

  // Thunder
  if (category === 'thunder') return { background: grad('#2D2F43', '#6A6D8F'), text: 'light' };

  // Snow
  if (category === 'snow')   return { background: grad('#9FC9E6', '#E8F4FF'), text: 'dark' };

  // Fog
  if (category === 'fog')    return { background: grad('#B7BDC6', '#E2E6EB'), text: 'dark' };

  return { background: grad('#7A8799', '#C0C8D3'), text: 'dark' };
}

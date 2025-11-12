import { NextRequest, NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const lat = req.nextUrl.searchParams.get('lat');
  const lon = req.nextUrl.searchParams.get('lon');
  const tz  = req.nextUrl.searchParams.get('tz') || 'UTC';
  const units = req.nextUrl.searchParams.get('units') === 'imperial' ? 'fahrenheit' : 'celsius';

  if (!lat || !lon) return NextResponse.json({ error: 'missing coords' }, { status: 400 });

  const url = new URL('https://api.open-meteo.com/v1/forecast');
  url.search = new URLSearchParams({
    latitude: lat, longitude: lon,
    current_weather: 'true',
    daily: 'temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset',
    timezone: tz,
    temperature_unit: units === 'fahrenheit' ? 'fahrenheit' : 'celsius',
  }).toString();

  const r = await fetch(url, { cache: 'no-store' });
  const data = await r.json();
  return NextResponse.json(data);
}

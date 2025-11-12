import { NextRequest, NextResponse } from 'next/server';

// Helper function to validate IANA timezone string
function isValidTimezone(timezone: string | undefined | null): boolean {
  if (!timezone) return false;
  try {
    // Try to create a date with the timezone - if it fails, it's not valid
    Intl.DateTimeFormat(undefined, { timeZone: timezone });
    return true;
  } catch {
    return false;
  }
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const city = searchParams.get('q');

    if (!city) {
      return NextResponse.json(
        { error: 'City query parameter "q" is required' },
        { status: 400 }
      );
    }

    const encodedCity = encodeURIComponent(city);
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodedCity}&count=1&language=en&format=json`;

    const response = await fetch(url, {
      cache: 'no-store',
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: 'Failed to fetch geocoding data' },
        { status: response.status }
      );
    }

    const data = await response.json();

    if (!data.results || data.results.length === 0) {
      return NextResponse.json(
        { error: 'City not found' },
        { status: 404 }
      );
    }

    const result = data.results[0];

    // Validate timezone and default to UTC if missing or invalid
    let timezone = result.timezone;
    if (!isValidTimezone(timezone)) {
      console.warn(`Invalid timezone "${timezone}" for ${result.name}, defaulting to UTC`);
      timezone = 'UTC';
    }

    return NextResponse.json({
      name: result.name,
      country: result.country,
      latitude: result.latitude,
      longitude: result.longitude,
      timezone: timezone,
    });
  } catch (error) {
    console.error('Geocoding error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}


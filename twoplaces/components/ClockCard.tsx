'use client';

import { useEffect, useState } from 'react';
import { DateTime } from 'luxon';

interface ClockCardProps {
  title: string;
  timezone: string;
  isDay?: boolean; // Optional: from weather API
}

export default function ClockCard({ title, timezone, isDay }: ClockCardProps) {
  const [currentTime, setCurrentTime] = useState<string>('');
  const [currentDate, setCurrentDate] = useState<string>('');
  const [dayNightIndicator, setDayNightIndicator] = useState<string>('');

  useEffect(() => {
    const updateTime = () => {
      try {
        const time = DateTime.now().setZone(timezone);
        // Format: "Wed 14:23"
        setCurrentTime(time.toFormat('ccc HH:mm'));
        // Format: Full date like "Wednesday, January 15, 2025"
        setCurrentDate(time.toFormat('DDDD'));

        // Determine day/night indicator
        let isDayTime: boolean;
        if (isDay !== undefined) {
          // Use weather API data if available
          isDayTime = isDay;
        } else {
          // Compute by hour: 6-18 = day
          const hour = time.hour;
          isDayTime = hour >= 6 && hour < 18;
        }
        
        setDayNightIndicator(isDayTime ? '☀️' : '🌙');
      } catch (error) {
        console.error('Error formatting time:', error);
        setCurrentTime('Invalid timezone');
        setCurrentDate('');
        setDayNightIndicator('');
      }
    };

    // Update immediately
    updateTime();

    // Update every second
    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, [timezone, isDay]);

  return (
    <div className="backdrop-blur bg-white/10 border border-white/10 rounded-lg shadow-md p-6">
      <h3 className="text-lg font-semibold mb-2">
        {title}
      </h3>
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="text-3xl font-bold">
            {currentTime || '—'}
          </div>
          {dayNightIndicator && (
            <span className="text-2xl" title={isDay !== undefined ? 'Based on weather data' : 'Based on local hour'}>
              {dayNightIndicator}
            </span>
          )}
        </div>
        {currentDate && (
          <div className="text-sm opacity-80">
            {currentDate}
          </div>
        )}
      </div>
    </div>
  );
}


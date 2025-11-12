'use client';

import { useEffect, useState } from 'react';
import ClockCard from '@/components/ClockCard';
import WeatherCard from '@/components/WeatherCard';
import NotesCard from '@/components/NotesCard';
import { DEFAULT_A, DEFAULT_B } from '@/utils/defaults';
import { getPlace, setPlace, getUnits, setUnits } from '@/utils/storage';

export default function Home() {
  const [placeA, setA] = useState(getPlace('placeA') || DEFAULT_A);
  const [placeB, setB] = useState(getPlace('placeB') || DEFAULT_B);
  const [units, setU] = useState(getUnits());
  const [themeA, setThemeA] = useState<{background:string; text:'light'|'dark'}|null>(null);
  const [themeB, setThemeB] = useState<{background:string; text:'light'|'dark'}|null>(null);

  useEffect(() => { setPlace('placeA', placeA); setPlace('placeB', placeB); }, []);

  const sideBase = 'rounded-3xl p-4 md:p-6 min-h-[50vh] transition-all duration-700 shadow-lg';
  const textClassA = themeA?.text === 'light' ? 'text-white' : 'text-gray-900';
  const textClassB = themeB?.text === 'light' ? 'text-white' : 'text-gray-900';

  return (
    <main className="mx-auto max-w-5xl p-4 space-y-4">
      <header className="flex flex-col items-center space-y-2">
        <h1 className="text-5xl font-bold text-center">
          <span style={{ 
            background: 'linear-gradient(to bottom, #B22234 0%, #B22234 33%, #FFFFFF 33%, #FFFFFF 66%, #3C3B6E 66%, #3C3B6E 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>USA</span>
          <span className="text-gray-700">-</span>
          <span style={{ 
            background: 'linear-gradient(to bottom, #009B3A 0%, #009B3A 40%, #FEDF00 40%, #FEDF00 60%, #002776 60%, #002776 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}>BRAZIL</span>
          <span className="text-gray-700"> Connection</span>
        </h1>
        <button
          className="text-sm border rounded px-2 py-1"
          onClick={() => { const next = units === 'metric' ? 'imperial' : 'metric'; setU(next); setUnits(next); }}
        >
          Units: {units === 'metric' ? '°C' : '°F'}
        </button>
      </header>

      <div className="grid md:grid-cols-2 gap-4">
        {/* Curitiba */}
        <section
          className={`${sideBase} ${textClassA}`}
          style={{ background: themeA?.background || 'linear-gradient(180deg,#49B3FF,#9BE0FF)' }}
          aria-label="Curitiba panel"
        >
          <h2 className="text-lg font-medium mb-2">
            Curitiba 🇧🇷
            <span className="block text-xs opacity-80">{placeA.timezone}</span>
          </h2>
          <div className="space-y-3">
            <ClockCard title="Local Time" timezone={placeA.timezone} />
            <WeatherCard
              title="Weather"
              lat={placeA.lat}
              lon={placeA.lon}
              timezone={placeA.timezone}
              units={units}
              onTheme={setThemeA}
            />
            <NotesCard title="Notes" storageKey="notesA" />
          </div>
        </section>

        {/* NYC */}
        <section
          className={`${sideBase} ${textClassB}`}
          style={{ background: themeB?.background || 'linear-gradient(180deg,#49B3FF,#9BE0FF)' }}
          aria-label="New York City panel"
        >
          <h2 className="text-lg font-medium mb-2">
            New York City 🇺🇸
            <span className="block text-xs opacity-80">{placeB.timezone}</span>
          </h2>
          <div className="space-y-3">
            <ClockCard title="Local Time" timezone={placeB.timezone} />
            <WeatherCard
              title="Weather"
              lat={placeB.lat}
              lon={placeB.lon}
              timezone={placeB.timezone}
              units={units}
              onTheme={setThemeB}
            />
            <NotesCard title="Notes" storageKey="notesB" />
          </div>
        </section>
      </div>
    </main>
  );
}

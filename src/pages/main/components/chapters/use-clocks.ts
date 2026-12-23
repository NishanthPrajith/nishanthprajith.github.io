import { useEffect, useState } from 'react';

// Where I'm from, where I lived, where I am.
const PLACES = [
  { name: 'India', timeZone: 'Asia/Kolkata' },
  { name: 'New York', timeZone: 'America/New_York' },
  { name: 'London', timeZone: 'Europe/London' },
];
const HOME = PLACES[PLACES.length - 1];

export function useClocks() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(t);
  }, []);
  const fmt = (timeZone: string, o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-US', { timeZone, ...o }).format(now);
  const hour = Number(fmt(HOME.timeZone, { hour: '2-digit', hour12: false }));
  return {
    greeting:
      hour < 12 ? 'Good Morning!' : hour < 18 ? 'Good Afternoon!' : 'Good Evening!',
    clocks: PLACES.map(
      ({ name, timeZone }) =>
        [name, fmt(timeZone, { hour: 'numeric', minute: '2-digit', hour12: true })] as const
    ),
  };
}

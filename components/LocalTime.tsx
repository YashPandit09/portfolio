'use client';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { useEasterEggs } from './EasterEggs';

// Live India time for the contact section. The server renders just "IST";
// the clock fills in after hydration and ticks every 15 seconds.
const format = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
});

const hourFormat = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
});

function statusForHour(hour: number): string {
  if (hour < 6) return 'Probably asleep';
  if (hour < 10) return 'Starting the day';
  if (hour < 18) return 'Building or in class';
  if (hour < 22) return 'Shipping side projects';
  return 'Late-night debugging';
}

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};

export default function LocalTime() {
  const { unlock } = useEasterEggs();
  const time = useSyncExternalStore(subscribe, () => format.format(Date.now()), () => null);
  const [peek, setPeek] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleClick = () => {
    const hour = Number(hourFormat.format(Date.now()));
    setPeek(statusForHour(Number.isFinite(hour) ? hour : 12));
    unlock('time-check');
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPeek(null), 3500);
  };

  return (
    <button
      type="button"
      className="time-btn"
      onClick={handleClick}
      aria-label="Check local time in Thane"
    >
      {peek ?? (time ? `Local time ${time} IST` : 'Local time IST')}
    </button>
  );
}

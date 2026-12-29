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
  if (hour < 5) return 'Recharging for morning gym';
  if (hour < 9) return 'Probably at the gym';
  if (hour < 18) return 'Building or in class';
  if (hour < 21) return 'Stocks, gaming, or riding';
  return 'Night walk + KR$NA';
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
    timer.current = setTimeout(() => setPeek(null), 4000);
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

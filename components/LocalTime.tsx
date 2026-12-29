'use client';
import { useSyncExternalStore } from 'react';

// Live India time for the contact section. The server renders just "IST";
// the clock fills in after hydration and ticks every 15 seconds.
const format = new Intl.DateTimeFormat('en-GB', {
  hour: '2-digit',
  minute: '2-digit',
  hour12: false,
  timeZone: 'Asia/Kolkata',
});

const subscribe = (onChange: () => void) => {
  const id = setInterval(onChange, 15_000);
  return () => clearInterval(id);
};

export default function LocalTime() {
  const time = useSyncExternalStore(subscribe, () => format.format(Date.now()), () => null);
  return <>{time ? `Local time ${time} IST` : 'Local time IST'}</>;
}

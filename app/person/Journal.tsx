'use client';

import { useEffect, useRef, useState } from 'react';
import { Snapshot, type PhotoId } from './Album';
import c from './objects.module.css';

const entries: { title: string; note: string; photo?: PhotoId }[] = [
  {
    title: '2016',
    note: 'Mumbiker Nikhil and GTA 5 videos. I didn’t have a road trip of my own yet, but I knew I wanted one.',
  },
  {
    title: 'School days',
    note: 'House Captain and Scholastic Head. Two reasons to get people together, run events and help younger students out.',
    photo: 'jacket',
  },
  {
    title: 'My first ride',
    note: 'A black Suzuki Access 125, a road to Tansa Lake and my first two-wheeler trip.',
    photo: 'tansa',
  },
  {
    title: 'On foot',
    note: 'Garbett Plateau, Bhivpuri. For this one I left the wheels out of it.',
    photo: 'garbett',
  },
  {
    title: 'The people',
    note: 'Taking the lead is fun. Making friends along the way is my favourite part.',
    photo: 'friends',
  },
  {
    title: 'Still building',
    note: 'I wanted one place to track opportunities. Now I’m making that place with Mauka Scout.',
    photo: 'library',
  },
];

export function Notebook() {
  const [page, setPage] = useState(0);
  const entry = entries[page];
  const start = useRef(0);
  const next = (step: number) => setPage((i) => Math.min(entries.length - 1, Math.max(0, i + step)));
  return (
    <div
      className={c.book}
      role="group"
      aria-label="Personal notebook"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next(1);
        if (e.key === 'ArrowLeft') next(-1);
      }}
    >
      <div
        className={c.leaf}
        key={page}
        onTouchStart={(e) => (start.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const dx = e.changedTouches[0].clientX - start.current;
          if (Math.abs(dx) > 55) next(dx < 0 ? 1 : -1);
        }}
      >
        <div aria-live="polite" aria-atomic="true">
          <b>{entry.title}</b>
          <p>{entry.note}</p>
        </div>
        {entry.photo ? <Snapshot id={entry.photo} /> : <div className={c.sketch} aria-hidden="true" />}
      </div>
      <div className={c.pages}>
        <button aria-label="Previous notebook page" disabled={!page} onClick={() => next(-1)}>
          ←
        </button>
        <span>
          Page {page + 1} / {entries.length}
        </span>
        <button aria-label="Next notebook page" disabled={page === entries.length - 1} onClick={() => next(1)}>
          →
        </button>
      </div>
    </div>
  );
}

const stamps = [
  ['camp', 'Base camp', 'M3 19 12 4l9 15ZM9 19l3-6 3 6M6 4h1'],
  ['day', 'A day with Yash', 'M3 8v8m3-11v14M18 5v14m3-11v8M6 12h12'],
  ['workshop', 'Workshop', 'M12 4a8 8 0 1 0 8 8m-8-4a4 4 0 1 0 4 4m-4 0 8-8'],
  ['trails', 'Tansa Lake', 'M3 8h18M3 13q3-3 6 0t6 0 6 0M3 18q3-3 6 0t6 0 6 0'],
  ['garbett', 'Garbett Plateau', 'M1 20 10 4l9 16ZM6 11l3 2 2-3 4 4M14 10l3-3 6 13h-4'],
  ['fuel', 'Fuel stop', 'M4 10h16c-1 12-15 12-16 0Zm4-7v3m4-3v3m4-3v3'],
  ['changelog', 'Changelog', 'M3 4h7l2 2 2-2h7v15h-7l-2 2-2-2H3Zm9 2v14'],
  ['currently', 'Currently', 'M5 14V9a7 7 0 1 1 14 0v5M5 11h4v8H5Zm14 0h-4v8h4Z'],
  ['summit', 'Summit', 'M6 21V3l13 5-13 5M2 21h9'],
];
export function Stamps({ close }: { close: () => void }) {
  const [visited, setVisited] = useState<string[]>([]);
  useEffect(() => {
    const key = 'yash-trail-stamps';
    let stored: string[] = [];
    try {
      stored = (localStorage.getItem(key) || '').split(',').filter(Boolean);
    } catch {}
    const seen = new Set(stored);
    // Wait until the road reaches the stop, including on a deep link.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries)
          if (e.isIntersecting) {
            seen.add(e.target.id);
            io.unobserve(e.target);
          }
        setVisited([...seen]);
        try {
          localStorage.setItem(key, [...seen].join(','));
        } catch {}
      },
      { rootMargin: '-8% 0px -12%' }
    );
    for (const [id] of stamps) {
      const stop = document.getElementById(id);
      if (stop) io.observe(stop);
    }
    return () => io.disconnect();
  }, []);
  return (
    <div className={c.stamps}>
      <strong>Travel journal</strong>
      <span>Each stop leaves a stamp.</span>
      <div>
        {stamps.map(([id, name, d]) => (
          <a key={id} href={'#' + id} data-visited={visited.includes(id)} onClick={close}>
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d={d} />
            </svg>
            {name}
            <span className="sr-only">{visited.includes(id) ? ' (visited)' : ''}</span>
          </a>
        ))}
      </div>
    </div>
  );
}

export function Waypoint({ href, name }: { href: string; name: string }) {
  return (
    <a href={'#' + href} className={c.sign}>
      {name} <span aria-hidden="true">↓</span>
    </a>
  );
}

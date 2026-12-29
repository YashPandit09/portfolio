'use client';

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import SideSwitch from '@/components/SideSwitch';
import s from './night.module.css';

import { Album } from './Album';
import { Stamps } from './Journal';

const hidingPlaces = ['camp', 'library', 'walk', 'trails', 'fuel'] as const;
type Place = (typeof hidingPlaces)[number];
const Hunt = createContext<{ found: Place[]; catchOne: (id: Place) => void } | null>(null);
const key = 'yash-fireflies-v1';

export function Firefly({ place }: { place: Place }) {
  const hunt = useContext(Hunt)!;
  const caught = hunt.found.includes(place);
  return (
    <button
      className={s.firefly}
      data-place={place}
      aria-label={caught ? 'Firefly collected' : 'Catch a firefly'}
      aria-pressed={caught}
      onClick={() => hunt.catchOne(place)}
    >
      <span aria-hidden="true" />
    </button>
  );
}

function Mountains() {
  return (
    <svg
      width="42"
      height="32"
      viewBox="0 0 48 34"
      aria-hidden="true"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.8"
      fill="none"
    >
      <path d="M1 29 18 4l16 25H1ZM12 14l5 2 2-4 6 3M26 16l6-7 15 20H34" />
      <circle cx="34" cy="4" r="2.5" fill="currentColor" stroke="none" />
      <path d="M6 33h34" strokeLinecap="round" />
    </svg>
  );
}

function Navigation({ count, open }: { count: number; open: () => void }) {
  const map = useRef<HTMLDetailsElement>(null);
  const bar = useRef<HTMLElement>(null);
  useEffect(() => {
    const update = () => bar.current?.toggleAttribute('data-scrolled', scrollY > 24);
    update();
    const dismiss = (e: Event) => {
      if (map.current && !map.current.contains(e.target as Node)) map.current.open = false;
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && map.current?.open) {
        map.current.open = false;
        map.current.querySelector('summary')?.focus();
      }
    };
    window.addEventListener('scroll', update, { passive: true });
    document.addEventListener('pointerdown', dismiss);
    document.addEventListener('focusin', dismiss);
    document.addEventListener('keydown', escape);
    return () => {
      window.removeEventListener('scroll', update);
      document.removeEventListener('pointerdown', dismiss);
      document.removeEventListener('focusin', dismiss);
      document.removeEventListener('keydown', escape);
    };
  }, []);

  return (
    <header ref={bar} className={s.bar}>
      <div className={s.nav}>
        <a href="#camp" className={s.brand} aria-label="Back to base camp">
          <Mountains />
          <span>Yash Pandit</span>
        </a>
        <div className={s.found} role="status">
          {count === 5 ? (
            <button onClick={open}>✦ 5/5 · Postcard</button>
          ) : (
            count > 0 && <span aria-label={count + ' of 5 fireflies'}>✦ {count}/5</span>
          )}
        </div>
        <details ref={map} className={s.map}>
          <summary aria-label="Travel journal and trail map">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              aria-hidden="true"
              stroke="currentColor"
              fill="none"
              strokeWidth="1.65"
              strokeLinejoin="round"
            >
              <path d="m2 5 7-3 6 3 7-3v17l-7 3-6-3-7 3ZM9 2v17m6-14v17" />
            </svg>
            <span>Travel journal</span>
          </summary>
          <nav aria-label="Trail map">
            <Stamps
              close={() => {
                if (map.current) map.current.open = false;
              }}
            />
            <SideSwitch back />
          </nav>
        </details>
        <div className={s.homeLink}>
          <SideSwitch back />
        </div>
      </div>
    </header>
  );
}

export function Trail({ children }: { children: ReactNode }) {
  const [found, setFound] = useState<Place[]>([]);
  const card = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(key) || '[]');
      if (Array.isArray(stored)) queueMicrotask(() => setFound(hidingPlaces.filter((p) => stored.includes(p))));
    } catch {
      /* Private browsing may disable storage. */
    }
  }, []);
  useEffect(() => {
    const camp = document.getElementById('camp');
    if (!camp) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || reduce.matches) return;
      camp.style.setProperty('--x', (event.clientX / innerWidth - 0.5) * 34 + 'px');
      camp.style.setProperty('--y', (event.clientY / innerHeight - 0.5) * 24 + 'px');
    };
    camp.addEventListener('pointermove', move);
    return () => camp.removeEventListener('pointermove', move);
  }, []);
  function catchOne(id: Place) {
    if (found.includes(id)) return;
    const next = [...found, id];
    setFound(next);
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* Keep this visit playable. */
    }
    if (next.length === hidingPlaces.length) card.current?.showModal();
  }
  return (
    <Hunt.Provider value={{ found, catchOne }}>
      <div className={s.night}>
        <Navigation count={found.length} open={() => card.current?.showModal()} />
        <Album>
          <main id="main">{children}</main>
        </Album>
        <dialog ref={card} className={s.postcard} aria-labelledby="postcard-title">
          <div className={s.cardArt} />
          <h2 id="postcard-title">A little night sky, for you.</h2>
          <p>You found all five fireflies. Thanks for walking the whole road with me.</p>
          <em>Yash</em>
          <form method="dialog">
            <button>Back to the trail</button>
          </form>
        </dialog>
      </div>
    </Hunt.Provider>
  );
}

export function DaySky({ children }: { children: ReactNode }) {
  const day = useRef<HTMLElement>(null);
  useEffect(() => {
    const root = day.current!;
    const scenes = Array.from(root.querySelectorAll<HTMLElement>('[data-sky]'));
    let frame = 0;
    function paint() {
      frame = 0;
      const active = scenes.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.58).at(-1);
      root.dataset.light = active?.dataset.sky || 'dawn';
    }
    const update = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  return (
    <section ref={day} className={s.day} aria-label="A day with Yash">
      {children}
    </section>
  );
}

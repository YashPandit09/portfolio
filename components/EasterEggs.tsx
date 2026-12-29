'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { CheckIcon, CloseIcon } from './Icons';

export type EggId =
  | 'portrait-flip'
  | 'name-vibe'
  | 'city-of-lakes'
  | 'gym-pr'
  | 'the-garage'
  | 'time-check';

export interface EggDef {
  id: EggId;
  title: string;
  clue: string;
  note: string;
}

export const EASTER_EGGS: EggDef[] = [
  {
    id: 'portrait-flip',
    title: 'In person',
    clue: 'Hover on my photo for a second — or give it a tap for the full-body shot.',
    note: 'Full frame, off the desk.',
  },
  {
    id: 'name-vibe',
    title: 'Things I love',
    clue: 'Hover over or click my name at the top.',
    note: 'Bikes, cars, morning gym, road trips, KR$NA, gaming & every Avengers movie.',
  },
  {
    id: 'city-of-lakes',
    title: 'City of Lakes',
    clue: 'Click my city right under the hero buttons.',
    note: 'Thane — the City of Lakes (19.2°N, 72.9°E).',
  },
  {
    id: 'gym-pr',
    title: 'Morning gym',
    clue: 'Spot the little dumbbell beside Skills.',
    note: 'Morning lifter. Flat bench PR: 70 kg (chasing 100 kg) · Lat pulldown / back: 80 kg.',
  },
  {
    id: 'the-garage',
    title: 'The garage',
    clue: 'Spot the little motorcycle beside Achievements.',
    note: 'Childhood dream: auto engineer or journalist. Rides a matte black Suzuki Access 125 (100 km one-way ride!). Dreams of a BMW 1250 GSA & Land Rover Defender 110.',
  },
  {
    id: 'time-check',
    title: 'After hours',
    clue: 'Click the live clock in Get in touch.',
    note: '1–1.5 hr night walk calling friends & family with KR$NA playing · Big on SIPs, stocks & investing · Never misses an Avengers release.',
  },
];

const STORAGE_KEY = 'yp-easter-eggs-v3';

interface EasterEggContextValue {
  found: EggId[];
  total: number;
  isFound: (id: EggId) => boolean;
  unlock: (id: EggId) => void;
  reset: () => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  toast: EggDef | null;
  dismissToast: () => void;
}

const EasterEggContext = createContext<EasterEggContextValue | null>(null);

function readStoredEggs(): EggId[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const valid = new Set(EASTER_EGGS.map((e) => e.id));
    return parsed.filter((id): id is EggId => typeof id === 'string' && valid.has(id as EggId));
  } catch {
    return [];
  }
}

export function useEasterEggs() {
  const ctx = useContext(EasterEggContext);
  if (!ctx) throw new Error('useEasterEggs must be used inside EasterEggProvider');
  return ctx;
}

export function EasterEggProvider({ children }: { children: ReactNode }) {
  const [found, setFound] = useState<EggId[]>([]);
  const [panelOpen, setPanelOpen] = useState(false);
  const [toast, setToast] = useState<EggDef | null>(null);
  const foundRef = useRef<EggId[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const stored = readStoredEggs();
    foundRef.current = stored;
    if (stored.length) {
      queueMicrotask(() => setFound(stored));
    }
    try {
      document.documentElement.removeAttribute('data-blueprint');
      window.localStorage.removeItem('yp-blueprint-mode-v1');
    } catch {}
  }, []);

  const dismissToast = useCallback(() => {
    clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const showEggToast = useCallback((def: EggDef) => {
    clearTimeout(toastTimer.current);
    setToast(def);
    toastTimer.current = setTimeout(() => setToast(null), 5500);
  }, []);

  const unlock = useCallback((id: EggId) => {
    const def = EASTER_EGGS.find((e) => e.id === id);
    if (!def) return;
    if (foundRef.current.includes(id)) {
      if (id === 'gym-pr' || id === 'the-garage') showEggToast(def);
      return;
    }
    const next = [...foundRef.current, id];
    foundRef.current = next;
    setFound(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    showEggToast(def);
  }, [showEggToast]);

  const reset = useCallback(() => {
    foundRef.current = [];
    setFound([]);
    dismissToast();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {}
  }, [dismissToast]);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const isFound = useCallback((id: EggId) => found.includes(id), [found]);

  return (
    <EasterEggContext.Provider
      value={{
        found,
        total: EASTER_EGGS.length,
        isFound,
        unlock,
        reset,
        panelOpen,
        setPanelOpen,
        toast,
        dismissToast,
      }}
    >
      {children}
      <EasterEggTracker />
    </EasterEggContext.Provider>
  );
}

export function GymEggButton() {
  const { unlock, isFound } = useEasterEggs();
  const active = isFound('gym-pr');
  return (
    <button
      type="button"
      className={`egg-icon-btn${active ? ' is-unlocked' : ''}`}
      onClick={() => unlock('gym-pr')}
      aria-label="Gym stats"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11M3 12h3.5M17.5 12H21" />
      </svg>
    </button>
  );
}

export function GarageEggButton() {
  const { unlock, isFound } = useEasterEggs();
  const active = isFound('the-garage');
  return (
    <button
      type="button"
      className={`egg-icon-btn${active ? ' is-unlocked' : ''}`}
      onClick={() => unlock('the-garage')}
      aria-label="The garage"
    >
      <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor"
        strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="5.5" cy="17" r="3" />
        <circle cx="18.5" cy="17" r="3" />
        <path d="M8.5 17H14l2.5-5.5M14 7h2.5l2 10M9 9h4l2 2.5H11l-2.5 5.5M12.5 7L14 9" />
      </svg>
    </button>
  );
}

export function FooterEggButton() {
  const { found, total, panelOpen, setPanelOpen } = useEasterEggs();
  const complete = found.length === total;
  return (
    <button
      type="button"
      className={`text-link egg-footer-btn${complete ? ' is-complete' : ''}`}
      onClick={() => setPanelOpen(!panelOpen)}
      aria-expanded={panelOpen}
      aria-controls="easter-egg-panel"
    >
      <span className="egg-dot" aria-hidden="true" />
      <span>{found.length}/{total} about me</span>
    </button>
  );
}

function EasterEggTracker() {
  const {
    found,
    total,
    panelOpen,
    setPanelOpen,
    reset,
    toast,
    dismissToast,
  } = useEasterEggs();
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPanelOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;
      if (
        panelRef.current?.contains(target) ||
        target.closest('.egg-pill, .egg-footer-btn, .egg-toast, .egg-icon-btn')
      ) {
        return;
      }
      setPanelOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [panelOpen, setPanelOpen]);

  const count = found.length;
  const complete = count === total;
  const pct = Math.round((count / total) * 100);

  return (
    <div className="egg-dock">
      {toast && !panelOpen && (
        <div className="egg-toast" role="status" aria-live="polite">
          <div className="egg-toast-head">
            <span className="egg-toast-kicker">
              <CheckIcon size={13} /> {count}/{total} found
            </span>
            <button type="button" className="egg-close-sm" onClick={dismissToast} aria-label="Dismiss notification">
              <CloseIcon size={14} />
            </button>
          </div>
          <p className="egg-toast-title">{toast.title}</p>
          <p className="egg-toast-note">{toast.note}</p>
          <button
            type="button"
            className="egg-toast-link"
            onClick={() => {
              dismissToast();
              setPanelOpen(true);
            }}
          >
            {complete ? 'View all 6 cards' : 'See remaining clues'}
          </button>
        </div>
      )}

      {panelOpen && (
        <div id="easter-egg-panel" ref={panelRef} className="egg-panel" role="dialog" aria-label="About me secrets">
          <div className="egg-panel-head">
            <div>
              <p className="egg-panel-kicker">Beyond the résumé</p>
              <h2 className="egg-panel-title">
                {complete ? 'You know me now!' : `${count} of ${total} found`}
              </h2>
            </div>
            <button type="button" className="icon-btn egg-panel-close" onClick={() => setPanelOpen(false)} aria-label="Close panel">
              <CloseIcon size={18} />
            </button>
          </div>
          <div className="egg-progress" role="progressbar" aria-valuenow={count} aria-valuemin={0} aria-valuemax={total}>
            <span style={{ width: `${pct}%` }} />
          </div>
          <ul className="egg-list">
            {EASTER_EGGS.map((egg, i) => {
              const unlocked = found.includes(egg.id);
              return (
                <li key={egg.id} className={unlocked ? 'is-unlocked' : undefined}>
                  <span className="egg-badge" aria-hidden="true">
                    {unlocked ? <CheckIcon size={13} /> : String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <p className="egg-item-title">{unlocked ? egg.title : `Secret ${String(i + 1).padStart(2, '0')}`}</p>
                    <p className="egg-item-desc">{unlocked ? egg.note : egg.clue}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="egg-panel-foot">
            <span className="egg-foot-hint">Progress saves in this browser</span>
            {count > 0 && (
              <button type="button" className="egg-reset" onClick={reset}>
                Reset
              </button>
            )}
          </div>
        </div>
      )}

      {count > 0 && (
        <button
          type="button"
          className={`egg-pill${complete ? ' is-complete' : ''}`}
          onClick={() => setPanelOpen(!panelOpen)}
          aria-expanded={panelOpen}
          aria-controls="easter-egg-panel"
        >
          <span className="egg-dot" aria-hidden="true" />
          <span className="egg-pill-count">{count}/{total}</span>
          <span className="egg-pill-label">{complete ? 'All found' : 'about me'}</span>
        </button>
      )}
    </div>
  );
}

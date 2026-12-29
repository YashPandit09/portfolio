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
  | 'diagram-inspector'
  | 'monogram-tap'
  | 'konami-code'
  | 'time-check'
  | 'console-secret';

export interface EggDef {
  id: EggId;
  title: string;
  clue: string;
  note: string;
}

export const EASTER_EGGS: EggDef[] = [
  {
    id: 'portrait-flip',
    title: 'The other side',
    clue: 'Linger on the portrait — or turn it over.',
    note: 'You found the campus polaroid tucked behind the hero frame.',
  },
  {
    id: 'diagram-inspector',
    title: 'Blueprints',
    clue: 'Peek behind a project’s cover.',
    note: 'Every featured project flips open into its system diagram.',
  },
  {
    id: 'monogram-tap',
    title: 'Five dots',
    clue: 'The green dot in the corner likes attention.',
    note: 'Five quick clicks on the YP. monogram woke it up.',
  },
  {
    id: 'konami-code',
    title: 'Drafting table',
    clue: 'Old-school players know the sequence.',
    note: 'Blueprint grid unlocked. Toggle it anytime below.',
  },
  {
    id: 'time-check',
    title: 'IST check-in',
    clue: 'Ask what Yash is probably doing right now.',
    note: 'Checked the live Thane clock in the contact section.',
  },
  {
    id: 'console-secret',
    title: 'Under the hood',
    clue: 'Some notes live in the developer console.',
    note: 'Opened DevTools and ran yash.unlock().',
  },
];

const STORAGE_KEY = 'yp-easter-eggs-v1';
const BLUEPRINT_KEY = 'yp-blueprint-mode-v1';
const KONAMI = [
  'ArrowUp',
  'ArrowUp',
  'ArrowDown',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'ArrowLeft',
  'ArrowRight',
  'b',
  'a',
];

interface EasterEggContextValue {
  found: EggId[];
  total: number;
  isFound: (id: EggId) => boolean;
  unlock: (id: EggId) => void;
  reset: () => void;
  panelOpen: boolean;
  setPanelOpen: (open: boolean) => void;
  blueprint: boolean;
  toggleBlueprint: () => void;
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
  const [blueprint, setBlueprint] = useState(false);
  const [toast, setToast] = useState<EggDef | null>(null);
  const foundRef = useRef<EggId[]>([]);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    const stored = readStoredEggs();
    foundRef.current = stored;
    const savedBlueprint = (() => {
      try {
        return window.localStorage.getItem(BLUEPRINT_KEY) === '1';
      } catch {
        return false;
      }
    })();
    if (stored.length || savedBlueprint) {
      queueMicrotask(() => {
        if (stored.length) setFound(stored);
        if (savedBlueprint && stored.includes('konami-code')) setBlueprint(true);
      });
    }
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute('data-blueprint', blueprint);
    try {
      window.localStorage.setItem(BLUEPRINT_KEY, blueprint ? '1' : '0');
    } catch {}
  }, [blueprint]);

  const dismissToast = useCallback(() => {
    clearTimeout(toastTimer.current);
    setToast(null);
  }, []);

  const unlock = useCallback((id: EggId) => {
    const def = EASTER_EGGS.find((e) => e.id === id);
    if (!def || foundRef.current.includes(id)) return;
    const next = [...foundRef.current, id];
    foundRef.current = next;
    setFound(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
    if (id === 'konami-code') setBlueprint(true);
    clearTimeout(toastTimer.current);
    setToast(def);
    toastTimer.current = setTimeout(() => setToast(null), 4200);
  }, []);

  const reset = useCallback(() => {
    foundRef.current = [];
    setFound([]);
    setBlueprint(false);
    dismissToast();
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.localStorage.removeItem(BLUEPRINT_KEY);
    } catch {}
  }, [dismissToast]);

  const toggleBlueprint = useCallback(() => {
    if (!foundRef.current.includes('konami-code')) return;
    setBlueprint((prev) => !prev);
  }, []);

  // Global Konami code listener (ignores inputs/textareas so typing stays unaffected).
  useEffect(() => {
    let idx = 0;
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /INPUT|TEXTAREA|SELECT/.test(target.tagName)) return;
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      const expected = KONAMI[idx];
      if (key === expected) {
        idx += 1;
        if (idx === KONAMI.length) {
          idx = 0;
          unlock('konami-code');
        }
      } else {
        idx = key === KONAMI[0] ? 1 : 0;
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [unlock]);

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
        blueprint,
        toggleBlueprint,
        toast,
        dismissToast,
      }}
    >
      {children}
      <EasterEggTracker />
    </EasterEggContext.Provider>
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
      <span>{found.length}/{total} secrets</span>
    </button>
  );
}

function EasterEggTracker() {
  const {
    found,
    total,
    panelOpen,
    setPanelOpen,
    blueprint,
    toggleBlueprint,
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
        target.closest('.egg-pill, .egg-footer-btn, .egg-toast')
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
  const konamiUnlocked = found.includes('konami-code');

  return (
    <div className="egg-dock">
      {toast && (
        <div className="egg-toast" role="status" aria-live="polite">
          <div className="egg-toast-head">
            <span className="egg-toast-kicker">
              <CheckIcon size={13} /> Secret {count}/{total} found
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
            {complete ? 'View all 6 found' : 'See remaining clues'}
          </button>
        </div>
      )}

      {panelOpen && (
        <div id="easter-egg-panel" ref={panelRef} className="egg-panel" role="dialog" aria-label="Secrets tracker">
          <div className="egg-panel-head">
            <div>
              <p className="egg-panel-kicker">Field notes</p>
              <h2 className="egg-panel-title">
                {complete ? 'All secrets found!' : `${count} of ${total} found`}
              </h2>
            </div>
            <button type="button" className="icon-btn egg-panel-close" onClick={() => setPanelOpen(false)} aria-label="Close secrets panel">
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
                    <p className="egg-item-title">{unlocked ? egg.title : 'Hidden secret'}</p>
                    <p className="egg-item-desc">{unlocked ? egg.note : egg.clue}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="egg-panel-foot">
            {konamiUnlocked ? (
              <button type="button" className="egg-toggle" onClick={toggleBlueprint} aria-pressed={blueprint}>
                <span className="egg-toggle-dot" aria-hidden="true" />
                Blueprint grid: {blueprint ? 'On' : 'Off'}
              </button>
            ) : (
              <span className="egg-foot-hint">Progress saves in this browser</span>
            )}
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
          <span className="egg-pill-label">{complete ? 'All found' : 'secrets'}</span>
        </button>
      )}
    </div>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import s from './night.module.css';

export function Walker({ walking = true }: { walking?: boolean }) {
  return <svg viewBox="0 0 70 116" className={walking ? s.walker : s.still} aria-hidden="true">
    <g strokeLinecap="round" strokeLinejoin="round">
      <path className={s.leg} d="M31 64l-5 22-9 19 8 1" stroke="#506485" strokeWidth="10" fill="none"/>
      <path className={s.leg} d="M33 64l4 21 8 19h8" stroke="#a6b1bc" strokeWidth="10" fill="none"/>
      <path d="M44 36l7 18 12-7" stroke="#ad5c32" strokeWidth="9" fill="none"/>
      <path d="M25 33q12-10 20 2l-1 35H19Z" fill="#f9a449"/>
      <path d="M22 35l-7 3-5 24 12 3Z" fill="#6d88a1" stroke="#304461" strokeWidth="3"/>
      <path className={s.arm} d="M32 37l-3 16-11 8" stroke="#ffd07a" strokeWidth="9" fill="none"/>
      <circle cx="37" cy="18" r="12" fill="#cd8450"/>
      <path d="M24 19Q21 3 36 4Q51 3 51 12L38 16L36 23L31 25L26 22Z" fill="#24334b" stroke="#859bbc"/>
      <path d="M27 17Q30 4 40 8M31 17v5" stroke="#ffe1a0" strokeWidth="3" fill="none"/>
    </g>
  </svg>;
}

export function Library() {
  const [packed, setPacked] = useState(true);
  const [lap, setLap] = useState<'idle' | 'walking' | 'idea'>('idle');
  const timer = useRef<number>(0);
  useEffect(() => () => clearTimeout(timer.current), []);
  function takeLap() {
    if (lap === 'walking') return;
    const skip = matchMedia('(prefers-reduced-motion: reduce)').matches;
    setLap(skip ? 'idea' : 'walking');
    if (!skip) timer.current = window.setTimeout(() => setLap('idea'), 3000);
  }
  return <div className={s.library}>
    <div className={s.desk}>
      <button className={s.bag} aria-expanded={!packed} aria-controls="packing-list" onClick={() => setPacked(!packed)}>
        <svg viewBox="0 0 155 180" aria-hidden="true">
          <path d="M56 25Q54 0 79 5Q100 3 98 26" stroke="#8e9bad" strokeWidth="7" fill="none"/>
          <path d="M30 28Q0 46 5 130L20 151M133 32Q156 45 150 124L135 154" fill="none" stroke="#657892" strokeWidth="9"/>
          <rect x="14" y="18" width="129" height="157" rx="23" fill="#253851" stroke="#93a8be" strokeWidth="2"/>
          <rect x="23" y="27" width="109" height="145" rx="20" fill="#3b5167" stroke="#0a1b2e" strokeWidth="3"/>
          <path d="M27 67L128 60M49 66v13M24 135h108" stroke="#081930" strokeWidth="3"/>
          <rect x="44" y="66" width="8" height="14" rx="2" fill="#f7ad59"/>
          <path d="M36 44Q43 32 65 35" stroke="#98a7ac" strokeWidth="2" fill="none"/>
          <rect x="69" y="123" width="18" height="16" rx="3" fill="#e2b865"/>
          <path d="M74 131h8M78 127v8" stroke="#10223c" strokeWidth="2"/>
        </svg>
        <span>{packed ? 'Open bag' : 'Pack up'}</span>
      </button>
      <div className={s.drink} role="img" aria-label="Light blue sugar-free Red Bull can"><i /></div>
      <button className={s.note} onClick={takeLap} aria-disabled={lap === 'walking'}>Stuck?<br/><small>Take a lap ↻</small></button>
    </div>
    <div className={s.lap} data-lap={lap}>
      <div><Walker walking={lap === 'walking'} />{lap === 'idea' &&
        <svg className={s.bulb} viewBox="0 0 30 36" aria-hidden="true">
          <path fill="#ffc05d" d="M11 26C11 21 5 20 5 14a10 10 0 0 1 20 0c0 6-6 7-6 12Z"/>
          <path stroke="#ffdb9a" strokeWidth="2" d="M11 29h8m-6 3h4M1 4l3 3m25-3-3 3M0 17h3m24 0h3"/>
        </svg>}</div>
      <span role="status">{lap === 'walking' ? 'Around campus…' : lap === 'idea' ? 'Back with an idea!' : ''}</span>
    </div>
    <div hidden={packed} id="packing-list" className={s.contents}>
      <ul><li>Chargers</li><li>Hard disk</li><li>Wires</li></ul>
      <a href="#changelog"><i aria-hidden="true" />The ONE book I write everything in <span>→</span></a>
    </div>
  </div>;
}

export function GameNight() {
  const [fell, setFell] = useState(false);
  return <div className={s.game}>
    <div className={s.players} data-fell={fell}>
      <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
        <path d="M50 0Q100 53 150 0Q200 53 250 0" fill="none" stroke="#c8b199" strokeWidth="4" strokeDasharray="6 3"/>
      </svg>
      {['Roommate on the left', 'Yash, IGL', 'Roommate on the right'].map((name, i) =>
        <button key={name} onClick={() => setFell(!fell)} aria-label={(fell ? 'Climb back up' : 'Pull the chain') + ' — ' + name}>
          {i === 1 && <small>IGL</small>}
          <Walker walking={false} />
        </button>)}
    </div>
    <button onClick={() => setFell(!fell)} className={s.plain}>{fell ? 'Climb back up ↑' : 'Pull a player ↓'}</button>
    <strong role="status" lang="hi">{fell && 'ओ भाई ये क्या हो गया'}</strong>
  </div>;
}

export function Phone() {
  const [flipped, setFlipped] = useState(false);
  return <div className={s.phone}>
    <div className={s.speaker} />
    <div className={s.call}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7"><path d="M4 3h4l2 5-3 2q2 5 7 7l2-3 5 2v4Q3 22 3 4ZM14 3q7 0 7 7m-7-3q3 0 3 3"/></svg>
      <b>Home</b>
    </div>
    <ul><li>How my day went</li><li>My project</li><li>News from home</li><li>Dad’s mischief, as reported by Mom</li></ul>
    <button onClick={() => setFlipped(!flipped)} aria-pressed={flipped} aria-label="Flip phone wallpaper" aria-describedby="wallpaper">
      <span id="wallpaper" aria-live="polite" key={String(flipped)}>{flipped ? "Words I've been called. I own them. Come say hi and judge for yourself." : 'resilient, egoist, hypocrite'}</span>
      <small>↻</small>
    </button>
  </div>;
}

export function Fridge() {
  const [open, setOpen] = useState(false);
  return <button className={s.fridge} aria-expanded={open} aria-label={open ? 'Close fridge' : 'Open fridge'} aria-describedby={open ? 'favourite' : undefined} onClick={() => setOpen(!open)}>
    <span className={s.shelf} aria-hidden="true"><i/><i/><i/><i/><i/><i/></span>
    <span className={s.door}>Open fridge <span>↗</span></span>
    {open && <span className={s.apple}><span id="favourite">Bad Apple</span><br/><small>Close fridge</small></span>}
  </button>;
}

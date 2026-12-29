'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { media, useGallery } from './Album';
import { Model } from './Model';
import c from './objects.module.css';
import s from './night.module.css';

export function CampSky() {
  const [night, setNight] = useState(false);
  return (
    <div className={s.sky} data-night={night}>
      <div className={s.twilight} aria-hidden="true" />
      <div className={s.moon} aria-hidden="true" />
      <div className={s.streak} aria-hidden="true" />
      <div className={s.land}>
        <button
          className={c.embers}
          aria-label="Stargaze by the campfire"
          aria-pressed={night}
          onClick={() => setNight(!night)}
        >
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} style={{ animationDelay: -i * 0.51 + 's' }} />
          ))}
          <span>{night ? 'Back to dusk' : 'Stargaze'}</span>
        </button>
      </div>
      <div className={s.shade} aria-hidden="true" />
    </div>
  );
}

export function Walker({ walking = true }: { walking?: boolean }) {
  return (
    <svg viewBox="0 0 70 116" className={walking ? s.walker : s.still} aria-hidden="true">
      <g strokeLinecap="round" strokeLinejoin="round">
        <path className={s.leg} d="M31 64l-5 22-9 19 8 1" stroke="#506485" strokeWidth="10" fill="none" />
        <path className={s.leg} d="M33 64l4 21 8 19h8" stroke="#a6b1bc" strokeWidth="10" fill="none" />
        <path d="M44 36l7 18 12-7" stroke="#536c60" strokeWidth="9" fill="none" />
        <path d="M25 33q12-10 20 2l-1 35H19Z" fill="#849784" />
        <path d="M22 35l-7 3-5 24 12 3Z" fill="#6d88a1" stroke="#304461" strokeWidth="3" />
        <path className={s.arm} d="M32 37l-3 16-11 8" stroke="#a1b49f" strokeWidth="9" fill="none" />
        <circle cx="37" cy="18" r="12" fill="#bf724f" />
        <path d="M24 19Q21 3 36 4Q51 3 51 12L38 16L36 23L31 25L26 22Z" fill="#141424" stroke="#859bbc" />
        <path d="M27 17Q30 4 40 8M31 17v5" stroke="#ffe1a0" strokeWidth="3" fill="none" />
      </g>
    </svg>
  );
}

function Monster() {
  return <Image src={media + 'monster.webp'} alt="Monster Bad Apple" unoptimized width={90} height={90} />;
}

function Inventory() {
  const [power, setPower] = useState(false);
  const [tangled, setTangled] = useState(true);
  const show = useGallery();
  return (
    <div className={c.inventory}>
      <button aria-pressed={power} onClick={() => setPower(!power)}>
        <svg viewBox="0 0 60 70" aria-hidden="true">
          <path stroke="#8293a6" strokeWidth="6" d="M21 8v17M39 8v17" />
          <rect x="10" y="21" width="40" height="41" rx="9" fill="#ede2ca" />
          <path d="M33 28 21 44h9l-3 11 13-17h-9Z" fill={power ? '#4f993f' : '#716c69'} />
        </svg>
        {power ? 'Charging…' : 'Chargers'}
      </button>
      <button onClick={() => show('friends')}>
        <svg viewBox="0 0 60 70" aria-hidden="true">
          <rect x="9" y="6" width="42" height="58" rx="6" fill="#19202c" stroke="#607585" strokeWidth="3" />
          <path d="M17 16h26M17 21h26M17 26h26" stroke="#425060" strokeWidth="2" />
          <circle cx="41" cy="55" r="3" fill="#ffb761" />
        </svg>
        Hard disk
      </button>
      <button aria-pressed={!tangled} onClick={() => setTangled(!tangled)}>
        <svg
          viewBox="0 0 60 70"
          aria-hidden="true"
          fill="none"
          stroke="#ffa858"
          strokeWidth="4"
          strokeLinecap="round"
        >
          <path d={tangled ? 'M9 18Q64 54 46 58T18 19T46 37T7 42Q5 2 49 11' : 'M9 18C5 72 53 74 49 11'} />
          <path d="M8 18v-7m41 0V4" stroke="#ccc" strokeWidth="7" />
        </svg>
        {tangled ? 'Wires' : 'Untangled!'}
      </button>
      <a href="#changelog">
        <i aria-hidden="true" />
        One book, everything in it ↗
      </a>
    </div>
  );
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
  return (
    <div className={s.library}>
      <div className={s.desk}>
        <button
          className={c.pack}
          aria-expanded={!packed}
          aria-controls="packing-list"
          onClick={() => setPacked(!packed)}
        >
          <Image unoptimized src={media + 'pack.webp'} width={575} height={600} alt="" />
          <span>{packed ? 'Open bag' : 'Pack up'}</span>
        </button>
        <a href="#fuel" className={c.can} aria-label="Monster Bad Apple — visit the fuel stop">
          <Monster />
        </a>
        <button className={s.note} onClick={takeLap} aria-disabled={lap === 'walking'}>
          Stuck?
          <br />
          <small>Take a lap ↻</small>
        </button>
      </div>
      <div id="packing-list" hidden={packed}>
        {!packed && <Inventory />}
      </div>
      <div className={s.lap} data-lap={lap}>
        <div>
          <Walker walking={lap === 'walking'} />
          {lap === 'idea' && (
            <svg className={s.bulb} viewBox="0 0 30 36" aria-hidden="true">
              <path fill="#ffc05d" d="M11 26C11 21 5 20 5 14a10 10 0 0 1 20 0c0 6-6 7-6 12Z" />
              <path stroke="#ffdb9a" strokeWidth="2" d="M11 29h8m-6 3h4M1 4l3 3m25-3-3 3M0 17h3m24 0h3" />
            </svg>
          )}
        </div>
        <span role="status">
          {lap === 'walking' ? 'Around campus…' : lap === 'idea' ? 'Back with an idea!' : ''}
        </span>
      </div>
    </div>
  );
}

export function GameNight() {
  const [fell, setFell] = useState(false);
  return (
    <div className={s.game}>
      <div className={s.players} data-fell={fell}>
        <svg viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true">
          <path
            d="M50 0Q100 53 150 0Q200 53 250 0"
            fill="none"
            stroke="#c8b199"
            strokeWidth="4"
            strokeDasharray="6 3"
          />
        </svg>
        {['Roommate on the left', 'Yash, IGL', 'Roommate on the right'].map((name, i) => (
          <button
            key={name}
            onClick={() => setFell(!fell)}
            aria-label={(fell ? 'Climb back up' : 'Pull the chain') + ' — ' + name}
          >
            {i === 1 && <small>IGL</small>}
            <Walker walking={false} />
          </button>
        ))}
      </div>
      <button onClick={() => setFell(!fell)} className={s.plain}>
        {fell ? 'Climb back up ↑' : 'Pull a player ↓'}
      </button>
      <strong role="status" lang="hi">
        {fell && 'ओ भाई ये क्या हो गया'}
      </strong>
    </div>
  );
}

export function Phone() {
  const [screen, setScreen] = useState<'ring' | 'call' | 'note' | 'wall'>('ring');
  const phone = useRef<HTMLDivElement>(null);
  function openScreen(next: typeof screen) {
    phone.current?.focus({ preventScroll: true });
    setScreen(next);
  }
  return (
    <div ref={phone} tabIndex={-1} className={c.phone} role="group" aria-label="Yash’s phone">
      <div className={c.glass} data-screen={screen} key={screen}>
        {screen === 'ring' && (
          <>
            <small>Incoming call</small>
            <strong>Home</strong>
            <span className={c.house} aria-hidden="true">
              ⌂
            </span>
            <button className={c.answer} onClick={() => openScreen('call')}>
              Answer
            </button>
            <button onClick={() => openScreen('wall')}>My wallpaper ↗</button>
          </>
        )}
        {screen === 'call' && (
          <>
            <small>On the line</small>
            <strong>Home</strong>
            <ul>
              <li>How my day went</li>
              <li>My latest project</li>
              <li>News from home</li>
              <li>Dad’s mischief, as reported by Mom</li>
            </ul>
            <button className={c.hangUp} onClick={() => openScreen('wall')}>
              End call
            </button>
          </>
        )}
        {screen === 'note' && (
          <>
            <small>About my wallpaper</small>
            <blockquote>Words I’ve been called. I own them. Come say hi and judge for yourself.</blockquote>
            <button className={c.answer} onClick={() => openScreen('wall')}>
              Reveal wallpaper
            </button>
            <button onClick={() => openScreen('ring')}>Back to Home</button>
          </>
        )}
        {screen === 'wall' && (
          <>
            <button className={c.wallpaper} onClick={() => openScreen('note')} aria-label="Flip back ↻">
              <Image
                src={media + 'wallpaper.png'}
                alt="Resilient, Egoist, Hypocrite"
                width={762}
                height={557}
                unoptimized
                loading="eager"
              />
              <span>Flip back ↻</span>
            </button>
          </>
        )}
      </div>
      <span className="sr-only" aria-live="polite">
        {screen === 'call'
          ? 'Home call. My day, my project, family news and Dad’s mischief.'
          : screen === 'wall'
            ? 'Resilient, egoist, hypocrite.'
            : screen === 'note'
              ? 'Words I’ve been called. I own them. Come say hi and judge for yourself.'
              : 'Incoming call from Home'}
      </span>
    </div>
  );
}

export function NightWalk() {
  const [lit, setLit] = useState(true);
  return (
    <div className={s.walk} data-lit={lit}>
      <div className={c.pace}>
        <Model kind="walk">
          <Walker walking={false} />
        </Model>
      </div>
      <button className={c.light} onClick={() => setLit(!lit)} aria-pressed={lit}>
        ☼ {lit ? 'Dim the lamps' : 'Light the path'}
      </button>
    </div>
  );
}

export function Radar() {
  const [index, setIndex] = useState(-1);
  const sources = ['Unstop', 'Luma', 'Devfolio'];
  return (
    <div className={c.workshop}>
      <div className={s.tent} aria-hidden="true" />
      <a href="#trails" className={c.parked} aria-label="Ride to Tansa Lake">
        <svg viewBox="0 0 150 94" fill="#132031" stroke="#718193" strokeWidth="2" aria-hidden="true">
          <ellipse cx="72" cy="88" rx="69" ry="4" fill="#071320" stroke="none" />
          {[32, 117].map((x) => (
            <g key={x}>
              <circle cx={x} cy="72" r="16" />
              <circle cx={x} cy="72" r="8" fill="#566475" />
            </g>
          ))}
          <path d="M26 41q-17 0-17 22h47l11 9h31l16-21-8-25-6 3 1 20-10 14H72l-4-22Z" />
          <path d="M20 42l-4-8h34l14 2h7v6ZM95 62q21-26 40 0Z" fill="#26354c" />
          <path d="M104 24L95 9h-9m24 15 6-16h8m-20 18L90 25" fill="none" />
          <path d="M10 46h9l-3 7h-6Z" fill="#ff8653" stroke="none" />
          <path d="M100 20h15l2 10h-14Z" fill="#e4b889" />
        </svg>
      </a>
      <button onClick={() => setIndex((i) => (i + 1) % sources.length)} aria-label="Scan the next event source">
        <span className={s.radar} aria-hidden="true">
          <i />
        </span>
        <span aria-live="polite">{index < 0 ? 'Scan sources' : sources[index]} ↻</span>
      </button>
    </div>
  );
}

export function Terminal() {
  const [step, setStep] = useState(0);
  return (
    <button className={s.laptop} onClick={() => setStep((v) => (v + 1) % 4)}>
      <span>~/playground</span>
      <code aria-live="polite">
        {['git clone …', 'cd new-repo', 'npm install', 'npm run dev'].slice(0, step + 1).map((line) => (
          <span key={line}>
            ❯ {line}
            <br />
          </span>
        ))}
        ❯ <i />
      </code>
      <b>{step === 3 ? 'Start over ↻' : 'Next command ↵'}</b>
    </button>
  );
}

export function Fridge() {
  const [open, setOpen] = useState(false);
  return (
    <button
      className={s.fridge}
      aria-expanded={open}
      aria-label={open ? 'Close fridge' : 'Open fridge'}
      aria-describedby={open ? 'favourite' : undefined}
      onClick={() => setOpen(!open)}
    >
      <span className={s.shelf} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i>
          <Monster />
        </i>
        <i />
      </span>
      <span className={s.door}>
        Open fridge <span>↗</span>
      </span>
      {open && (
        <span className={s.apple}>
          <span id="favourite">Bad Apple</span>
          <br />
          <small>Close fridge</small>
        </span>
      )}
    </button>
  );
}

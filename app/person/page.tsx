import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import SideSwitch from '@/components/SideSwitch';
import { Trail, Firefly, DaySky } from './Trail';
import '@fontsource/caveat/latin-600.css';
import { CampSky, Library, GameNight, Phone, NightWalk, Radar, Fridge, Terminal } from './Scenes';
import { Snapshot } from './Album';
import { Notebook, Waypoint } from './Journal';
import { Model } from './Model';
import c from './objects.module.css';
import s from './night.module.css';

const title = 'Yash, the person';
const description = 'From base camp in Thane to the summit, take a walk through my days, road trips and plans.';
const album = 'https://music.apple.com/in/album/yours-truly/1814144078';
export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/person' },
  openGraph: { title, description, url: '/person', type: 'website' },
  twitter: { card: 'summary', title, description },
};
export const viewport: Viewport = { themeColor: '#081527', colorScheme: 'dark' };

function Road({ reverse, end }: { reverse?: boolean; end?: boolean }) {
  const path = end ? 'M50 0 C50 20 14 25 50 47' : 'M50 0 C50 24 120 27 50 50 S50 80 50 100';
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={s.road}
      data-reverse={reverse}
      aria-hidden="true"
    >
      <path d={path} vectorEffect="non-scaling-stroke" />
      <path d={path} vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Bend({
  id,
  marker,
  reverse,
  sky,
  children,
  scene,
  firefly,
}: {
  id: string;
  marker?: string;
  reverse?: boolean;
  sky?: string;
  scene: ReactNode;
  children: ReactNode;
  firefly?: 'library' | 'walk' | 'trails' | 'fuel';
}) {
  return (
    <section id={id} data-sky={sky} className={s.bend} data-reverse={reverse}>
      <Road reverse={reverse} />
      <span className={s.mile} aria-hidden="true">
        {marker || '•'}
      </span>
      <div className={s.copy}>{children}</div>
      <div className={s.scene}>{scene}</div>
      {firefly && <Firefly place={firefly} />}
    </section>
  );
}

function BaseCamp() {
  return (
    <section className={s.camp} id="camp" aria-labelledby="intro">
      <CampSky />
      <div className={s.intro}>
        <p className={s.kicker}>
          <svg
            width="16"
            height="19"
            viewBox="0 0 18 21"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            aria-hidden="true"
          >
            <path d="M16 8C16 13 9 20 9 20S2 13 2 8a7 7 0 0 1 14 0Z" />
            <circle cx="9" cy="8" r="2.4" />
          </svg>
          Base camp <span>/</span> Thane, India
        </p>
        <h1 id="intro">
          Yash,
          <br />
          <em>the person.</em>
        </h1>
        <p>I like taking the lead, making new friends and finding a little mischief along the way.</p>
        <a className={s.follow} href="#day">
          <span aria-hidden="true">↓</span> Follow the road
        </a>
      </div>
      <Snapshot id="candid" hero caption="Hey, it’s me!" />
      <Firefly place="camp" />
    </section>
  );
}

function Sunrise() {
  return (
    <svg className={s.dawn} viewBox="0 0 420 300" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="haze" x2="0" y2="1">
          <stop stopColor="#2c4770" />
          <stop offset="1" stopColor="#ffa86c" />
        </linearGradient>
      </defs>
      <path fill="url(#haze)" d="M67 193a143 143 0 0 1 286 0Z" />
      <circle cx="210" cy="149" r="48" fill="#ffdc98" />
      <path d="M44 191l83-69 79 62 81-45 82 52" fill="#543f56" />
      <path d="M23 202 130 150l84 49 118-39 65 42" fill="#222f47" />
      <g transform="rotate(-10 210 210)" stroke="#081527" strokeWidth="4">
        <rect x="64" y="195" width="292" height="21" rx="6" fill="#9faab7" />
        {[88, 286].map((x) => (
          <g key={x}>
            <rect x={x} y="159" width="46" height="94" rx="9" fill="#445370" />
            <rect x={x + 13} y="144" width="27" height="124" rx="8" fill="#6b7895" />
            <path d={'M' + (x + 20) + ' 151v35'} stroke="#ffca86" />
          </g>
        ))}
      </g>
      <path stroke="#ffc571" strokeWidth="2" d="M50 70h60m-27 9h77m122 25h83M250 96h50" />
    </svg>
  );
}

function Music() {
  return (
    <a className={s.music} href={album} target="_blank" rel="noopener noreferrer">
      <span aria-hidden="true" />
      <div>
        <strong>Yours Truly</strong>
        <small>KR$NA · Apple Music</small>
      </div>
      <span aria-hidden="true">↗</span>
    </a>
  );
}

function Day() {
  return (
    <DaySky>
      <Bend
        id="day"
        marker="02"
        sky="dawn"
        scene={
          <Model kind="gym">
            <Sunrise />
          </Model>
        }
      >
        <p className={s.kicker}>Morning</p>
        <h2>
          A day <em>with Yash</em>
        </h2>
        <h3>First, the gym.</h3>
        <p>I’m chasing a beach-ready physique. One rep at a time.</p>
        <h3>Then, lectures.</h3>
        <p>I’ll keep this part short.</p>
        <Waypoint href="library" name="Library" />
      </Bend>
      <Bend reverse id="library" firefly="library" sky="daylight" scene={<Library />}>
        <p className={s.kicker}>Afternoon</p>
        <h2>
          At the <em>library</em>
        </h2>
        <p>My Mokobara Autopilot 35L comes with me. A can of Monster Bad Apple usually tags along.</p>
        <p>There’s one book in that bag I write everything in. When I get stuck, I take a lap around campus.</p>
        <div className={c.corner}>
          <Snapshot id="library" caption="On my way" />
        </div>
      </Bend>
      <Bend id="games" sky="dusk" scene={<GameNight />}>
        <p className={s.kicker}>Evening</p>
        <h2>
          Game <em>night</em>
        </h2>
        <p>
          BGMI and co-op games with my roommates. I’m the in-game leader. In Chained Together, that means I can
          take everyone down with me.
        </p>
        <div className={c.corner}>
          <Snapshot id="gaming" caption="My setup" />
        </div>
      </Bend>
      <Bend reverse id="walk" sky="night" firefly="walk" scene={<Phone />}>
        <p className={s.kicker}>Under the stars</p>
        <h2>
          My daily
          <br />
          <em>1.5-hour walk</em>
        </h2>
        <p>
          I call home and tell them about my day. Mom fills me in on what Dad’s been up to. Then it’s just me,
          my headphones and the road.
        </p>
        <Music />
        <NightWalk />
      </Bend>
      <Bend id="late" sky="night" scene={<Terminal />}>
        <p className={s.kicker}>Late night</p>
        <h2>
          Down a <em>rabbit hole</em>
        </h2>
        <p>I find a GitHub repo, try it out and end up learning a new skill along the way.</p>
        <Waypoint href="workshop" name="Workshop" />
      </Bend>
    </DaySky>
  );
}

function Workshop() {
  return (
    <Bend reverse id="workshop" marker="03" scene={<Radar />}>
      <p className={s.kicker}>The workshop</p>
      <h2>
        Mauka <em>Scout</em>
      </h2>
      <p>
        Hackathons and other opportunities were scattered across Unstop, Luma and Devfolio. I kept losing track
        of them.
      </p>
      <p>So I’m building an event radar for Android that brings them into one dashboard.</p>
      <small className={s.tools}>Android · Kotlin · Jetpack</small>
      <Waypoint href="trails" name="Tansa Lake" />
    </Bend>
  );
}

function Trails() {
  return (
    <Bend
      id="trails"
      marker="04"
      firefly="trails"
      scene={
        <Model kind="ride">
          <div className={c.scooter} />
        </Model>
      }
    >
      <p className={s.kicker}>Trails</p>
      <h2>
        Two wheels <em>&amp; two feet</em>
      </h2>
      <p>
        My first two-wheeler road trip was to Tansa Lake on my Suzuki Access 125. On foot, I’ve trekked to
        Garbett Plateau in Bhivpuri.
      </p>
      <div id="garbett" className={c.pair}>
        <Snapshot id="tansa" />
        <Snapshot id="garbett" />
      </div>
      <p>That snowy ridge on the horizon? Ladakh. My dream ride.</p>
    </Bend>
  );
}

function Journal() {
  return (
    <Bend id="changelog" marker="06" scene={<Notebook />}>
      <p className={s.kicker}>Changelog of me</p>
      <h2>
        It started <em>in 2016.</em>
      </h2>
      <p>
        Before I ever took my scooter out on a road trip, I was watching Mumbiker Nikhil and GTA 5 videos.
        That’s where the idea took hold.
      </p>
      <p className={c.hand}>A few pages from the book I carry everywhere.</p>
      <a href="#library" className={s.plain}>
        Back to the library ↑
      </a>
    </Bend>
  );
}

export default function PersonPage() {
  return (
    <Trail>
      <BaseCamp />
      <Day />
      <Workshop />
      <Trails />
      <Bend reverse id="fuel" marker="05" firefly="fuel" scene={<Fridge />}>
        <p className={s.kicker}>Fuel stop</p>
        <h2>
          Biryani <em>or triple fried rice?</em>
        </h2>
        <p>
          Those are my two picks. There’s a stash of Monster cans in the fridge, too. My current favourite is
          right at the front.
        </p>
        <Waypoint href="changelog" name="Changelog" />
      </Bend>
      <Journal />
      <Bend
        reverse
        id="currently"
        marker="07"
        scene={
          <dl className={s.now}>
            <dt>Listening to</dt>
            <dd>
              <a href={album} target="_blank" rel="noopener noreferrer">
                Yours Truly · KR$NA ↗
              </a>
            </dd>
            <dt>Building</dt>
            <dd>
              <a href="#workshop">Mauka Scout ↑</a>
            </dd>
            <dt>Chasing</dt>
            <dd>
              <a href="#day">A beach-ready physique ↑</a>
            </dd>
          </dl>
        }
      >
        <p className={s.kicker}>A quick update</p>
        <h2>
          Currently<em>.</em>
        </h2>
        <Waypoint href="summit" name="Summit" />
      </Bend>
      <section id="summit" className={s.summit}>
        <Road end />
        <svg className={s.flag} viewBox="0 0 54 59" aria-hidden="true">
          <circle cx="12" cy="48" r="9" fill="#081527" stroke="#ffbc70" strokeWidth="4" />
          <path d="M12 48V4" stroke="#ffdeaa" strokeLinecap="round" strokeWidth="3" />
          <path d="M14 6Q23 2 32 7T52 7L45 15L51 24Q40 29 31 24T14 23Z" fill="#ffbc70" />
        </svg>
        <div className={c.top}>
          <p className={s.kicker}>08 &nbsp; / &nbsp; Summit</p>
          <h2>
            Still <em>climbing.</em>
          </h2>
          <p>
            A stronger version of myself. A job at a multinational company or an MTech abroad that I pay for
            myself. And someday, a ride to Ladakh.
          </p>
          <SideSwitch back contact />
          <Model kind="summit">
            <div className={c.peak} />
          </Model>
          <SideSwitch back />
        </div>
      </section>
    </Trail>
  );
}

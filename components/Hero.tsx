'use client';

import { useEffect, useRef, useState } from 'react';
import { AVAILABILITY, SITE } from '@/lib/site';
import Portrait from './Portrait';
import DotGrid from './reactbits/DotGrid';
import Magnet from './reactbits/Magnet';
import WarmTooltip, { WarmTooltipGroup } from './reactbits/WarmTooltip';
import { useEasterEggs } from './EasterEggs';
import { ArrowDownIcon, ArrowUpRightIcon, GitHubIcon, LinkedInIcon, LocationIcon, MailIcon } from './Icons';

const THANE_NOTES = [
  '19.2°N, 72.9°E · GMT+5:30',
  'Chai nearby, rain expected',
  'Just north of Mumbai',
];

export default function Hero() {
  const { unlock, toggleBlueprint, blueprint } = useEasterEggs();
  const [first, ...rest] = SITE.name.split(' ');
  const [noteIdx, setNoteIdx] = useState<number | null>(null);
  const noteTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(noteTimer.current), []);

  const handleNameClick = () => {
    toggleBlueprint();
    unlock('grid-view');
  };

  const handleLocationClick = () => {
    const next = noteIdx === null ? 0 : (noteIdx + 1) % THANE_NOTES.length;
    setNoteIdx(next);
    unlock('thane-hello');
    clearTimeout(noteTimer.current);
    noteTimer.current = setTimeout(() => setNoteIdx(null), 3500);
  };

  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="hero-dot-grid" aria-hidden="true">
        <DotGrid
          dotSize={2.4}
          gap={26}
          baseColor="#c4cec4"
          activeColor="#205a49"
          proximity={95}
          strength={0.32}
          bounce={0.22}
          tension={0.45}
          returnDuration={0.7}
          swell={0.32}
          stretch={0}
          glow={0}
          fade={0.35}
          opacity={0.38}
          intro={false}
          clickShock={false}
        />
      </div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="hero-role">AI Engineer &amp; Full-Stack Developer</p>
          <h1 id="hero-title" aria-label={SITE.name}>
            {first}{' '}
            <button
              type="button"
              className="hero-name-egg"
              onClick={handleNameClick}
              aria-pressed={blueprint}
              aria-label={rest.join(' ') + ' — toggle drafting grid'}
            >
              <em>{rest.join(' ')}</em>
            </button>
          </h1>
          <p className="hero-sub">
            I study AI at Universal AI University and build tools to compare products, forecast rice yields and check financial news.
          </p>
          {AVAILABILITY && <p className="availability">{AVAILABILITY}</p>}
          <div className="hero-actions">
            <a href="#projects" className="btn btn-solid">View work <ArrowDownIcon size={18} /></a>
            <a href="#contact" className="btn btn-line">Get in touch <ArrowUpRightIcon size={18} /></a>
          </div>
          <div className="hero-details">
            <WarmTooltipGroup delay={320} warmWindow={450}>
              <div className="socials">
                <Magnet padding={28} magnetStrength={4} maxOffset={5} scale={1.06}>
                  <WarmTooltip content="GitHub" surfaceColor="#182d26" inkColor="#fffefa" size="sm" radius={8}>
                    <a href={SITE.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub"><GitHubIcon size={21} /></a>
                  </WarmTooltip>
                </Magnet>
                <Magnet padding={28} magnetStrength={4} maxOffset={5} scale={1.06}>
                  <WarmTooltip content="LinkedIn" surfaceColor="#182d26" inkColor="#fffefa" size="sm" radius={8}>
                    <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><LinkedInIcon size={21} /></a>
                  </WarmTooltip>
                </Magnet>
                <Magnet padding={28} magnetStrength={4} maxOffset={5} scale={1.06}>
                  <WarmTooltip content={SITE.email} surfaceColor="#182d26" inkColor="#fffefa" size="sm" radius={8}>
                    <a href={`mailto:${SITE.email}`} aria-label="Email Yash"><MailIcon size={21} /></a>
                  </WarmTooltip>
                </Magnet>
              </div>
            </WarmTooltipGroup>
            <span className="hero-location-wrap">
              <button
                type="button"
                className="hero-location hero-location-btn"
                onClick={handleLocationClick}
                aria-label="Thane, India — click for a quick note"
              >
                <LocationIcon size={16} />
                <span>{noteIdx === null ? 'Thane, India' : THANE_NOTES[noteIdx]}</span>
              </button>
            </span>
          </div>
        </div>
        <Portrait />
      </div>
    </section>
  );
}

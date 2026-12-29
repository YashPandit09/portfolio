'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import TiltedCard from './reactbits/TiltedCard';
import { useEasterEggs } from './EasterEggs';

const DWELL_MS = 1100;

export default function Portrait() {
  const { unlock } = useEasterEggs();
  const [flipped, setFlipped] = useState(false);
  const [dwelling, setDwelling] = useState(false);
  const dwellTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dwellFlippedAt = useRef(0);

  const clearDwell = () => {
    clearTimeout(dwellTimer.current);
    setDwelling(false);
  };

  useEffect(() => () => clearTimeout(dwellTimer.current), []);

  const handlePointerEnter = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || flipped) return;
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    clearTimeout(dwellTimer.current);
    setDwelling(true);
    dwellTimer.current = setTimeout(() => {
      setDwelling(false);
      dwellFlippedAt.current = Date.now();
      setFlipped(true);
      unlock('portrait-flip');
    }, DWELL_MS);
  };

  const handleFlip = (next: boolean) => {
    if (!next && Date.now() - dwellFlippedAt.current < 650) return;
    clearDwell();
    setFlipped(next);
    if (next) unlock('portrait-flip');
  };

  return (
    <div
      className={`portrait${dwelling ? ' is-dwelling' : ''}${flipped ? ' is-flipped' : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerLeave={clearDwell}
    >
      <TiltedCard
        containerWidth="100%"
        containerHeight="100%"
        imageWidth="100%"
        imageHeight="100%"
        rotateAmplitude={3}
        scaleOnHover={1.015}
        glare={0.1}
        glareColor="#fffefa"
        shadow={0.3}
        parallax={0}
        radius="0.8rem"
        showTooltip={false}
        intro={false}
        flipOnClick
        flipped={flipped}
        onFlip={handleFlip}
        altText="Yash Pandit — click or hover to flip photo"
        className="portrait-tilt"
        backContent={
          <div className="portrait-frame portrait-back">
            <Image src="/portrait/campus.jpg" alt="Yash Pandit on campus" width={600} height={700} unoptimized />
            <span className="portrait-stamp">02 / off the desk</span>
          </div>
        }
      >
        <div className="portrait-frame">
          <Image src="/portrait/photo.jpg" alt="Yash Pandit" width={560} height={700} preload unoptimized />
          <span className="portrait-dwell" aria-hidden="true" />
        </div>
      </TiltedCard>
    </div>
  );
}

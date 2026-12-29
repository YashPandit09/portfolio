'use client';

import Image from 'next/image';
import { createContext, useContext, useRef, useState, type ReactNode, type PointerEvent } from 'react';
import c from './paper.module.css';

const shots = [
  ['candid', 'Off duty', 'Yash smiling beneath pink blossoms'],
  ['friends', 'My friends', 'Yash with a group of friends'],
  ['library', 'Off to the library', 'A mirror selfie on the way to the library'],
  ['gaming', 'Game night', 'My laptop and vertical monitor with motorcycle wallpapers'],
  ['tansa', 'Tansa Lake', 'Yash on his black Suzuki Access 125 on the trip to Tansa Lake'],
  ['garbett', 'Garbett Plateau', 'Yash hiking up a green hillside at Bhivpuri'],
  ['jacket', 'All dressed up', 'Yash in a navy suit outdoors'],
] as const;
export type PhotoId = (typeof shots)[number][0];
const Gallery = createContext<(id: PhotoId) => void>(() => {});
export const useGallery = () => useContext(Gallery);
export const media = '/person/memories/';

function imagePath(id: PhotoId) {
  return media + id + (id === 'garbett' ? '.jpg' : '.webp');
}

export function Album({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const start = useRef(0);
  const shot = index === null ? null : shots[index];
  function show(id: PhotoId) {
    setIndex(shots.findIndex(([name]) => id === name));
    dialog.current?.showModal();
  }
  function change(step: number) {
    setIndex((i) => ((i ?? 0) + step + shots.length) % shots.length);
  }
  return (
    <Gallery.Provider value={show}>
      {children}
      <dialog
        ref={dialog}
        className={c.album}
        aria-label="Yash’s photo album"
        onClose={() => setIndex(null)}
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
        onKeyDown={(e) => {
          if (e.target instanceof HTMLVideoElement) return;
          if (e.key === 'ArrowRight') change(1);
          if (e.key === 'ArrowLeft') change(-1);
        }}
      >
        <div>
          <header>
            <span>
              Field notes &nbsp; / &nbsp; {Number(index) + 1} of {shots.length}
            </span>
            <button aria-label="Close album" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </header>
          {shot && (
            <figure
              key={shot[0]}
              onTouchStart={(e) => (start.current = e.touches[0].clientX)}
              onTouchEnd={(e) => {
                const dx = e.changedTouches[0].clientX - start.current;
                if (Math.abs(dx) > 55 && !(e.target instanceof HTMLVideoElement)) change(dx < 0 ? 1 : -1);
              }}
            >
              {shot[0] === 'garbett' ? (
                <video
                  muted
                  controls
                  playsInline
                  preload="none"
                  aria-label={shot[2]}
                  poster={imagePath('garbett')}
                  src={media + 'garbett.mp4'}
                />
              ) : (
                <Image unoptimized width={900} height={1100} src={imagePath(shot[0])} alt={shot[2]} />
              )}
            </figure>
          )}
          <footer>
            <button aria-label="Previous memory" onClick={() => change(-1)}>
              ←
            </button>
            <span aria-live="polite">{shot?.[1]}</span>
            <button aria-label="Next memory" onClick={() => change(1)}>
              →
            </button>
          </footer>
        </div>
      </dialog>
    </Gallery.Provider>
  );
}

export function Snapshot({ id, caption, hero = false }: { id: PhotoId; caption?: string; hero?: boolean }) {
  const show = useGallery();
  const [, label, alt] = shots.find(([name]) => name === id)!;
  function tilt(e: PointerEvent<HTMLButtonElement>) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--pitch', (0.5 - (e.clientY - rect.top) / rect.height) * 20 + 'deg');
    e.currentTarget.style.setProperty('--yaw', ((e.clientX - rect.left) / rect.width - 0.5) * 22 + 'deg');
  }
  return (
    <button
      className={c.print}
      data-hero={hero}
      data-print={id}
      aria-label={'Open album at ' + label}
      onClick={() => show(id)}
      onPointerMove={tilt}
      onPointerLeave={(e) => {
        e.currentTarget.style.removeProperty('--pitch');
        e.currentTarget.style.removeProperty('--yaw');
      }}
    >
      <span>
        <Image
          src={imagePath(id)}
          alt={alt}
          width={430}
          height={490}
          unoptimized
          loading={hero ? 'eager' : 'lazy'}
        />
        {id === 'garbett' && <i aria-hidden="true">▶</i>}
        <span>
          {caption ?? label}
          <b aria-hidden="true">↗</b>
        </span>
      </span>
    </button>
  );
}

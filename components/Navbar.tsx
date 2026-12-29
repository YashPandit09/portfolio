'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SITE } from '@/lib/site';
import ResumeLink from './ResumeLink';
import { DownloadIcon, MenuIcon, CloseIcon, Monogram } from './Icons';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('home');
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const isHome = usePathname() === '/';

  useEffect(() => {
    if (!isHome) return;
    const sections = links.map(({ id }) => document.getElementById(id));
    const syncSection = () => {
      const last = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - Math.min(window.innerHeight * 0.15, 110);
      let section = 'home';
      for (const el of sections) {
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.32) section = el.id;
      }
      setCurrent(last ? 'contact' : section);
    };
    syncSection();
    window.addEventListener('scroll', syncSection, { passive: true });
    window.addEventListener('resize', syncSection);
    return () => {
      window.removeEventListener('scroll', syncSection);
      window.removeEventListener('resize', syncSection);
    };
  }, [isHome]);

  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    const desktop = window.matchMedia('(min-width: 981px)');
    const close = () => setOpen(false);
    desktop.addEventListener('change', close);
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    document.addEventListener('keydown', escape);
    return () => {
      desktop.removeEventListener('change', close);
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [open]);

  return (
    <header className="nav" ref={header}>
      <div className="container nav-inner">
        <Link className="nav-name" href={isHome ? '#home' : '/'} aria-label={SITE.name + ' home'} onClick={() => setOpen(false)}>
          <Monogram />
        </Link>
        <div className="nav-actions">
          <ResumeLink location="navbar" className="btn btn-line nav-resume">
            Resume <DownloadIcon size={16} />
          </ResumeLink>
          <button
            ref={toggle}
            type="button"
            className="icon-btn nav-menu-btn"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
          </button>
        </div>
        <nav id="site-nav" className={open ? 'nav-links is-open' : 'nav-links'} aria-label="Primary">
          {links.map(({ id, label }) => (
            <Link
              key={id}
              href={isHome ? '#' + id : '/#' + id}
              aria-current={(isHome ? current === id : id === 'projects') ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

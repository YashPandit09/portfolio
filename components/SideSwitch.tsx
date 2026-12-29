'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useLayoutEffect } from 'react';
import styles from './SideSwitch.module.css';

// A single sky bridges the route change, even if the destination is still loading.
let crossing: { sky: HTMLElement; destination: string; timer: number } | undefined;

function clearSky() {
  if (!crossing) return;
  window.clearTimeout(crossing.timer);
  crossing.sky.remove();
  crossing = undefined;
}

export default function SideSwitch({ back = false, contact = false }: { back?: boolean; contact?: boolean }) {
  const router = useRouter();
  const destination = back ? '/' : '/person';
  const href = contact ? '/#contact' : destination;

  useLayoutEffect(() => {
    if (!crossing || crossing.destination !== window.location.pathname) return;
    const { sky } = crossing;
    // Several return links share the destination. Only the first handles arrival.
    if (sky.classList.contains(styles.arriving)) return;
    const target = document.getElementById(sky.dataset.target || 'main');
    target?.scrollIntoView({ behavior: 'instant' });
    if (target) {
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
    }
    sky.classList.add(styles.arriving);
    const content = target?.querySelector('h1')?.parentElement;
    if (content && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      content.animate([{ translate: '0 18px' }, { translate: '0 0' }], { duration: 600, easing: 'ease-out' });
    }
    sky.onanimationend = e => { if (e.target === sky && !e.pseudoElement) clearSky(); };
    window.clearTimeout(crossing.timer);
    crossing.timer = window.setTimeout(clearSky, 700);
  }, []);

  const link = (
    <Link href={href} className={contact ? styles.contact : back ? styles.back : styles.entry}
      onNavigate={event => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        event.preventDefault();
        if (crossing) return;
        const sky = document.createElement('div');
        sky.className = styles.sky + (back ? ' ' + styles.sunrise : '');
        sky.dataset.target = contact ? 'contact' : 'main';
        sky.setAttribute('aria-hidden', 'true');
        sky.append(document.createElement('i'));
        document.body.append(sky);
        crossing = { sky, destination, timer: window.setTimeout(() => {
          if (!crossing) return;
          crossing.timer = window.setTimeout(clearSky, 6000);
          router.push(href, { scroll: false });
        }, 1430) };
      }}>
      {contact ? <>Get in touch <span aria-hidden="true">↗</span></> : back ?
        <><span aria-hidden="true">←</span> Back to Yash, the engineer</> :
        <><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z"/><path d="M17 2v7m-3.5-3.5h7M22 9v4m-2-2h4"/></svg> Yash, the person <span aria-hidden="true">→</span></>}
    </Link>
  );
  return back ? link : <div className={styles.bottom}>{link}</div>;
}

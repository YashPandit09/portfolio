'use client';
import { useEffect } from 'react';
import { SITE } from '@/lib/site';
import { EASTER_EGGS, useEasterEggs } from './EasterEggs';

declare global {
  interface Window {
    yash?: {
      unlock: () => string;
      eggs: () => string[];
    };
  }
}

let greeted = false; // survives React's dev-mode double effect and client-side navigation

// A note for anyone who opens the browser console.
export default function ConsoleHello() {
  const { unlock, found } = useEasterEggs();

  useEffect(() => {
    window.yash = {
      unlock: () => {
        unlock('console-secret');
        return 'Secret unlocked. Check the bottom-right counter.';
      },
      eggs: () =>
        EASTER_EGGS.map(
          (e, i) => `${found.includes(e.id) ? '[x]' : '[ ]'} ${i + 1}. ${found.includes(e.id) ? e.title : e.clue}`
        ),
    };
    return () => {
      delete window.yash;
    };
  }, [unlock, found]);

  useEffect(() => {
    if (greeted) return;
    greeted = true;
    console.log(
      `%cHi, thanks for looking under the hood.%c\nThe source for this site is at ${SITE.github}/portfolio\nSay hello: ${SITE.email}\n\nPsst — run %cyash.unlock()%c for a secret (or %cyash.eggs()%c for clues).`,
      'font: 600 14px/1.6 system-ui, sans-serif; color: #205a49',
      'font: 13px/1.6 ui-monospace, monospace',
      'font: 600 13px/1.6 ui-monospace, monospace; color: #205a49',
      'font: 13px/1.6 ui-monospace, monospace',
      'font: 600 13px/1.6 ui-monospace, monospace; color: #205a49',
      'font: 13px/1.6 ui-monospace, monospace'
    );
  }, []);
  return null;
}

'use client';
import { useEffect } from 'react';
import { SITE } from '@/lib/site';

let greeted = false; // survives React's dev-mode double effect and client-side navigation

// A note for anyone who opens the browser console.
export default function ConsoleHello() {
  useEffect(() => {
    if (greeted) return;
    greeted = true;
    console.log(
      `%cHi, thanks for looking under the hood.%c\nThe source for this site is at ${SITE.github}/portfolio\nSay hello: ${SITE.email}`,
      'font: 600 14px/1.6 system-ui, sans-serif',
      'font: 13px/1.6 ui-monospace, monospace'
    );
  }, []);
  return null;
}

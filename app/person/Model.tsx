'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { makeScene, SceneName } from './diorama';
import s from './objects.module.css';

export function Model({ kind, children }: { kind: SceneName; children: ReactNode }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [loaded, setLoaded] = useState(false);
  const [count, setCount] = useState(0);
  const turn = useRef(0);
  const started = useRef(-10000);
  const drag = useRef(0);
  const redraw = useRef<() => void>(() => {});
  const interactive = kind === 'gym' || kind === 'ride';

  useEffect(() => {
    const canvas = ref.current!;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    let shown = false,
      unavailable = false,
      closed = false,
      loading = false,
      frame = 0,
      last = 0,
      time = 0;
    let model: ReturnType<typeof makeScene> | undefined;
    function paint(now: number) {
      frame = 0;
      if (!model || !shown || unavailable || closed || document.hidden) return;
      if (!reduce.matches) frame = requestAnimationFrame(paint);
      if (last && now - last < 32 && frame) return;
      if (!reduce.matches) time += Math.min((now - last) / 1000, 0.05);
      last = now;
      const progress = reduce.matches ? 0 : Math.max(0, Math.min(1, (now - started.current) / 1400));
      model.draw(time, turn.current, progress, !reduce.matches);
    }
    const request = () => {
      if (!frame && !closed) frame = requestAnimationFrame(paint);
    };
    redraw.current = request;
    async function init() {
      if (loading || !window.WebGL2RenderingContext) return;
      loading = true;
      try {
        const { makeScene } = await import('./diorama');
        if (closed) return;
        model = makeScene(canvas, kind);
        model.resize();
        model.draw(0, turn.current, 0, false);
        setLoaded(true);
        request();
      } catch {
        model?.dispose();
        model = undefined; /* Leave the illustrated fallback in place. */
      }
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        shown = entry.isIntersecting;
        if (shown) {
          void init();
          request();
        }
      },
      { rootMargin: '100px' }
    );
    const size = new ResizeObserver(() => {
      if (!model || unavailable) return;
      model.resize();
      // Resizing a WebGL canvas clears it, even when animation is paused.
      model.draw(time, turn.current, 0, !reduce.matches);
    });
    const lost = () => {
      unavailable = true;
      setLoaded(false);
    };
    const restored = () => {
      unavailable = false;
      setLoaded(true);
      request();
    };
    canvas.addEventListener('webglcontextlost', lost);
    canvas.addEventListener('webglcontextrestored', restored);
    observer.observe(canvas);
    size.observe(canvas);
    reduce.addEventListener('change', request);
    document.addEventListener('visibilitychange', request);
    return () => {
      closed = true;
      observer.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
      reduce.removeEventListener('change', request);
      document.removeEventListener('visibilitychange', request);
      canvas.removeEventListener('webglcontextlost', lost);
      canvas.removeEventListener('webglcontextrestored', restored);
      model?.dispose();
    };
  }, [kind]);

  function rotate(amount: number) {
    turn.current += amount;
    redraw.current();
  }
  return (
    <div className={s.model} data-kind={kind} data-loaded={loaded}>
      <canvas
        ref={ref}
        aria-hidden="true"
        onPointerDown={(e) => {
          if (!interactive) return;
          e.currentTarget.setPointerCapture(e.pointerId);
          drag.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId) || !interactive) return;
          rotate((e.clientX - drag.current) * 0.016);
          drag.current = e.clientX;
        }}
      />
      {!loaded && <div className={s.fallback}>{children}</div>}
      {interactive && loaded && (
        <div
          role="group"
          aria-label={kind === 'gym' ? '3D gym controls' : '3D scooter controls'}
          className={s.modelControls}
        >
          <button aria-label="Rotate left" onClick={() => rotate(-Math.PI / 5)}>
            ↶
          </button>
          {kind === 'gym' ? (
            <button
              onClick={() => {
                if (performance.now() - started.current < 1400) return;
                started.current = performance.now();
                setCount((v) => v + 1);
                redraw.current();
              }}
            >
              Lift the bar <span aria-live="polite">{count ? '· ' + count : ''}</span>
            </button>
          ) : (
            <button
              onClick={() => {
                turn.current = 0;
                redraw.current();
              }}
            >
              Reset view
            </button>
          )}
          <button aria-label="Rotate right" onClick={() => rotate(Math.PI / 5)}>
            ↷
          </button>
        </div>
      )}
    </div>
  );
}

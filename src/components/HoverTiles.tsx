'use client';

import { useEffect } from 'react';

/**
 * Cursor-responsive tiles: cards in <main> lift and tilt subtly toward
 * the pointer with a soft blue ambient glow following it.
 * Pointer-fine devices only; respects prefers-reduced-motion.
 */
export default function HoverTiles() {
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const selector = 'main .editorial-card, main .glass';
    let active: HTMLElement | null = null;
    let raf = 0;

    const reset = (el: HTMLElement) => {
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
      el.classList.remove('tile-active');
    };

    const onMove = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest<HTMLElement>(selector);
      if (active && active !== el) reset(active);
      active = el;
      if (!el) return;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        el.style.setProperty('--mx', `${px * 100}%`);
        el.style.setProperty('--my', `${py * 100}%`);
        el.style.setProperty('--ry', `${(px - 0.5) * 4}deg`);
        el.style.setProperty('--rx', `${(0.5 - py) * 4}deg`);
        el.classList.add('tile-active');
      });
    };

    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (active) reset(active);
    };
  }, []);

  return null;
}

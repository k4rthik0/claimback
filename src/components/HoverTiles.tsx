'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Reactive tiles everywhere in <main>: lift with a blue sheen following
 * the pointer (fine pointers), and a sheen flash on touch. Tilt toward
 * the cursor is landing-page only — on tool/form pages it feels weird
 * while filling in details. Respects prefers-reduced-motion.
 */
export default function HoverTiles() {
  const pathname = usePathname();
  const tilt = pathname === '/';

  useEffect(() => {
    document.documentElement.classList.toggle('tile-tilt', tilt);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const selector = 'main .editorial-card, main .glass, main .glass-panel';
    let active: HTMLElement | null = null;
    let raf = 0;
    const timers = new Map<HTMLElement, ReturnType<typeof setTimeout>>();

    const reset = (el: HTMLElement) => {
      el.style.removeProperty('--rx');
      el.style.removeProperty('--ry');
      el.classList.remove('tile-active');
    };

    const onMove = (e: PointerEvent) => {
      if (!fine || e.pointerType !== 'mouse') return;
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
        if (tilt) {
          el.style.setProperty('--ry', `${(px - 0.5) * 3.5}deg`);
          el.style.setProperty('--rx', `${(0.5 - py) * 3.5}deg`);
        }
        el.classList.add('tile-active');
      });
    };

    const onDown = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      const el = (e.target as HTMLElement).closest<HTMLElement>(selector);
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      el.classList.add('tile-touched');
      clearTimeout(timers.get(el));
      timers.set(el, setTimeout(() => el.classList.remove('tile-touched'), 480));
    };

    const onLeave = () => {
      if (active) reset(active);
      active = null;
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerdown', onDown, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerdown', onDown);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      if (active) reset(active);
    };
  }, [tilt]);

  return null;
}

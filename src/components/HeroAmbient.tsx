'use client';

import { useEffect, useRef } from 'react';

/**
 * Calm alive hero backdrop: slow aurora waves, drifting clouds, floating
 * orbs, light ribbons, 4 faint sparkles, ~28s shimmer, weak cursor glow
 * with gentle parallax. Motion is CSS (globals.css); this component only
 * feeds pointer position into CSS vars on fine-pointer, motion-ok devices.
 */
export default function HeroAmbient() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const tick = () => {
      cx += (tx - cx) * 0.04;
      cy += (ty - cy) * 0.04;
      el.style.setProperty('--px', `${cx * 6}`);
      el.style.setProperty('--py', `${cy * 4}`);
      if (Math.abs(tx - cx) > 0.001 || Math.abs(ty - cy) > 0.001) raf = requestAnimationFrame(tick);
    };
    const onMove = (e: PointerEvent) => {
      const r = host.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      el.style.setProperty('--hx', `${px * 100}%`);
      el.style.setProperty('--hy', `${py * 100}%`);
      tx = px - 0.5;
      ty = py - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(tick);
    };
    host.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
    };
  }, []);

  return (
    <div ref={ref} className="hero-ambient" aria-hidden="true">
      <div className="hero-aurora" />
      <div className="hero-aurora hero-aurora-2" />
      <div className="hero-clouds hero-clouds-drift" />
      <svg className="hero-ribbons" viewBox="0 0 1200 700" preserveAspectRatio="none">
        <path d="M-40 470 C 260 360, 480 560, 760 430 S 1140 300, 1260 380" />
        <path d="M-40 540 C 300 440, 560 620, 840 500 S 1160 390, 1260 450" />
      </svg>
      <span className="hero-orb" style={{ width: 90, height: 90, top: '16%', right: '12%' }} />
      <span className="hero-orb" style={{ width: 54, height: 54, top: '38%', right: '30%', animationDuration: '38s' }} />
      <span className="hero-orb" style={{ width: 38, height: 38, top: '24%', left: '58%', animationDuration: '26s' }} />
      <span className="hero-spark" style={{ top: '20%', left: '64%' }} />
      <span className="hero-spark" style={{ top: '34%', right: '18%', animationDelay: '3s' }} />
      <span className="hero-spark" style={{ top: '14%', right: '38%', animationDelay: '6s' }} />
      <span className="hero-spark" style={{ top: '46%', left: '78%', animationDelay: '8s' }} />
      <div className="hero-shimmer" />
      <div className="hero-cursor-glow hero-parallax" />
    </div>
  );
}

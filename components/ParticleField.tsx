'use client';
import { useEffect, useRef } from 'react';

const GAP = 24;
const RADIUS = 110;

/* Dot grid that leans toward the cursor and springs back. Sits inside .st-hero-bg. */
export default function ParticleField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;
    const host = cv.parentElement as HTMLElement;
    host.classList.add('has-field');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = 0, h = 0, dpr = 1;
    let pts: { hx: number; hy: number; x: number; y: number; vx: number; vy: number }[] = [];
    const mouse = { x: -9999, y: -9999 };
    let raf = 0;
    let dotCol = 'rgba(255,255,255,0.12)';
    let hotCol = '#B6F36B';
    let light = false;
    let tick = 0;

    const readColours = () => {
      const cs = getComputedStyle(document.documentElement);
      dotCol = cs.getPropertyValue('--dot').trim() || dotCol;
      hotCol = cs.getPropertyValue('--acc').trim() || hotCol;
      light = document.documentElement.classList.contains('th-light');
      // paper swallows faint dots, so light mode draws them a little darker and larger
      if (light) dotCol = 'rgba(0, 0, 0, 0.15)';
    };

    const build = () => {
      const r = cv.getBoundingClientRect();
      w = r.width; h = r.height; dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = w * dpr; cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts = [];
      for (let y = GAP / 2; y < h; y += GAP) for (let x = GAP / 2; x < w; x += GAP) pts.push({ hx: x, hy: y, x, y, vx: 0, vy: 0 });
    };

    const draw = () => {
      if (tick++ % 60 === 0) readColours();
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        const dx = mouse.x - p.hx, dy = mouse.y - p.hy;
        const d = Math.hypot(dx, dy);
        let near = 0;
        if (d < RADIUS) {
          near = 1 - d / RADIUS;
          // pull toward the cursor, strongest at mid-range
          const f = near * near * 0.3;
          p.vx += (dx / (d || 1)) * f * 1.2;
          p.vy += (dy / (d || 1)) * f * 1.2;
        }
        p.vx += (p.hx - p.x) * 0.06; p.vy += (p.hy - p.y) * 0.06;
        p.vx *= 0.82; p.vy *= 0.82;
        p.x += p.vx; p.y += p.vy;
        const lit = near > 0.02;
        ctx.globalAlpha = lit ? (light ? 0.45 + near * 0.55 : 0.3 + near * 0.5) : 1;
        ctx.fillStyle = lit ? hotCol : dotCol;
        ctx.beginPath();
        ctx.arc(p.x, p.y, lit ? (light ? 1.2 + near * 1.3 : 1 + near * 0.9) : (light ? 1.1 : 1), 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };

    const move = (e: PointerEvent) => {
      const r = cv.getBoundingClientRect();
      mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
    };
    const leave = () => { mouse.x = mouse.y = -9999; };

    readColours(); build();
    const ro = new ResizeObserver(build);
    ro.observe(cv);
    if (still) { draw(); cancelAnimationFrame(raf); } else {
      window.addEventListener('pointermove', move, { passive: true });
      document.addEventListener('pointerleave', leave);
      raf = requestAnimationFrame(draw);
    }
    return () => {
      cancelAnimationFrame(raf); ro.disconnect();
      window.removeEventListener('pointermove', move); document.removeEventListener('pointerleave', leave);
      host.classList.remove('has-field');
    };
  }, []);

  return <canvas ref={ref} className="st-field" aria-hidden="true" />;
}

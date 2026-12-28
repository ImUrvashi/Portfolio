'use client';
import { useEffect, useRef, useState } from 'react';
import { GREETINGS, SPOTS, type Spot } from '@/lib/content';
import { SITE, safeHref } from '@/lib/site';
import { useGlobal, useReducedMotion } from '@/lib/hooks';

type Warp = { pointer(x: number, y: number): void; leave(): void; setReduced(b: boolean): void; dispose(): void };
type HeadWarpApi = { mount(c: HTMLCanvasElement, o: object): Warp };

export default function Hero() {
  const reduced = useReducedMotion();
  const [h, setH] = useState(0);
  const [hov, setHov] = useState(-1);
  const [gl, setGl] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  const warp = useRef<Warp | null>(null);
  const HeadWarp = useGlobal<HeadWarpApi>('HeadWarp');

  // hello → नमस्ते → hola
  useEffect(() => {
    if (reduced) return;
    const t = setInterval(() => setH((x) => (x + 1) % GREETINGS.length), 2400);
    return () => clearInterval(t);
  }, [reduced]);

  // her head follows the cursor (WebGL); falls back to the still picture
  useEffect(() => {
    if (!HeadWarp || !canvas.current) return;
    try {
      warp.current = HeadWarp.mount(canvas.current, {
        src: '/hero/desk-full.webp', mask: '/hero/headmask.png', reduced,
        onReady: () => setGl(true), onError: () => setGl(false),
      });
    } catch { warp.current = null; }
    const move = (e: PointerEvent) => warp.current?.pointer(e.clientX, e.clientY);
    const leave = () => warp.current?.leave();
    window.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', leave);
    return () => {
      window.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', leave);
      warp.current?.dispose(); warp.current = null;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [HeadWarp]);
  useEffect(() => { warp.current?.setReduced(reduced); }, [reduced]);

  const pol = hov >= 0 ? SPOTS[hov] : null;

  return (
    <section className="hero grid-bg" aria-label="Intro">
      <div className="hero-in">
        <div className="hero-text">
          <div className="hello" aria-live="off">&gt; {GREETINGS[h]}</div>
          <h1>Urvashi<br />Bansal<span className="acc">.</span></h1>
          <p className="hero-p">Curious first, engineer second. I want to <span className="it">understand</span> AI well enough to make it useful to everyone.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 }}>
            <a href={safeHref(SITE.cv)} className="btn-pri" download="Urvashi_Bansal_Resume.pdf">cv.pdf ↓</a>
          </div>
        </div>

        <div className="hero-art">
          <div className="art" onMouseLeave={() => setHov(-1)}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/hero/desk.webp" alt="" style={{ opacity: gl ? 0 : 1 }} />
            <canvas ref={canvas} role="img" aria-label="Pixel-art illustration of Urvashi in headphones at a dark desk with a laptop, code and neural-network screens, a boba tea and a sleeping cat. Her head turns toward your cursor." style={{ opacity: gl ? 1 : 0 }} />
            {SPOTS.map((s, i) => (
              <button key={s.tag} className="spot" aria-label={s.label}
                style={{ left: `${s.x}%`, top: `${s.y}%`, width: `${s.w}%`, height: `${s.h}%` }}
                onMouseEnter={() => setHov(i)} onFocus={() => setHov(i)} onBlur={() => setHov(-1)}
                onClick={() => setHov(hov === i ? -1 : i)}>
                {hov === i ? (<><span className="c tl" /><span className="c tr" /><span className="c bl" /><span className="c br" /></>) : <span className="pulse" />}
              </button>
            ))}
            {pol && (
              <div className="pol" style={{ left: `${pol.px}%`, top: `${pol.py}%`, width: `min(${pol.pw ?? 232}px, 46%)` }} key={pol.tag}>
                <div className="pol-h"><span className="acc">▸ {pol.tag}</span><span style={{ color: 'var(--mut2)' }}>{pol.addr}</span></div>
                <PolMedia s={pol} />
                <div className="pol-c">{pol.caption}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function PolMedia({ s }: { s: Spot }) {
  if (s.img) {
    const style = { aspectRatio: s.ratio };
    /* eslint-disable @next/next/no-img-element */
    return s.imgLight ? (
      <>
        <img className="pol-ph pol-img only-dark" src={s.img} alt={s.alt ?? ''} style={style} />
        <img className="pol-ph pol-img only-light" src={s.imgLight} alt="" style={style} />
      </>
    ) : (
      <img className="pol-ph pol-img" src={s.img} alt={s.alt ?? ''} style={style} />
    );
    /* eslint-enable @next/next/no-img-element */
  }
  if (s.grid) {
    return (
      <div className="pol-ph pol-grid" aria-label="github contribution graph for the last 20 weeks" role="img">
        {[...s.grid].map((l, i) => <i key={i} data-l={l} />)}
      </div>
    );
  }
  return null;
}

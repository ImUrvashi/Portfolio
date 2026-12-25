'use client';
import { useEffect, useRef, useState } from 'react';
import { JOBS } from '@/lib/content';
import { useReducedMotion } from '@/lib/hooks';

const n = JOBS.length;
const wrap = (d: number) => d - n * Math.round(d / n);

export default function Experience() {
  const reduced = useReducedMotion();
  const [ep, setEp] = useState(0);
  const [prev, setPrev] = useState(0);
  const [held, setHeld] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const acc = useRef(0);
  const lock = useRef(0);

  const turn = (d: number) => setEp((e) => { setPrev(e); return e + d; });

  // the list turns on its own; hovering pauses it
  useEffect(() => {
    if (held || reduced) return;
    const t = setInterval(() => turn(1), 2800);
    return () => clearInterval(t);
  }, [held, reduced]);

  // scrolling over the list turns it (needs a non-passive listener to stop the page scrolling)
  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const wheel = (e: WheelEvent) => {
      e.preventDefault();
      const now = Date.now();
      if (now < lock.current) return;
      acc.current += e.deltaY;
      if (Math.abs(acc.current) > 40) { turn(acc.current > 0 ? 1 : -1); acc.current = 0; lock.current = now + 500; }
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  const cur = JOBS[((ep % n) + n) % n];

  return (
    <section id="experience" className="section alt">
      <div className="wrap-1200">
        <div className="eyebrow">[02] experience</div>
        <div className="exp-grid">
          <div className="exp-intro">
            <h2 className="exp-h">Where I’ve<br /><span className="it acc">worked</span>.</h2>
            <p className="lede" style={{ marginTop: 20, maxWidth: 380, lineHeight: 1.7, fontSize: 16 }}>The list turns on its own. Hover to pause, scroll to turn it yourself, or click a role.</p>
          </div>
          <div className="exp-cardwrap" aria-live="polite">
            <div className="exp-card" key={cur.role} style={{ borderLeftColor: cur.colour }}>
              <div className="mono" style={{ fontSize: 12, color: cur.colour }}>{cur.when} · {cur.org}</div>
              <div className="exp-pts">{cur.points.map((p) => (<div key={p}><span style={{ color: cur.colour }}>→</span><span>{p}</span></div>))}</div>
              {cur.tech && <div className="mono exp-tech">{cur.tech}</div>}
              <div className="exp-metric">
                <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: '-0.03em', color: cur.colour }}>{cur.metric}</span>
                <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{cur.metricLabel}</span>
              </div>
            </div>
          </div>
          <div ref={box} className="drum-box" onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
            <div className="drum-band" />
            <div className="drum-bar" style={{ background: cur.colour }} />
            {JOBS.map((j, k) => {
              const d = wrap(k - ep), dp = wrap(k - prev), on = d === 0;
              return (
                <div key={j.role} className="drum" style={{ transform: `rotateX(${-d * 30}deg)`, opacity: on ? 1 : Math.abs(d) === 1 ? 0.55 : 0.3, transition: Math.abs(d - dp) > 1 ? 'none' : undefined }} aria-hidden={Math.abs(d) > 1}>
                  <button onClick={() => { setPrev(ep); setEp(ep + wrap(k - ep)); }} tabIndex={Math.abs(d) > 1 ? -1 : 0} aria-current={on}>
                    <div className="mono" style={{ display: 'flex', gap: 14, alignItems: 'baseline', fontSize: 13 }}><span style={{ color: on ? j.colour : 'var(--mut2)' }}>0{k + 1}</span><span style={{ color: 'var(--mut)' }}>{j.when}</span></div>
                    <div className="role" style={{ color: on ? 'var(--text)' : 'var(--mut)' }}>{j.role}</div>
                    <div style={{ fontSize: 16, color: 'var(--mut)', marginTop: 2 }}>{j.org}</div>
                  </button>
                </div>
              );
            })}
            <div className="drum-fade t" /><div className="drum-fade b" />
            <div className="drum-status">{held ? '❚❚ paused' : '↻ turning'}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

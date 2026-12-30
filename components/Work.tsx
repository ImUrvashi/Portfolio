'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { PROJECTS } from '@/lib/content';
import ThemedVideo from './ThemedVideo';
import SampleDemo from './SampleDemo';
import { SITE } from '@/lib/site';

const N = PROJECTS.length;

export default function Work() {
  const [wi, setWi] = useState(0);
  const hoverT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const sec = useRef<HTMLElement>(null);
  const acc = useRef(0);
  const lock = useRef(0);
  const i = ((wi % N) + N) % N;
  const cur = PROJECTS[i];

  // scrolling over the demo window steps through the projects
  useEffect(() => {
    const el = sec.current?.querySelector('.stage');
    if (!el) return;
    const wheel = (e: Event) => {
      const ev = e as WheelEvent; ev.preventDefault();
      const now = Date.now(); if (now < lock.current) return;
      acc.current += ev.deltaY;
      if (Math.abs(acc.current) > 60) { setWi((x) => x + (acc.current > 0 ? 1 : -1)); acc.current = 0; lock.current = now + 650; }
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => el.removeEventListener('wheel', wheel);
  }, []);

  const pick = (k: number) => { if (hoverT.current) clearTimeout(hoverT.current); setWi(k); };

  return (
    <section id="work" ref={sec} className="section">
      <div className="wrap">
        <div className="eyebrow">[03] work + projects</div>
        <h2 className="h2">Shipped, measured, <span className="it">explained.</span></h2>
        <div className="wk-grid">
          <div>
            <p className="wk-lede">{N} things I built. Each one is <span className="it" style={{ color: 'var(--text)' }}>shipped, measured</span> and explained.</p>
            {PROJECTS.map((p, k) => {
              const on = k === i;
              return (
                <div key={p.slug}>
                  <button className="wk-name" style={{ color: on ? 'var(--text)' : 'var(--vfaint)' }} aria-expanded={on}
                    onClick={() => pick(k)} onFocus={() => pick(k)}
                    onMouseEnter={() => { if (hoverT.current) clearTimeout(hoverT.current); hoverT.current = setTimeout(() => setWi(k), 220); }}
                    onMouseLeave={() => { if (hoverT.current) clearTimeout(hoverT.current); }}>{p.name}</button>
                  <div className="wk-open" style={{ gridTemplateRows: on ? '1fr' : '0fr' }}>
                    <div>
                      {on && (
                        <div className="wk-more">
                          <p>{p.line}</p>
                          <Link href={`/projects/${p.slug}`} className="wk-story">See the story <span style={{ color: p.colour }}>→</span></Link>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div>
            <div className="stage" style={{ background: `radial-gradient(circle at 15% 0%, color-mix(in srgb, ${cur.colour} 25%, transparent), transparent 55%), radial-gradient(circle at 100% 100%, color-mix(in srgb, ${cur.colour} 12%, transparent), transparent 50%), var(--surf4)` }}>
              <div className="win" key={cur.slug} style={{ animation: 'rise 320ms cubic-bezier(.2,.8,.2,1)' }}>
                <div className="win-bar"><i style={{ background: '#F2675B' }} /><i style={{ background: '#F2C14E' }} /><i style={{ background: '#5BC46B' }} /><span className="t">urvashi: {cur.name}</span><span style={{ width: 44 }} /></div>
                <div className="win-media">
                  {cur.video ? (
                    <ThemedVideo dark={cur.video} light={cur.videoLight} poster={cur.poster} posterLight={cur.posterLight} label={`${cur.name} demo`} />
                  ) : cur.sample ? (
                    <SampleDemo s={cur.sample} />
                  ) : (
                    <div className="kavach">
                      <div className="mono acc" style={{ fontSize: 12 }}>● LIVE CALL · HINGLISH</div>
                      <div className="q">“Your parcel is held by customs…”</div>
                      <div className="warn">⚠ scam risk 87 · warn now</div>
                    </div>
                  )}
                </div>
                <div className="win-foot">
                  <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{cur.kind} · {cur.year}</span>
                  <span><span style={{ fontSize: 24, fontWeight: 600, color: cur.colour }}>{cur.stat}</span> <span className="mono" style={{ fontSize: 11, color: 'var(--mut)' }}>{cur.statLabel}</span></span>
                </div>
              </div>
            </div>
            <div className="wk-dots">
              <span>{String(i + 1).padStart(2, '0')} / {String(N).padStart(2, '0')}</span>
              <span className="dots">{PROJECTS.map((p, k) => (<i key={p.slug} style={{ width: k === i ? 22 : 6, background: k === i ? cur.colour : 'var(--b2)' }} />))}</span>
            </div>
          </div>
        </div>
        <div className="mono" style={{ marginTop: 28, fontSize: 13, color: 'var(--mut)' }}>more on <a href={SITE.github} target="_blank" rel="noreferrer">github ↗</a></div>
      </div>
    </section>
  );
}

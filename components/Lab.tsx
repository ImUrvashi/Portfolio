'use client';
import { useCallback, useEffect, useState } from 'react';
import { LAB, LAB_KINDS, type LabEntry, type LabKind } from '@/lib/content';
import { useReducedMotion, useRoom } from '@/lib/hooks';

const KIND = Object.fromEntries(LAB_KINDS.map((k) => [k.k, k])) as Record<LabKind, (typeof LAB_KINDS)[number]>;
const N = LAB.length;
const pad = (x: number) => String(x).padStart(2, '0');

function Tile({ p, onRead }: { p: LabEntry; onRead: () => void }) {
  const k = KIND[p.k];
  return (
    <article className="tile">
      <div className="tile-top"><span className="tile-kind" style={{ color: k.colour }}>{k.label}</span><span style={{ color: 'var(--mut2)' }}>{p.date}</span></div>
      <h3>{p.title}</h3>
      <p>{p.line}</p>
      <div className="tile-foot"><span>{p.meta}</span><button className="pill rm" onClick={onRead}>read more →</button></div>
    </article>
  );
}

export default function Lab() {
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  const [sliding, setSliding] = useState(false);
  const [hold, setHold] = useState(false);
  const [room, setRoom] = useState<'closed' | 'all' | 'entry'>('closed');
  const [filter, setFilter] = useState<'all' | LabKind>('all');
  const [e, setE] = useState(0);
  const close = useCallback(() => setRoom('closed'), []);
  useRoom(room !== 'closed', close);

  // the tiles slide one step at a time: 1 2 3 → 2 3 4 → … → 8 1 2
  useEffect(() => {
    if (hold || reduced || room !== 'closed') return;
    let t2: ReturnType<typeof setTimeout>;
    const t = setInterval(() => { setSliding(true); t2 = setTimeout(() => { setSliding(false); setI((x) => x + 1); }, 680); }, 2600);
    return () => { clearInterval(t); clearTimeout(t2); };
  }, [hold, reduced, room]);

  useEffect(() => { document.querySelector('.room')?.scrollTo(0, 0); }, [room, e]);

  const open = (k: number) => { setE(k); setRoom('entry'); };
  const win = [0, 1, 2, 3].map((d) => (i + d) % N);
  const cur = LAB[e], nx = (e + 1) % N, ck = KIND[cur.k];

  return (
    <section id="lab" className="section alt">
      <div className="wrap-1200">
        <div className="eyebrow">[04] lab notebook</div>
        <h2 className="h2">Learning, <span className="it">out loud.</span></h2>
        <div className="row-between">
          <p className="lede">Not a blog. What I read, what I think, what I tried, and what I covered in videos. The latest three:</p>
          <button className="pill pri" onClick={() => setRoom('all')}>explore all {N} entries →</button>
        </div>
        <div style={{ marginTop: 34 }} onMouseEnter={() => setHold(true)} onMouseLeave={() => setHold(false)} onFocus={() => setHold(true)} onBlur={() => setHold(false)}>
          <div style={{ overflow: 'hidden', margin: '-6px -6px 0', padding: '6px 6px 8px' }}>
            <div className="lb-track" style={{ transform: sliding ? 'translateX(calc(-1 * var(--lbstep)))' : 'none', transition: sliding ? 'transform 680ms cubic-bezier(.65,.05,.25,1)' : 'none' }}>
              {win.map((k, d) => (<div key={`${k}-${d}`} style={{ flex: '0 0 var(--lbw)', display: 'flex' }} aria-hidden={d > 2}><div style={{ width: '100%' }}><Tile p={LAB[k]} onRead={() => open(k)} /></div></div>))}
            </div>
          </div>
          <div className="lb-status">
            <span style={{ color: 'var(--sec)' }}>{pad((i % N) + 1)} / {pad(N)}</span>
            <span className="dots" style={{ gap: 5 }}>{LAB.map((p, k) => (<i key={k} style={{ width: k === i % N ? 20 : 6, background: k === i % N ? 'var(--acc)' : 'var(--b2)', transition: 'width 400ms, background 400ms' }} />))}</span>
            <span>{hold ? 'paused' : 'turning · hover to pause'}</span>
          </div>
        </div>
      </div>

      {room !== 'closed' && (
        <div className="room" role="dialog" aria-modal="true" aria-label="Lab notebook">
          <div className="room-bar">
            <span className="crumb">urvashi / lab notebook / <b>{room === 'entry' ? `all entries / ${cur.title}` : 'all entries'}</b></span>
            <button className="pill" onClick={close} aria-label="Close" autoFocus>close ✕</button>
          </div>
          <div className="room-body">
            {room === 'all' ? (
              <div className="fadein">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18 }}>
                  <div><div className="eyebrow" style={{ fontSize: 12 }}>lab notebook · {N} entries</div><div className="room-h">Everything, <span className="it acc">out loud.</span></div></div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {[{ k: 'all' as const, label: 'all', colour: 'var(--text)' }, ...LAB_KINDS].map((t) => {
                      const on = filter === t.k;
                      return <button key={t.k} className="pill" onClick={() => setFilter(t.k)} aria-pressed={on} style={on ? { background: t.colour, borderColor: t.colour, color: 'var(--chipfg)' } : undefined}>{t.label}</button>;
                    })}
                  </div>
                </div>
                <div className="cards3">
                  {LAB.map((p, k) => (filter === 'all' || p.k === filter) && <Tile key={k} p={p} onRead={() => open(k)} />)}
                </div>
              </div>
            ) : (
              <div className="fadein" style={{ maxWidth: 1120, margin: '0 auto' }} key={e}>
                <button className="pill" onClick={() => setRoom('all')}>← all entries</button>
                <div className="entry-top">
                  <div>
                    <div className="mono" style={{ fontSize: 12, letterSpacing: '0.1em', textTransform: 'uppercase', color: ck.colour }}>{ck.label} · {pad(e + 1)}</div>
                    <h1 className="entry-h">{cur.title}</h1>
                    <p style={{ fontSize: 18, lineHeight: 1.6, color: 'var(--mut0)', margin: '20px 0 0', maxWidth: 560 }}>{cur.line}</p>
                    <div className="entry-facts">
                      <span>kind<span>{ck.label}</span></span><span>topic<span>{cur.topic}</span></span><span>read<span>{cur.meta}</span></span><span>written<span>{cur.date}</span></span>
                    </div>
                  </div>
                  <div className="entry-fig" style={{ background: `radial-gradient(circle at 30% 20%, ${ck.glow}, transparent 60%), var(--surf4)` }}>{cur.k === 'video' ? `▶ the reel · ${cur.meta}` : 'hero picture: a chart, screenshot or sketch'}</div>
                </div>
                <div className="entry-row" style={{ marginTop: 80 }}><h2>The question.</h2><p>{cur.question ?? '[What made you look into this, in two or three lines.]'}</p></div>
                <div className="entry-row"><h2>What I found.</h2><p>{cur.body ?? '[The body of the entry: what you read, ran or watched, and what happened.]'}</p></div>
                <div style={{ marginTop: 70, paddingTop: 30, borderTop: '1px solid var(--b1)' }}>
                  <div className="mono" style={{ fontSize: 11, color: 'var(--mut2)' }}>what I learnt</div>
                  <div className="learnt">“{cur.learnt}”</div>
                </div>
                <div className="entry-end">
                  <button className="pill" onClick={() => setRoom('all')}>← all entries</button>
                  <button className="link-btn" onClick={() => setE(nx)}><span className="mono" style={{ fontSize: 11, color: 'var(--mut2)' }}>next entry</span><span className="u">{LAB[nx].title} →</span></button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

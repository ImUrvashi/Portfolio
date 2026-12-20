'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { COLLECTION, COLLECTION_EXTRA, POEM, type Artwork } from '@/lib/content';
import { useGlobal, useRoom } from '@/lib/hooks';

type JigsawGame = { setPieces(n: number): void; setArt(a: string): void; newCut(): void; hint(on: boolean): void; reset(): void; destroy(): void };
type JigsawApi = {
  mount(el: HTMLElement, o: { art: string; pieces: number; stamp: boolean; onProgress(p: number, t: number): void; onDone(s: number): void }): JigsawGame;
  paint(c: HTMLCanvasElement, art: string): void;
};

const SIZES = [6, 12, 24, 48];
const SIZE_LABEL = ['quick', 'easy', 'a coffee', 'a slow one'];
const TABS = ['all', 'paintings', 'sketches', 'poems'] as const;
const CAT: Record<Artwork['kind'], (typeof TABS)[number]> = { painting: 'paintings', sketch: 'sketches', poem: 'poems' };
const PAINTINGS = COLLECTION.filter((w) => w.kind === 'painting');

function Thumb({ art, api }: { art: string; api: JigsawApi | null }) {
  const c = useRef<HTMLCanvasElement>(null);
  useEffect(() => { if (api && c.current) api.paint(c.current, art); }, [api, art]);
  return <div className="frame"><canvas ref={c} role="img" aria-label="painting" /></div>;
}

export default function Life() {
  const api = useGlobal<JigsawApi>('Jigsaw');
  const [stage, setStage] = useState<'closed' | 'coll' | 'setup' | 'play'>('closed');
  const [tab, setTab] = useState<(typeof TABS)[number]>('all');
  const [a, setA] = useState(0);
  const [n, setN] = useState(12);
  const [hint, setHint] = useState(false);
  const [prog, setProg] = useState({ placed: 0, total: 12 });
  const [done, setDone] = useState<number | null>(null);
  const [themeTick, setThemeTick] = useState(0);
  const board = useRef<HTMLDivElement>(null);
  const game = useRef<JigsawGame | null>(null);
  const close = useCallback(() => setStage('closed'), []);
  useRoom(stage !== 'closed', close);

  useEffect(() => {
    const f = () => setThemeTick((t) => t + 1);
    window.addEventListener('themechange', f);
    return () => window.removeEventListener('themechange', f);
  }, []);

  // start the jigsaw when the play screen opens (and again if the theme changes)
  useEffect(() => {
    if (stage !== 'play' || !api || !board.current) return;
    setDone(null); setHint(false);
    game.current = api.mount(board.current, {
      art: PAINTINGS[a].art!, pieces: n, stamp: true,
      onProgress: (p, t) => setProg({ placed: p, total: t }),
      onDone: (s) => setDone(s),
    });
    return () => { game.current?.destroy(); game.current = null; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, api, themeTick]);

  useEffect(() => { document.querySelector('.room')?.scrollTo(0, 0); }, [stage]);

  const cur = PAINTINGS[a];
  const setPieces = (m: number) => { setN(m); game.current?.setPieces(m); };
  const fmt = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s} s`);
  const crumb = stage === 'coll' ? 'the collection' : stage === 'setup' ? `the collection / ${cur.title}` : `the collection / ${cur.title} / jigsaw`;

  return (
    <section id="life" className="section">
      <div className="wrap">
        <div className="eyebrow">[05] off the clock</div>
        <h2 className="h2">Life beyond <span className="it">computers.</span></h2>
        <div className="row-between" style={{ alignItems: 'center' }}>
          <p className="lede">Paintings, sketches and a few poems. The slow stuff.</p>
          <button className="pill" onClick={() => setStage('coll')}>explore the collection →</button>
        </div>
        <div className="life-grid">
          <div className="ph-box life-big">a painting · large, unframed</div>
          <div className="life-poem">
            <p>{POEM.lines}</p>
            <div className="mono" style={{ fontSize: 12, color: 'var(--mut2)' }}>POEM · {POEM.title} · {POEM.year}</div>
          </div>
          <div className="ph-box life-sketch">a sketch</div>
          <button className="life-xp" onClick={() => setStage('coll')}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>+ {COLLECTION.length + COLLECTION_EXTRA - 3} more</span>
            <span><span style={{ display: 'block', fontSize: 17, lineHeight: 1.25 }}>Explore the collection</span><span className="mono acc" style={{ display: 'block', fontSize: 11, marginTop: 8 }}>play as a jigsaw →</span></span>
          </button>
        </div>
      </div>

      {stage !== 'closed' && (
        <div className="room" role="dialog" aria-modal="true" aria-label="The collection">
          <div className="room-bar">
            <span className="crumb">urvashi / life beyond / <b>{crumb}</b></span>
            <button className="pill" onClick={close} aria-label="Close the collection" autoFocus>close ✕</button>
          </div>
          <div className="room-body" style={{ maxWidth: 1280 }}>
            {stage === 'coll' && (
              <div className="fadein">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18 }}>
                  <div><div className="eyebrow" style={{ fontSize: 12 }}>the collection · {COLLECTION.length + COLLECTION_EXTRA} pieces of work</div><div className="serif" style={{ fontSize: 'clamp(38px, 4.6vw, 60px)', lineHeight: 1, marginTop: 10 }}>Things I made <span className="it acc">by hand.</span></div></div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{TABS.map((t) => <button key={t} className={`pill${tab === t ? ' on' : ''}`} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
                </div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--mut2)', marginTop: 16 }}>paintings marked ▦ can be played as a jigsaw</div>
                <div className="coll-grid">
                  {COLLECTION.map((w, k) => (tab === 'all' || CAT[w.kind] === tab) && (
                    w.kind === 'painting' ? (
                      <button key={k} className="piece" onClick={() => { setA(PAINTINGS.indexOf(w)); setStage('setup'); }}>
                        <Thumb art={w.art!} api={api} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}><div><div style={{ fontSize: 15 }}>{w.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut2)', marginTop: 3 }}>{w.medium} · {w.year}</div></div><span className="jtag">▦ jigsaw</span></div>
                      </button>
                    ) : (
                      <div key={k} className="piece static">
                        {w.kind === 'poem' ? <div className="poem-card">[a few lines of a poem<br />you wrote go here]</div> : <div className="ph-box" style={{ aspectRatio: '4 / 3.1', borderRadius: 6 }}>a sketch</div>}
                        <div><div style={{ fontSize: 15 }}>{w.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut2)', marginTop: 3 }}>{w.medium} · {w.year}</div></div>
                      </div>
                    )
                  ))}
                </div>
              </div>
            )}

            {stage === 'setup' && (
              <div className="fadein">
                <button className="pill" onClick={() => setStage('coll')}>← the collection</button>
                <div className="setup">
                  <Thumb art={cur.art!} api={api} />
                  <div>
                    <div className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{cur.medium} · {cur.year}</div>
                    <div className="serif" style={{ fontSize: 'clamp(36px, 4vw, 54px)', lineHeight: 1.02, marginTop: 10 }}>{cur.title}</div>
                    <p className="lede" style={{ fontSize: 16, marginTop: 14, maxWidth: 420 }}>{cur.about}</p>
                    <div className="mono" style={{ fontSize: 12, color: 'var(--sec)', marginTop: 34 }}>how many pieces?</div>
                    <div className="n-opts">{SIZES.map((m, k) => <button key={m} className={`n-opt${m === n ? ' on' : ''}`} aria-pressed={m === n} onClick={() => setN(m)}><span className="n">{m}</span><span className="l">{SIZE_LABEL[k]}</span></button>)}</div>
                    <button className="cut" onClick={() => setStage('play')}>Cut it into {n} pieces →</button>
                  </div>
                </div>
              </div>
            )}

            {stage === 'play' && (
              <div className="fadein">
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                  <button className="pill" onClick={() => setStage('coll')}>← the collection</button>
                  <span className="serif" style={{ fontSize: 24 }}>{cur.title}</span>
                </div>
                <div className="jig-bar">
                  <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>pieces</span>
                  <span className="stepper">
                    <button className="pill" aria-label="Fewer pieces" onClick={() => setPieces(SIZES[Math.max(0, SIZES.indexOf(n) - 1)])}>−</button>
                    <span className="mono" style={{ fontSize: 13, minWidth: 24, textAlign: 'center' }}>{n}</span>
                    <button className="pill" aria-label="More pieces" onClick={() => setPieces(SIZES[Math.min(SIZES.length - 1, SIZES.indexOf(n) + 1)])}>+</button>
                  </span>
                  <button className="pill" onClick={() => game.current?.newCut()}>new cut</button>
                  <button className={`pill${hint ? ' on' : ''}`} onClick={() => { game.current?.hint(!hint); setHint(!hint); }}>{hint ? 'hide hint' : 'hint'}</button>
                  <button className="pill" onClick={() => game.current?.reset()}>reset</button>
                  <span style={{ flex: 1 }} />
                  <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{prog.placed} / {prog.total || n} placed</span>
                </div>
                <div style={{ position: 'relative', marginTop: 14 }}>
                  <div ref={board} className="jig" aria-label="Jigsaw board: drag the pieces into the frame" />
                  {done !== null && (
                    <div className="done">
                      <div><div className="serif" style={{ fontSize: 22, lineHeight: 1.1 }}>{cur.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut)', marginTop: 4 }}>{cur.year} · put back together in {fmt(done)}</div></div>
                      <button className="pill" onClick={() => { setDone(null); game.current?.newCut(); }}>play again</button>
                      <button className="pill pri" onClick={() => { const b = (a + 1) % PAINTINGS.length; setA(b); setDone(null); game.current?.setArt(PAINTINGS[b].art!); }}>next painting →</button>
                    </div>
                  )}
                </div>
                <p className="mono touch-note" style={{ fontSize: 11, color: 'var(--mut2)', marginTop: 12 }}>tip: fewer pieces are easier on a phone</p>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

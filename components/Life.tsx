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
const POEMS = COLLECTION.filter((w) => w.kind === 'poem');
// 'all' view: paintings on top, then sketch, poem, poem, sketch
const SKETCHES = COLLECTION.filter((w) => w.kind === 'sketch');
const ALL_ORDER = [...PAINTINGS, SKETCHES[0], ...COLLECTION.filter((w) => w.kind === 'poem'), ...SKETCHES.slice(1)].filter(Boolean);
const SKETCH = COLLECTION.find((w) => w.art === '/art/profile-him.webp')!;

const meta = (w: Artwork) => [w.medium, w.year].filter(Boolean).join(' · ');

function Thumb({ w, fit }: { w: Artwork; fit?: boolean }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <div className={`frame${fit ? ' is-fit' : ''}`}><img src={w.art} alt={`${w.title}, ${w.medium}`} loading="lazy" /></div>;
}

export default function Life() {
  const api = useGlobal<JigsawApi>('Jigsaw');
  const [stage, setStage] = useState<'closed' | 'coll' | 'setup' | 'play' | 'poem' | 'sketch'>('closed');
  const [si, setSi] = useState(0);
  const [pi, setPi] = useState(0);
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

  useEffect(() => { document.querySelector('.room')?.scrollTo(0, 0); }, [stage, pi, si]);

  const cur = PAINTINGS[a];
  const setPieces = (m: number) => { setN(m); game.current?.setPieces(m); };
  const fmt = (s: number) => (s >= 60 ? `${Math.floor(s / 60)} min ${s % 60} s` : `${s} s`);
  const crumb = stage === 'coll' ? 'the collection' : stage === 'sketch' ? `the collection / ${SKETCHES[si].title}` : stage === 'poem' ? `the collection / ${POEMS[pi].title}` : stage === 'setup' ? `the collection / ${cur.title}` : `the collection / ${cur.title} / jigsaw`;

  const nav = (back: boolean, extra?: React.ReactNode) => (
    <div className="room-nav">
      <div className="room-nav-l">
        {back && <button className="pill" onClick={() => setStage('coll')}>← the collection</button>}
        {extra}
      </div>
      <button className="pill" onClick={close} aria-label="Close the collection" autoFocus={!back}>close ✕</button>
    </div>
  );

  return (
    <section id="life" className="section">
      <div className="wrap">
        <div className="eyebrow">[04] off the clock</div>
        <h2 className="h2">Life beyond <span className="it">computers.</span></h2>
        <div className="row-between" style={{ alignItems: 'center' }}>
          <p className="lede">Paintings, sketches and a few poems. The slow stuff.</p>
          <button className="pill" onClick={() => setStage('coll')}>explore the collection →</button>
        </div>
        <div className="life-grid">
          <div className="life-big life-pair">
            {PAINTINGS.slice(0, 2).map((w, k) => (
              <button key={w.title} className="life-art" onClick={() => { setA(k); setStage('setup'); }} aria-label={`${w.title}, play as a jigsaw`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={w.art} alt="" />
                <span className="life-cap mono">{w.title}</span>
              </button>
            ))}
          </div>
          <button className="life-poem" onClick={() => { setPi(0); setStage('poem'); }} aria-label={`Read the poem ${POEM.title}`}>
            <p>{POEM.lines}</p>
            <div className="mono" style={{ fontSize: 12, color: 'var(--mut2)' }}>POEM · {POEM.title} · <span className="acc">read it all →</span></div>
          </button>
          <button className="life-sketch life-art is-sketch" onClick={() => { setSi(SKETCHES.indexOf(SKETCH)); setStage('sketch'); }} aria-label={`View the sketch ${SKETCH.title}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={SKETCH.art} alt="" />
          </button>
          <button className="life-xp" onClick={() => setStage('coll')}>
            <span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>+ {COLLECTION.length + COLLECTION_EXTRA - 4} more</span>
            <span><span style={{ display: 'block', fontSize: 17, lineHeight: 1.25 }}>Explore the collection</span><span className="mono acc" style={{ display: 'block', fontSize: 11, marginTop: 8 }}>play as a jigsaw →</span></span>
          </button>
        </div>
      </div>

      {stage !== 'closed' && (
        <div className="room" role="dialog" aria-modal="true" aria-label="The collection">
          <div className="room-bar">
            <span className="crumb">urvashi / life beyond / <b>{crumb}</b></span>
          </div>
          <div className="room-body" style={{ maxWidth: 1280 }}>
            {stage === 'coll' && (
              <div className="fadein">
                {nav(false)}
                <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 18 }}>
                  <div><div className="eyebrow" style={{ fontSize: 12 }}>the collection · {COLLECTION.length + COLLECTION_EXTRA} pieces of work</div><div className="serif" style={{ fontSize: 'clamp(38px, 4.6vw, 60px)', lineHeight: 1, marginTop: 10 }}>Things I made <span className="it acc">by hand.</span></div></div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>{TABS.map((t) => <button key={t} className={`pill${tab === t ? ' on' : ''}`} aria-pressed={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
                </div>
                <div className="mono" style={{ fontSize: 12, color: 'var(--mut2)', marginTop: 16 }}>paintings marked ▦ can be played as a jigsaw</div>
                <div className={`coll-grid${tab === 'all' ? ' is-all' : ''}`}>
                  {(tab === 'all' ? ALL_ORDER : COLLECTION.filter((w) => CAT[w.kind] === tab)).map((w, k) => (
                    w.kind === 'painting' ? (
                      <button key={k} className="piece k-painting" onClick={() => { setA(PAINTINGS.indexOf(w)); setStage('setup'); }}>
                        <Thumb w={w} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}><div><div style={{ fontSize: 15 }}>{w.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut2)', marginTop: 3 }}>{meta(w)}</div></div><span className="jtag">▦ jigsaw</span></div>
                      </button>
                    ) : w.kind === 'poem' ? (
                      <button key={k} className="piece k-small" onClick={() => { setPi(POEMS.indexOf(w)); setStage('poem'); }}>
                        <div className={`poem-card${w.lang === 'hi' ? ' is-hi' : ''}`} lang={w.lang}>{w.lines!.split('\n').slice(0, 7).join('\n')}…</div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}><div><div style={{ fontSize: 15 }} lang={w.lang}>{w.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut2)', marginTop: 3 }}>{meta(w)}</div></div><span className="jtag">read →</span></div>
                      </button>
                    ) : (
                      <button key={k} className="piece k-small" onClick={() => { setSi(SKETCHES.indexOf(w)); setStage('sketch'); }}>
                        <Thumb w={w} />
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 10 }}><div><div style={{ fontSize: 15 }}>{w.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut2)', marginTop: 3 }}>{meta(w)}</div></div><span className="jtag">view →</span></div>
                      </button>
                    )
                  ))}
                </div>
              </div>
            )}

            {stage === 'sketch' && (
              <div className="fadein">
                {nav(true, SKETCHES.length > 1 && <button className="pill" onClick={() => setSi((si + 1) % SKETCHES.length)}>next sketch →</button>)}
                <figure className="sketch-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={SKETCHES[si].art} alt={`${SKETCHES[si].title}, ${SKETCHES[si].medium}`} />
                  <figcaption><span className="serif">{SKETCHES[si].title}</span><span className="mono">{meta(SKETCHES[si])}</span></figcaption>
                </figure>
              </div>
            )}

            {stage === 'poem' && (
              <div className="fadein">
                {nav(true)}
                <article className={`poem-full${POEMS[pi].lang === 'hi' ? ' is-hi' : ''}`} lang={POEMS[pi].lang}>
                  <div className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{meta(POEMS[pi])}</div>
                  <h3 className="serif">{POEMS[pi].title}</h3>
                  <p>{POEMS[pi].lines}</p>
                  <div className="poem-sign">{POEMS[pi].lang === 'hi' ? '- उर्वशी बंसल' : '- Urvashi Bansal'}</div>
                  {POEMS.length > 1 && <button className="pill" onClick={() => setPi((pi + 1) % POEMS.length)}>next poem →</button>}
                </article>
              </div>
            )}

            {stage === 'setup' && (
              <div className="fadein">
                {nav(true)}
                <div className="setup">
                  <Thumb w={cur} fit />
                  <div>
                    <div className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{meta(cur)}</div>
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
                {nav(true)}
                <div className="serif" style={{ fontSize: 28, lineHeight: 1.1, margin: '-6px 0 16px' }}>{cur.title}</div>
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
                      <div><div className="serif" style={{ fontSize: 22, lineHeight: 1.1 }}>{cur.title}</div><div className="mono" style={{ fontSize: 11, color: 'var(--mut)', marginTop: 4 }}>put back together in {fmt(done)}</div></div>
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

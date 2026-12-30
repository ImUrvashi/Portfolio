import Link from 'next/link';
import type { Project } from '@/lib/content';
import { PROJECTS } from '@/lib/content';
import { ThemeToggle } from './Nav';
import ThemedVideo from './ThemedVideo';
import SampleDemo from './SampleDemo';

export function DemoWindow({ p, host }: { p: Project; host: string }) {
  return (
    <div className="win">
      <div className="win-bar"><i style={{ background: 'var(--red)' }} /><i style={{ background: '#F2C14E' }} /><i style={{ background: '#5BC46B' }} /><span className="t">{host}</span><span style={{ width: 44 }} /></div>
      <div className="win-media" style={{ aspectRatio: '16 / 9', borderBottom: '1px solid var(--b1)' }}>
        {p.video ? <ThemedVideo dark={p.video} light={p.videoLight} poster={p.poster} posterLight={p.posterLight} label={`${p.name} demo`} /> : p.sample ? <SampleDemo s={p.sample} /> : (
          <div className="kavach"><div className="mono acc" style={{ fontSize: 12 }}>● LIVE CALL · HINGLISH</div><div className="q">“Your parcel is held by customs…”</div><div className="warn">⚠ scam risk 87 · warn now</div></div>
        )}
      </div>
      <div className="lbl" style={{ padding: '12px 16px' }}>{p.kind} · {p.stat} {p.statLabel}</div>
    </div>
  );
}

export function NextProject({ slug }: { slug: string }) {
  const i = PROJECTS.findIndex((p) => p.slug === slug);
  const nx = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <div style={{ maxWidth: 1200, margin: 'clamp(64px, 8vw, 110px) auto 0', paddingTop: 22, borderTop: '1px solid var(--b1)', display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'space-between', alignItems: 'baseline' }}>
      <Link href="/#work" className="lbl" style={{ textDecoration: 'none' }}>← all projects</Link>
      <Link href={`/projects/${nx.slug}`} style={{ display: 'inline-flex', alignItems: 'baseline', gap: 14, textDecoration: 'none', color: 'var(--text)' }}>
        <span className="lbl">next project</span>
        <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.02em', borderBottom: '1px solid var(--acc)', paddingBottom: 2 }}>{nx.name} →</span>
      </Link>
    </div>
  );
}

export function StoryBar({ p }: { p: Project }) {
  const i = PROJECTS.findIndex((x) => x.slug === p.slug);
  return (
    <div className="room-bar story-bar" style={{ position: 'sticky', top: 0, zIndex: 40 }}>
      <Link href="/#work" className="pill" style={{ border: 'none', paddingLeft: 0 }}>← all projects</Link>
      <span className="crumb">urvashi / projects / <b>{p.slug}</b></span>
      <span style={{ display: 'flex', alignItems: 'center', gap: 12 }}><span className="mono" style={{ fontSize: 12, color: 'var(--mut)' }}>{String(i + 1).padStart(2, '0')} / {String(PROJECTS.length).padStart(2, '0')}</span><ThemeToggle /></span>
    </div>
  );
}

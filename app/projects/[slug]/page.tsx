import ParticleField from '@/components/ParticleField';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/lib/content';
import FraudStory from '@/components/FraudStory';
import OpenVLAStory from '@/components/OpenVLAStory';
import LearnGradStory from '@/components/LearnGradStory';
import SLMStory from '@/components/SLMStory';
import BhashaStory from '@/components/BhashaStory';
import { DemoWindow, NextProject, StoryBar } from '@/components/StoryParts';

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  return p ? { title: p.name, description: p.line, openGraph: { images: p.poster ? [p.poster] : ['/hero/desk.webp'] } } : {};
}

// Projects with a full story written. Add a slug here (and a component) when you write the next one.
const FULL_STORY: Record<string, () => React.ReactNode> = { 'fraud-detection': () => <FraudStory />, openvla: () => <OpenVLAStory />, learngrad: () => <LearnGradStory />, slm: () => <SLMStory />, bhashameet: () => <BhashaStory /> };

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = PROJECTS.find((x) => x.slug === slug);
  if (!p) notFound();
  const story = FULL_STORY[slug];
  const host = p.live ? new URL(p.live).host : p.repo ? p.repo.replace('https://', '') : `urvashi: ${p.name}`;

  return (
    <>
      <StoryBar p={p} />
      <main id="main">
        {story ? story() : (
          <>
            <div style={{ position: 'relative' }}>
              <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>
              <div className="st-row">
                <div className="st-pic"><div className="st-layer"><div className="st-cover"><DemoWindow p={p} host={host} /></div></div></div>
                <section className="st-ch" style={{ paddingTop: 'clamp(48px, 10vw, 160px)' }}>
                  <div className="eyebrow">{p.kind} · {p.year}</div>
                  <h1>{p.name}</h1>
                  <p className="intro">{p.line}</p>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 }}>
                    {p.live && <a href={p.live} className="btn-solid" target="_blank" rel="noreferrer">Open the live app ↗</a>}
                    {p.repo && <a href={p.repo} className={p.live ? 'btn-out' : 'btn-solid'} target="_blank" rel="noreferrer">GitHub ↗</a>}
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 30 }}>{p.tags.map((t) => <span key={t} className="chip">{t}</span>)}</div>
                  <div style={{ marginTop: 40, paddingTop: 16, borderTop: '1px solid var(--b1)' }}><div className="lbl">result</div><div style={{ marginTop: 6 }}><b style={{ color: p.colour, fontSize: 22 }}>{p.stat}</b> <span style={{ color: 'var(--mut)' }}>{p.statLabel}</span></div></div>
                  <p className="lbl" style={{ marginTop: 56 }}>The full story (problem → approach → what broke → results → what I learnt) is coming soon.</p>
                </section>
              </div>
            </div>
            <section style={{ padding: '0 var(--pad) 80px' }}><NextProject slug={p.slug} /></section>
          </>
        )}
      </main>
    </>
  );
}

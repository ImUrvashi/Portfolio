'use client';
import { useState } from 'react';
import { SITE, mailto, safeHref } from '@/lib/site';

export default function Connect() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(SITE.email); } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <section id="connect" className="connect grid-bg">
      <div style={{ maxWidth: 1280, margin: '0 auto' }}>
        <div className="eyebrow">connect</div>
        <h2>Let’s talk.</h2>
        <p className="lede">I’m open to AI/ML engineering roles and research collaborations. The quickest way to reach me is email.</p>
        <div className="cn-row">
          <a href={mailto()} className="cn-btn cn-pri">Email me →</a>
          <button onClick={copy} className={`cn-btn${copied ? ' copied' : ''}`} aria-live="polite">{copied ? 'copied ✓' : 'copy email'}</button>
          <span className="mono" style={{ fontSize: 13, color: 'var(--mut)', marginLeft: 6 }}>{SITE.email}</span>
        </div>
        <div className="cn-links">
          <a href={safeHref(SITE.linkedin)} className="cn-link" target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a href={SITE.github} className="cn-link" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href={safeHref(SITE.cv)} className="cn-link" download="Urvashi_Bansal_Resume.pdf">Resume (PDF) ↓</a>
        </div>
      </div>
      <footer className="foot"><span>© 2026 urvashi bansal</span><span>built from scratch · v2</span></footer>
    </section>
  );
}

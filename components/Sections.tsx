// Static sections: skills strip and about
import { SKILLS, EDUCATION, WINS, THESIS } from '@/lib/content';

export function Ticker() {
  const row = SKILLS.map((s) => (<span key={s}>{s}<b>◆</b></span>));
  return (
    <div className="ticker" role="region" aria-label="Skills">
      <p className="sr-only">Skills: {SKILLS.join(', ')}</p>
      <div className="tick" aria-hidden="true"><span>{row}</span><span>{row}</span></div>
    </div>
  );
}

const Laurel = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" style={{ flex: 'none' }} aria-hidden="true"><path d="M7 19c-3-2-4.5-5.5-4-9M17 19c3-2 4.5-5.5 4-9" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" /><path d="M4.2 14.5l2.3-.6M3.3 11l2.2.2M5.8 17.3l2-1.2M19.8 14.5l-2.3-.6M20.7 11l-2.2.2M18.2 17.3l-2-1.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" /><circle cx="12" cy="10" r="3.2" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
);

export function About() {
  return (
    <section id="about" className="section" style={{ borderTop: 0 }}>
      <div className="wrap">
        <div className="eyebrow">[01] about me</div>
        <h2 className="h2">Studying AI, <span className="it acc">researching flight.</span></h2>
        <div className="about-grid">
          <p className="about-intro">I’m doing my M.Tech in AI at IISc Bangalore. Before AI, I studied IT, led teams and managed a product, so I build things people can actually use.</p>
          <div className="about-edu">
            {EDUCATION.map((e) => (
              <div className="r5" key={e.degree}>
                <span className="y">{e.years}</span>
                <div><div className="d">{e.degree}</div><div className="w">{e.where}</div></div>
                <span className="n" style={{ color: e.thesis ? 'var(--amber)' : 'var(--sec2)' }}>{e.note}</span>
              </div>
            ))}
          </div>
          <div className="about-thesis">
            <div className="mono" style={{ fontSize: 12, color: 'var(--amber)' }}>thesis · in progress</div>
            <p>{THESIS}</p>
          </div>
          <div className="about-wins">
            {WINS.map((w) => (
              <div className="r5 aw" key={w.what} style={{ alignItems: 'center' }}>
                <span style={{ color: w.colour, display: 'flex' }}><Laurel /></span>
                <span style={{ fontSize: 16 }}><b style={{ fontWeight: 600, color: w.colour }}>{w.big}</b> · {w.what}</span>
                <a className="cert" href={w.certificate} target={w.certificate === '#' ? undefined : '_blank'} rel="noreferrer">certificate ↗</a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

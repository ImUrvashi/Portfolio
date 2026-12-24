import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';

const p = PROJECTS.find((x) => x.slug === 'fraud-detection')!;
const METRICS = [{ k: 'PR-AUC', v: '0.809', w: 80.9, c: 'var(--acc)' }, { k: 'Precision', v: '0.947', w: 94.7, c: 'var(--cyan)' }, { k: 'Recall', v: '0.735', w: 73.5, c: 'var(--amber)' }];
const STACK = [{ k: 'Python', c: 'var(--cyan)' }, { k: 'CatBoost', c: 'var(--acc)' }, { k: 'SHAP', c: 'var(--violet)' }, { k: 'PCA', c: 'var(--mut)' }, { k: 't-SNE', c: 'var(--mut)' }, { k: 'UMAP', c: 'var(--mut)' }, { k: 'Dash', c: 'var(--amber)' }, { k: 'Render', c: 'var(--amber)' }];
const Dot = ({ c }: { c: string }) => <span className="dotc" style={{ background: c }} />;

export default function FraudStory() {
  return (
    <>
      <div style={{ position: 'relative' }}>
        <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>
        {/* 0 · the live app */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer"><div className="st-cover"><DemoWindow p={p} host="credit-card-fraud-detection.onrender.com" /></div></div></div>
          <section className="st-ch" style={{ paddingTop: 'clamp(48px, 10vw, 160px)' }}>
            <div className="eyebrow">imbalanced ML · dashboard · 2025</div>
            <h1>Catching<br />the <span className="it acc">0.173%.</span></h1>
            <p className="intro">A fraud detector that compares 58 ways of handling imbalanced data, explains every flag, and lets you drag the decision threshold to see the trade-off live.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 }}>
              <a href={p.live} className="btn-solid" target="_blank" rel="noreferrer">Open the live app ↗</a>
              <a href="#" className="btn-out">GitHub ↗</a>{/* [repo link] */}
            </div>
            <div className="st-facts">
              <div><div className="lbl">role</div><div style={{ marginTop: 6 }}>solo, end to end</div></div>
              <div><div className="lbl">time</div><div style={{ marginTop: 6, color: 'var(--mut)' }}>[how long]</div></div>
              <div><div className="lbl">data</div><div style={{ marginTop: 6 }}>284,807 transactions</div></div>
            </div>
            <div className="lbl" style={{ marginTop: 70 }}>scroll ↓</div>
          </section>
        </div>

        {/* 1 · the problem */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <svg viewBox="0 0 720 900" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true"><path d="M250 300 C 250 400, 360 380, 360 470" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /><path d="M470 300 C 470 400, 360 380, 360 470" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /><path d="M360 600 L 360 680" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /></svg>
            <div className="card" style={{ left: '10%', top: 190, width: '36%' }}><div className="lbl"><Dot c="var(--cyan)" />Transactions</div><div style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>284,807</div><div className="lbl" style={{ marginTop: 4 }}>two days of card payments</div></div>
            <div className="card" style={{ left: '54%', top: 190, width: '36%' }}><div className="lbl"><Dot c="var(--red)" />Fraud</div><div style={{ fontSize: 30, fontWeight: 600, marginTop: 6, color: 'var(--red)' }}>492</div><div className="lbl" style={{ marginTop: 4 }}>0.173% of everything</div></div>
            <span className="tag" style={{ left: '28%', top: 395 }}>mostly</span><span className="tag" style={{ left: '60%', top: 395 }}>hidden in</span>
            <div className="card" style={{ left: '20%', right: '20%', top: 470 }}><div className="lbl"><Dot c="var(--amber)" />A model that always says “not fraud”</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 8 }}><span style={{ fontSize: 44, fontWeight: 600 }}>99.8%</span><span style={{ fontSize: 15, color: 'var(--mut)' }}>accuracy</span></div><div style={{ marginTop: 10, padding: '10px 12px', borderRadius: 10, background: 'var(--surf2)', fontSize: 14 }}><span style={{ color: 'var(--red)' }}>●</span> catches <b>0</b> of 492 frauds</div></div>
            <div className="card serif" style={{ left: '30%', right: '30%', top: 680, textAlign: 'center', fontStyle: 'italic', fontSize: 22 }}>accuracy lies when the thing you care about is rare</div>
          </div></div>
          <section className="st-ch">
            <h2>Only 492 of 284,807<br />are fraud.</h2>
            <h3>Accuracy can’t see them</h3><p>A model that always says “not fraud” scores about 99.8% accuracy and catches nothing.</p>
            <h3>So the real question</h3><p>Which approach finds the few frauds without burying a bank in false alarms?</p>
            <h3>Why I picked it</h3><p>[In your words: why this problem, and who it is for.]</p>
          </section>
        </div>

        {/* 2 · the approach */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <svg viewBox="0 0 720 900" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true"><circle cx="360" cy="450" r="250" stroke="var(--b2)" strokeDasharray="3 7" fill="none" /><circle cx="360" cy="450" r="150" stroke="var(--b1b)" fill="none" /></svg>
            <div className="card" style={{ left: '8%', top: 170, width: '34%' }}><div className="lbl"><Dot c="var(--violet)" />Algorithms</div><div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>9</div><div className="lbl" style={{ marginTop: 4 }}>from logistic regression to boosting</div></div>
            <div className="card" style={{ left: '58%', top: 170, width: '34%' }}><div className="lbl"><Dot c="var(--amber)" />Imbalance strategies</div><div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>7</div><div className="lbl" style={{ marginTop: 4 }}>resampling and class weights</div></div>
            <span className="tag" style={{ left: '24%', top: 300 }}>×</span><span className="tag" style={{ left: '70%', top: 300 }}>ranked by PR-AUC</span>
            <div className="card" style={{ left: '18%', right: '18%', top: 370, padding: '20px 22px' }}><div className="lbl"><Dot c="var(--accbg)" />Winner · 1 of 58 runs</div><div style={{ fontSize: 26, fontWeight: 600, marginTop: 8 }}>CatBoost, no resampling</div><div className="lbl" style={{ marginTop: 4 }}>same splits for every run, so the comparison is fair</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 14, padding: '10px 12px', borderRadius: 10, background: 'var(--surf2)' }}><span className="acc">●</span><span style={{ fontSize: 22, fontWeight: 600, color: 'var(--acc)' }}>0.809</span><span style={{ fontSize: 14, color: 'var(--mut)' }}>PR-AUC</span></div></div>
            <span className="tag" style={{ left: '22%', top: 600 }}>explained by</span><span className="tag" style={{ left: '66%', top: 600 }}>shipped as</span>
            <div className="card" style={{ left: '8%', top: 650, width: '34%' }}><div className="lbl"><Dot c="var(--cyan)" />Explain</div><div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>SHAP for every flag</div></div>
            <div className="card" style={{ left: '58%', top: 650, width: '34%' }}><div className="lbl"><Dot c="var(--accbg)" />App</div><div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>Dash on Render</div></div>
          </div></div>
          <section className="st-ch">
            <h2>Compare everything fairly,<br />then explain the winner.</h2>
            <h3>Pick the metric first</h3><p>Every model is ranked by PR-AUC, because it only rewards finding the rare class.</p>
            <h3>Run every combination</h3><p>9 algorithms × 7 imbalance strategies, 58 runs, all on the same splits.</p>
            <h3>Explain every flag</h3><p>SHAP for each flagged transaction. PCA, t-SNE and UMAP to check whether fraud really separates from normal spending.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 22 }}>{STACK.map((t) => <span key={t.k} className="chip"><i style={{ background: t.c }} />{t.k}</span>)}</div>
          </section>
        </div>

        {/* 3 · what broke */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <div className="card" style={{ left: '12%', right: '12%', top: 200, padding: '24px 26px' }}><div className="lbl"><Dot c="var(--red)" />The problem</div><div style={{ fontSize: 22, fontWeight: 600, marginTop: 8, color: 'var(--mut)' }}>[A strategy that looked great on validation and fell apart on test]</div></div>
            <div className="vline" style={{ position: 'absolute', left: '50%', top: 330, height: 70, borderLeft: '1px dashed var(--vfaint)' }} /><span className="tag" style={{ left: 'calc(50% + 14px)', top: 352 }}>tried first</span>
            <div className="card" style={{ left: '18%', right: '18%', top: 400 }}><div className="lbl"><Dot c="var(--amber)" />First attempt</div><div style={{ fontSize: 18, marginTop: 6, color: 'var(--mut)' }}>[What you tried, and why it didn’t work]</div></div>
            <div className="vline" style={{ position: 'absolute', left: '50%', top: 500, height: 70, borderLeft: '1px dashed var(--vfaint)' }} /><span className="tag" style={{ left: 'calc(50% + 14px)', top: 522 }}>what worked</span>
            <div className="card" style={{ left: '12%', right: '12%', top: 570, borderColor: 'var(--accbg)' }}><div className="lbl"><Dot c="var(--accbg)" />Fix</div><div style={{ fontSize: 18, marginTop: 6, color: 'var(--mut)' }}>[What finally worked, and how you knew]</div></div>
          </div></div>
          <section className="st-ch">
            <h2 style={{ color: 'var(--mut)' }}>[The hardest moment<br />in this project.]</h2>
            <h3>What went wrong</h3><p>[e.g. a strategy that looked great on validation but fell apart on test.]</p>
            <h3>What I tried first</h3><p>[And why it didn’t work.]</p>
            <h3>What finally worked</h3><p>[And how you knew.]</p>
          </section>
        </div>

        {/* 4 · results */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <div className="card" style={{ left: '12%', right: '12%', top: 190, padding: '26px 28px' }}>
              <div className="lbl">Best run · CatBoost baseline</div>
              {METRICS.map((m) => (
                <div key={m.k} style={{ marginTop: 18 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 15 }}><span style={{ color: 'var(--sec)' }}>{m.k}</span><span style={{ fontWeight: 600, color: m.c }}>{m.v}</span></div><div style={{ height: 8, borderRadius: 999, background: 'var(--b0b)', marginTop: 8 }}><div style={{ width: `${m.w}%`, height: '100%', borderRadius: 999, background: m.c }} /></div></div>
              ))}
            </div>
            <div className="card" style={{ left: '12%', width: '36%', top: 560 }}><div className="lbl">threshold 0.95</div><div style={{ fontSize: 20, fontWeight: 600, marginTop: 6 }}>fewer, surer flags</div></div>
            <div className="card" style={{ left: '52%', width: '36%', top: 560 }}><div className="lbl">threshold 0.05</div><div style={{ fontSize: 20, fontWeight: 600, marginTop: 6 }}>catch more, more alarms</div></div>
            <span className="tag" style={{ left: '42%', top: 680 }}>you choose, live</span>
          </div></div>
          <section className="st-ch">
            <h2>CatBoost, no resampling,<br />won at <span className="acc">0.809</span>.</h2>
            <h3>The best run</h3><p>PR-AUC 0.809, precision 0.947, recall 0.735.</p>
            <h3>A threshold you can move</h3><p>Drag it from 0.95 to 0.05 and watch precision and recall trade places, with the confusion matrix updating live.</p>
            <h3>Reasons a reviewer can read</h3><p>Every flag comes with a SHAP waterfall showing which features pushed it over the line.</p>
          </section>
        </div>
      </div>

      {/* 5 · what I learnt */}
      <section style={{ borderTop: '1px solid var(--b1)', padding: 'clamp(80px, 10vw, 140px) var(--pad) clamp(60px, 7vw, 100px)' }}>
        <div className="st-end" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div><div className="lbl">what this project taught me</div><div className="st-quote">“Pick the metric<br />before the model.”</div></div>
          <div>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.12, margin: 0 }}>What I’d keep, and what’s next.</h2>
            <h3 style={{ marginTop: 40 }}>Pick the metric before the model</h3><p>Here that meant PR-AUC, not accuracy.</p>
            <h3>What I’d do differently</h3><p>[Something you would change.]</p>
            <h3>What I’d build next</h3><p>[What you would build on top of this.]</p>
          </div>
        </div>
        <NextProject slug={p.slug} />
      </section>
    </>
  );
}

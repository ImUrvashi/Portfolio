import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';
import { ArchDiagram, RequestFlow } from './OpenVLADiagrams';

const p = PROJECTS.find((x) => x.slug === 'openvla')!;
const Dot = ({ c }: { c: string }) => <span className="dotc" style={{ background: c }} />;
const Row = ({ l, r, c }: { l: string; r: string; c?: string }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 14, marginTop: 8 }}><span style={{ color: 'var(--sec)' }}>{l}</span><b style={{ color: c || 'var(--text)', whiteSpace: 'nowrap' }}>{r}</b></div>
);

const TASKS = [
  { n: '01', k: 'Place cube', steps: 171, c: 'var(--acc)' },
  { n: '02', k: 'Stow tool in drawer', steps: 346, c: 'var(--cyan)' },
  { n: '03', k: 'Close coolant valve', steps: 122, c: 'var(--amber)' },
  { n: '04', k: 'Swap scrubber filter', steps: 167, c: 'var(--violet)' },
  { n: '05', k: 'Store sample vial', steps: 262, c: 'var(--acc)' },
];
const BROKE = [
  { a: 'Drawer looked the same at start and end', b: 'Sentences that carry the phase' },
  { a: 'Task 1 got worse after that retrain', b: 'Task 1 routed to its own adapter' },
  { a: 'Gripper chattered', b: 'Snap held objects to the grasp centre' },
  { a: 'Merged adapter froze live at task 4', b: 'Serve the adapters unmerged' },
];

export default function OpenVLAStory() {
  return (
    <>
      <div className="st-flow" style={{ position: 'relative' }}>
        <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>

        {/* 0 · the demo */}
        <div className="st-row st-hero-row">
          <div className="st-pic"><div className="st-layer"><div className="st-cover"><DemoWindow p={p} host="unreal engine 5 · franka panda" /></div></div></div>
          <section className="st-ch" style={{ paddingTop: 'clamp(48px, 10vw, 160px)' }}>
            <div className="eyebrow">robot learning · VLA fine-tuning · 2026</div>
            <h1>Type it.<br />The arm <span className="it acc">does it.</span></h1>
            <p className="intro">Type a request and a simulated Franka Panda arm does it. Llama 3 picks the task, and an OpenVLA-7B tuned with QLoRA moves the arm.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 30 }}>
              <a href={p.repo} className="btn-solid" target="_blank" rel="noreferrer">GitHub ↗</a>
            </div>
            <div className="st-facts">
              <div><div className="lbl">built</div><div style={{ marginTop: 6 }}>Unreal port, tasks 2–5</div></div>
              <div><div className="lbl">hardware</div><div style={{ marginTop: 6 }}>one 48 GB GPU</div></div>
              <div><div className="lbl">data</div><div style={{ marginTop: 6 }}>1,000 demos · 67.9K frames</div></div>
            </div>
          </section>
        </div>

        {/* 1 · the problem */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <svg viewBox="0 0 720 900" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true"><path d="M360 300 L 360 380" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /><path d="M360 520 L 360 600" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /></svg>
            <div className="card" style={{ left: '14%', right: '14%', top: 190 }}><div className="lbl"><Dot c="var(--cyan)" />A person types</div><div style={{ fontSize: 24, fontWeight: 600, marginTop: 8 }}>“put the tool in the drawer”</div></div>
            <span className="tag" style={{ left: 'calc(50% + 14px)', top: 322 }}>should just work</span>
            <div className="card" style={{ left: '14%', right: '14%', top: 380 }}><div className="lbl"><Dot c="var(--amber)" />A new Unreal Engine scene</div><div style={{ fontSize: 18, marginTop: 8, color: 'var(--mut)' }}>a camera, arm and action scale the model has never seen</div></div>
            <span className="tag" style={{ left: 'calc(50% + 14px)', top: 542 }}>on a budget</span>
            <div className="card" style={{ left: '30%', right: '30%', top: 600 }}><div className="lbl"><Dot c="var(--violet)" />Compute</div><div style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>1 GPU</div><div className="lbl" style={{ marginTop: 4 }}>48 GB</div></div>
          </div></div>
          <section className="st-ch">
            <h2>A VLA only knows<br />the world it was trained on.</h2>
            <p style={{ marginTop: 32 }}>I wanted a person to type “put the tool in the drawer” and a simulated Panda arm to do it, in a new Unreal Engine scene the model had never seen, on one 48 GB GPU.</p>
          </section>
        </div>

        {/* 2 · how it works */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer"><ArchDiagram /></div></div>
          <section className="st-ch">
            <h2>Two models,<br />one loop.</h2>
            <div className="pts"><div className="pt"><h3>Llama picks the task</h3><p>Free text goes to Llama 3 8B, which maps it to one of five trained sentences, or refuses.</p></div><div className="pt"><h3>OpenVLA moves the hand</h3><p>One camera frame and that sentence in, a 7-D hand move out, about once a second.</p></div><div className="pt"><h3>IK moves the joints</h3><p>A gateway turns the hand move into joint targets and clamps the step for safety.</p></div></div>
          </section>
        </div>

        {/* 2b · one request */}
        <section className="dg">
          <div className="dg-in">
            <div className="lbl">one request, step by step</div>
            <h2 className="dg-h">Type once. Then it loops.</h2>
            <RequestFlow />
          </div>
        </section>

        {/* 3 · the data */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer" style={{ ['--min' as string]: '320px' }}>
            <div className="card wide" style={{ left: '8%', right: '8%', top: 120 }}><div className="lbl"><Dot c="var(--amber)" />Recorded in Unreal</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 8, flexWrap: 'wrap' }}><span style={{ fontSize: 34, fontWeight: 600 }}>1,000</span><span style={{ color: 'var(--mut)', fontSize: 14 }}>demos → <b style={{ color: 'var(--text)' }}>67,900</b> frames</span></div></div>
            {TASKS.map((t, i) => (
              <div key={t.n} className="card" style={{ left: '8%', right: '8%', top: 285 + i * 82, padding: '12px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 14 }}><span><span className="mono" style={{ color: 'var(--mut)' }}>{t.n}</span>&nbsp; <b>{t.k}</b></span><span style={{ color: 'var(--mut)' }}>200 demos</span></div>
                <div style={{ height: 6, borderRadius: 999, background: 'var(--b0b)', marginTop: 10 }}><div style={{ width: `${(t.steps / 346) * 100}%`, height: '100%', borderRadius: 999, background: t.c }} /></div>
              </div>
            ))}
          </div></div>
          <section className="st-ch">
            <h2>A perfect teacher,<br />pushed off course.</h2>
            <div className="pts"><div className="pt"><h3>Scripted experts</h3><p>One per task, reading the true object poses. 200 clean demos each.</p></div><div className="pt"><h3>DART noise</h3><p>I nudged the arm while recording but kept the clean action as the label, so the data has recoveries, not just perfect runs.</p></div></div>
          </section>
        </div>

        {/* 4 · the model */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer" style={{ ['--min' as string]: '380px' }}>
            <div className="card" style={{ left: '8%', right: '8%', top: 170 }}>
              <div className="lbl"><Dot c="var(--amber)" />OpenVLA-7B · QLoRA · bar not to scale</div>
              <div style={{ display: 'flex', height: 18, borderRadius: 999, overflow: 'hidden', marginTop: 14, background: 'var(--b0b)' }}>
                <div style={{ flex: 1, background: 'var(--b2)' }} /><div style={{ width: '6%', background: 'var(--acc)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 13, marginTop: 10, color: 'var(--mut)' }}><span>frozen base, 4-bit</span><span style={{ color: 'var(--acc)' }}><b>110.8M</b> trainable · 1.5%</span></div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 400 }}>
              <div className="lbl"><Dot c="var(--violet)" />One base, two adapters</div>
              <Row l="task 1" r="bench_9k" c="var(--acc)" />
              <Row l="tasks 2–5" r="bench_sub" c="var(--amber)" />
              <div className="lbl" style={{ marginTop: 10 }}>the server picks one from the sentence</div>
            </div>
          </div></div>
          <section className="st-ch">
            <h2>Tune a sliver,<br />keep the rest.</h2>
            <div className="pts"><div className="pt"><h3>QLoRA on one GPU</h3><p>The 7B base stays frozen in 4-bit. Only small adapters train: about 1.5% of the model.</p></div><div className="pt"><h3>Actions are tokens</h3><p>Each of the 7 numbers becomes one of 256 bins, written as a token, so training is plain next-token prediction.</p></div><div className="pt"><h3>Two adapters</h3><p>Task 1 got its own, because fixing tasks 2–5 had made it worse.</p></div></div>
          </section>
        </div>

        {/* 5 · what broke */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer" style={{ ['--min' as string]: '440px' }}>
            {BROKE.map((b, i) => (
              <div key={b.a} className="card" style={{ left: '8%', right: '8%', top: 120 + i * 160, padding: '16px 20px' }}>
                <div className="lbl"><Dot c="var(--red)" />Broke</div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>{b.a}</div>
                <div className="lbl" style={{ marginTop: 8 }}><Dot c="var(--accbg)" />Fix · <span style={{ color: 'var(--text)' }}>{b.b}</span></div>
              </div>
            ))}
          </div></div>
          <section className="st-ch">
            <h2>Four things<br />that broke it.</h2>
            <div className="pts"><div className="pt"><h3>Look-alike frames</h3><p>A closed drawer looks the same at the start and the end, so the policy hovered. I put the phase in the sentence instead.</p></div><div className="pt"><h3>One fix hurt another</h3><p>The new model put the cube back in task 1, so task 1 got its own adapter.</p></div><div className="pt"><h3>The gripper chattered</h3><p>A held object hung where the demos never showed it. I snap it to the grasp centre, a trade-off I note below.</p></div><div className="pt"><h3>Offline fine, live frozen</h3><p>The merged adapter matched offline and froze at the task-4 lift. I serve it unmerged.</p></div></div>
          </section>
        </div>

        {/* 6 · results */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer" style={{ ['--min' as string]: '300px' }}>
            <div className="card" style={{ left: '8%', right: '8%', top: 110, padding: '22px 24px' }}>
              <div className="lbl">Task 1 · direction match on held-out frames</div>
              <div style={{ marginTop: 16 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'var(--sec)' }}>before fine-tuning</span><b style={{ color: 'var(--red)' }}>0.20</b></div><div style={{ height: 8, borderRadius: 999, background: 'var(--b0b)', marginTop: 8 }}><div style={{ width: '20%', height: '100%', borderRadius: 999, background: 'var(--red)' }} /></div></div>
              <div style={{ marginTop: 16 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'var(--sec)' }}>after fine-tuning</span><b style={{ color: 'var(--acc)' }}>0.94</b></div><div style={{ height: 8, borderRadius: 999, background: 'var(--b0b)', marginTop: 8 }}><div style={{ width: '94%', height: '100%', borderRadius: 999, background: 'var(--acc)' }} /></div></div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 360 }}>
              <div className="lbl"><Dot c="var(--acc)" />Live in Unreal · one run each</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>{TASKS.map((t) => <span key={t.n} className="chip"><i style={{ background: 'var(--acc)' }} />{t.k} ✓</span>)}</div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 560 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><span className="lbl"><Dot c="var(--violet)" />Llama 3 router · 35 requests</span><b style={{ color: 'var(--violet)', fontSize: 18 }}>32 / 35</b></div>
              <div className="lbl" style={{ marginTop: 10 }}>every refusal right · misses were ambiguous asks</div>
            </div>
          </div></div>
          <section className="st-ch">
            <h2>Five for five,<br />with the caveats.</h2>
            <div className="pts"><div className="pt"><h3>Direction match, 0.20 → 0.94</h3><p>On task 1, held-out frames. The old adapter got vertical moves right and lateral ones wrong.</p></div><div className="pt"><h3>All five tasks completed live</h3><p>One run each, on a fixed layout.</p></div><div className="pt"><h3>Llama routed 32 of 35</h3><p>The misses were ambiguous requests like “close it”.</p></div></div>
          </section>
        </div>
      </div>

      {/* 7 · what I learnt */}
      <section style={{ borderTop: '1px solid var(--b1)', padding: 'clamp(80px, 10vw, 140px) var(--pad) clamp(60px, 7vw, 100px)' }}>
        <div className="st-end" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div><div className="lbl">what this project taught me</div><div className="st-quote">“Label consistency<br />beat data volume.”</div></div>
          <div>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.12, margin: 0 }}>What I learnt, and where it stops.</h2>
            <h3 style={{ marginTop: 40 }}>Make similar images get similar labels</h3><p>Smoothing labels and moving the phase into the sentence fixed more than extra data would have.</p>
            <h3>Honest limits</h3>
            <p>One scene, one run per task, so 5/5 is not a success rate. Grasps are simplified, and I haven’t tested generalisation.</p>
            <p>I started from a friend’s MuJoCo task-1 pipeline. The Unreal port, tasks 2 to 5, the demos, the training, the language front end and the IK gateway are mine.</p>
          </div>
        </div>
        <NextProject slug={p.slug} />
      </section>
    </>
  );
}

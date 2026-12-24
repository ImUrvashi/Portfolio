import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';

const p = PROJECTS.find((x) => x.slug === 'openvla')!;
const METRICS = [
  { k: 'Direction match, zero-shot', v: '0.20', w: 20, c: 'var(--red)' },
  { k: 'Direction match, after fine-tuning (held out)', v: '0.94', w: 94, c: 'var(--acc)' },
  { k: 'Tasks completed live in Unreal', v: '5 / 5', w: 100, c: 'var(--amber)' },
];
const STACK = [{ k: 'Python', c: 'var(--cyan)' }, { k: 'PyTorch', c: 'var(--cyan)' }, { k: 'PEFT / bitsandbytes', c: 'var(--acc)' }, { k: 'OpenVLA', c: 'var(--amber)' }, { k: 'Llama 3', c: 'var(--violet)' }, { k: 'MuJoCo', c: 'var(--mut)' }, { k: 'Unreal Engine 5', c: 'var(--amber)' }, { k: 'IK', c: 'var(--mut)' }];
const Dot = ({ c }: { c: string }) => <span className="dotc" style={{ background: c }} />;

export default function OpenVLAStory() {
  return (
    <>
      <div style={{ position: 'relative' }}>
        <div className="st-hero-bg" aria-hidden="true" />
        {/* 0 · the demo */}
        <div className="st-row">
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
              <div><div className="lbl">data</div><div style={{ marginTop: 6 }}>1,000 demonstrations</div></div>
            </div>
            <div className="lbl" style={{ marginTop: 70 }}>scroll ↓</div>
          </section>
        </div>

        {/* 1 · the problem */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <svg viewBox="0 0 720 900" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true"><path d="M360 300 L 360 380" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /><path d="M360 520 L 360 600" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /></svg>
            <div className="card" style={{ left: '14%', right: '14%', top: 190 }}><div className="lbl"><Dot c="var(--cyan)" />A person types</div><div style={{ fontSize: 24, fontWeight: 600, marginTop: 8 }}>“put the tool in the drawer”</div></div>
            <span className="tag" style={{ left: 'calc(50% + 14px)', top: 322 }}>should just work</span>
            <div className="card" style={{ left: '14%', right: '14%', top: 380 }}><div className="lbl"><Dot c="var(--amber)" />A new Unreal Engine scene</div><div style={{ fontSize: 18, marginTop: 8, color: 'var(--mut)' }}>different camera, arm and action scale from anything the model has seen</div></div>
            <span className="tag" style={{ left: 'calc(50% + 14px)', top: 542 }}>on a budget</span>
            <div className="card" style={{ left: '30%', right: '30%', top: 600 }}><div className="lbl"><Dot c="var(--violet)" />Compute</div><div style={{ fontSize: 30, fontWeight: 600, marginTop: 6 }}>1 GPU</div><div className="lbl" style={{ marginTop: 4 }}>48 GB</div></div>
          </div></div>
          <section className="st-ch">
            <h2>A VLA only knows<br />the world it was trained on.</h2>
            <h3>The goal</h3><p>A person types “put the tool in the drawer” and a simulated Panda arm does it.</p>
            <h3>The catch</h3><p>A vision-language-action model only knows the camera, arm and action scale it was trained on. Mine had to work in a new Unreal Engine scene.</p>
            <h3>The budget</h3><p>Everything had to fit on one 48 GB GPU.</p>
          </section>
        </div>

        {/* 2 · the approach */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <svg viewBox="0 0 720 900" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true"><circle cx="360" cy="450" r="250" stroke="var(--b2)" strokeDasharray="3 7" fill="none" /><circle cx="360" cy="450" r="150" stroke="var(--b1b)" fill="none" /></svg>
            <div className="card" style={{ left: '8%', top: 170, width: '34%' }}><div className="lbl"><Dot c="var(--amber)" />Demonstrations</div><div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>1,000</div><div className="lbl" style={{ marginTop: 4 }}>200 per task, 5 tasks · 67.9K frames</div></div>
            <div className="card" style={{ left: '58%', top: 170, width: '34%' }}><div className="lbl"><Dot c="var(--acc)" />QLoRA</div><div style={{ fontSize: 26, fontWeight: 600, marginTop: 6 }}>110.8M</div><div className="lbl" style={{ marginTop: 4 }}>trainable, about 1.5%</div></div>
            <span className="tag" style={{ left: '22%', top: 300 }}>4-bit, rank 32</span><span className="tag" style={{ left: '62%', top: 300 }}>OpenVLA-7B</span>
            <div className="card" style={{ left: '18%', right: '18%', top: 370, padding: '20px 22px' }}><div className="lbl"><Dot c="var(--violet)" />Llama 3 8B · the language front end</div><div style={{ fontSize: 24, fontWeight: 600, marginTop: 8 }}>free text → one of 5 tasks</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 14, padding: '10px 12px', borderRadius: 10, background: 'var(--surf2)' }}><span className="acc">●</span><span style={{ fontSize: 22, fontWeight: 600, color: 'var(--acc)' }}>32 / 35</span><span style={{ fontSize: 14, color: 'var(--mut)' }}>on my test set · refuses out-of-scope</span></div></div>
            <span className="tag" style={{ left: '30%', top: 600 }}>7-D action</span>
            <div className="card" style={{ left: '14%', right: '14%', top: 650 }}><div className="lbl"><Dot c="var(--cyan)" />Python gateway</div><div style={{ fontSize: 18, fontWeight: 600, marginTop: 6 }}>damped-least-squares IK + safety clamps</div><div className="lbl" style={{ marginTop: 4 }}>joint targets for the Panda</div></div>
          </div></div>
          <section className="st-ch">
            <h2>Record the demos,<br />tune lightly, add language.</h2>
            <h3>Scripted demonstrations</h3><p>1,000 demos recorded in Unreal, 200 per task over five tasks, with DART noise so the data includes recoveries. That gave 67.9K image-action frames.</p>
            <h3>QLoRA on OpenVLA-7B</h3><p>4-bit, rank 32: 110.8M trainable parameters, about 1.5% of the model.</p>
            <h3>Language in front</h3><p>Llama 3 8B turns free text into one of the five trained instructions, and can refuse requests outside them. It scored 32/35 on my test set.</p>
            <h3>An IK gateway behind</h3><p>A Python gateway turns the model’s 7-D action into joint targets with damped-least-squares IK and safety clamps.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 22 }}>{STACK.map((t) => <span key={t.k} className="chip"><i style={{ background: t.c }} />{t.k}</span>)}</div>
          </section>
        </div>

        {/* 3 · what broke */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            {[
              ['Drawer: same view at start and end', 'sub-step sentences', 190],
              ['Gripper chattered', 'object hung 4 cm below the hand, never seen in demos', 330, 'Cause'],
              ['Hovering at the approach', 'soft approach law', 470],
              ['Merged adapter froze live', 'serve it unmerged', 610],
              ['Elbow drifted to a joint limit', 'null-space posture pull', 750],
            ].map(([a, b, top, lab]) => (
              <div key={a as string} className="card" style={{ left: '10%', right: '10%', top: top as number }}>
                <div className="lbl"><Dot c="var(--red)" />Broke</div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 4 }}>{a}</div>
                <div className="lbl" style={{ marginTop: 6 }}><Dot c="var(--accbg)" />{(lab as string) || 'Fix'} · <span style={{ color: 'var(--text)' }}>{b}</span></div>
              </div>
            ))}
          </div></div>
          <section className="st-ch">
            <h2>Five things<br />that broke it.</h2>
            <h3>The drawer looked the same at the start and the end</h3><p>The policy hovered. I fixed it with sub-step sentences instead of changing the model.</p>
            <h3>The gripper chattered</h3><p>The grasped object hung 4 cm below the hand, a view never seen in the demos.</p>
            <h3>Look-alike images, conflicting labels</h3><p>They caused hovering at the approach. A soft approach law fixed it.</p>
            <h3>The merged adapter froze live in one task</h3><p>It matched offline. I served it unmerged.</p>
            <h3>The elbow drifted to a joint limit</h3><p>A null-space posture pull fixed it.</p>
          </section>
        </div>

        {/* 4 · results */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <div className="card" style={{ left: '10%', right: '10%', top: 190, padding: '26px 28px' }}>
              <div className="lbl">Fine-tuned OpenVLA-7B</div>
              {METRICS.map((m) => (
                <div key={m.k} style={{ marginTop: 18 }}><div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, fontSize: 15 }}><span style={{ color: 'var(--sec)' }}>{m.k}</span><span style={{ fontWeight: 600, color: m.c, whiteSpace: 'nowrap' }}>{m.v}</span></div><div style={{ height: 8, borderRadius: 999, background: 'var(--b0b)', marginTop: 8 }}><div style={{ width: `${m.w}%`, height: '100%', borderRadius: 999, background: m.c }} /></div></div>
              ))}
            </div>
            <div className="card" style={{ left: '10%', width: '38%', top: 590 }}><div className="lbl">speed</div><div style={{ fontSize: 22, fontWeight: 600, marginTop: 6 }}>~0.55 s</div><div className="lbl" style={{ marginTop: 4 }}>per step</div></div>
            <div className="card" style={{ left: '52%', width: '38%', top: 590 }}><div className="lbl">tested</div><div style={{ fontSize: 22, fontWeight: 600, marginTop: 6 }}>1 run</div><div className="lbl" style={{ marginTop: 4 }}>per task, fixed layout</div></div>
          </div></div>
          <section className="st-ch">
            <h2>Direction match<br />from <span style={{ color: 'var(--red)' }}>0.20</span> to <span className="acc">0.94</span>.</h2>
            <h3>Before and after</h3><p>Zero-shot, the model’s direction matched the expert at a cosine of 0.20. After fine-tuning, held-out cosine was 0.94.</p>
            <h3>Live in Unreal</h3><p>All five tasks completed live, one run each, on a fixed layout.</p>
            <h3>Speed</h3><p>The model takes about 0.55 s per step.</p>
          </section>
        </div>
      </div>

      {/* 5 · what I learnt */}
      <section style={{ borderTop: '1px solid var(--b1)', padding: 'clamp(80px, 10vw, 140px) var(--pad) clamp(60px, 7vw, 100px)' }}>
        <div className="st-end" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div><div className="lbl">what this project taught me</div><div className="st-quote">“Label consistency<br />beat data volume.”</div></div>
          <div>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.12, margin: 0 }}>What I learnt, and the honest limits.</h2>
            <h3 style={{ marginTop: 40 }}>Label consistency mattered more than data volume</h3><p>The fixes that worked were about consistent labels, not more demonstrations.</p>
            <h3>Offline accuracy did not predict the live freeze</h3><p>The merged adapter matched offline and still froze in the simulator.</p>
            <h3>Simulator parity quietly breaks a VLA</h3><p>Camera and geometry mismatches between the simulator and the training data break it without any error.</p>
            <h3>Honest limits</h3><p>It is one scene and one run per task, so 5/5 is not a success rate. Grasps are simplified, and I haven’t tested generalisation or run ablations. I started from a friend’s MuJoCo task-1 pipeline and adapter, and built the Unreal port, tasks 2 to 5, the demos, the training, the language front end and the IK gateway.</p>
          </div>
        </div>
        <NextProject slug={p.slug} />
      </section>
    </>
  );
}

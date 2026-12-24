import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';
import { RequestFlow } from './OpenVLADiagrams';

const p = PROJECTS.find((x) => x.slug === 'openvla')!;
const Dot = ({ c }: { c: string }) => <span className="dotc" style={{ background: c }} />;

const TASKS = [
  { n: '01', k: 'Place cube', c: 'var(--acc)' },
  { n: '02', k: 'Stow tool in drawer', c: 'var(--cyan)' },
  { n: '03', k: 'Close coolant valve', c: 'var(--amber)' },
  { n: '04', k: 'Swap scrubber filter', c: 'var(--violet)' },
  { n: '05', k: 'Store sample vial', c: 'var(--acc)' },
];

const BROKE = [
  { k: 'Look-alike frames', p: 'A closed drawer looks the same at the start and the end, so the policy hovered.', f: 'Put the phase in the sentence.' },
  { k: 'One fix hurt another', p: 'The model retrained for tasks 2–5 put the cube back in task 1.', f: 'Task 1 gets its own adapter.' },
  { k: 'The gripper chattered', p: 'A held object hung where the demos never showed it.', f: 'Snap it to the grasp centre.' },
  { k: 'Offline fine, live frozen', p: 'The merged adapter matched offline and froze at the task-4 lift.', f: 'Serve the adapters unmerged.' },
];

function Head({ n, k, title, lead }: { n: string; k: string; title: React.ReactNode; lead?: string }) {
  return (
    <header className="vx-head">
      <div className="vx-k">{n} · {k}</div>
      <h2>{title}</h2>
      {lead && <p className="vx-lead">{lead}</p>}
    </header>
  );
}

const Pt = ({ t, d }: { t: string; d: string }) => (
  <div className="vx-pt s4"><h3>{t}</h3><p>{d}</p></div>
);

const Bar = ({ l, v, c }: { l: string; v: number; c: string }) => (
  <div className="vx-bar">
    <div className="vx-bar-l"><span>{l}</span><b style={{ color: c }}>{v.toFixed(2)}</b></div>
    <div className="vx-bar-t"><i style={{ width: `${v * 100}%`, background: c }} /></div>
  </div>
);

export default function OpenVLAStory() {
  return (
    <div className="vx">
      <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>

      {/* hero */}
      <section className="vx-wrap vx-hero vx-g">
        <div className="vx-hero-vid"><DemoWindow p={p} host="unreal engine 5 · franka panda" /></div>
        <div className="vx-hero-txt">
          <div className="vx-k">robot learning · VLA fine-tuning · 2026</div>
          <h1>Type it.<br />The arm <span className="it acc">does it.</span></h1>
          <p className="vx-lead">Type a request and a simulated Franka Panda arm does it. Llama 3 picks the task, and an OpenVLA-7B tuned with QLoRA moves the arm.</p>
          <a href={p.repo} className="btn-solid vx-btn" target="_blank" rel="noreferrer">GitHub ↗</a>
          <dl className="vx-facts">
            <div><dt>built</dt><dd>Unreal port, tasks 2–5</dd></div>
            <div><dt>hardware</dt><dd>one 48 GB GPU</dd></div>
            <div><dt>data</dt><dd>1,000 demos · 67.9K frames</dd></div>
          </dl>
        </div>
      </section>

      {/* 01 · the problem */}
      <section className="vx-wrap vx-sec">
        <Head n="01" k="the problem" title={<>A VLA only knows the world it was trained on.</>}
          lead="I wanted a person to type “put the tool in the drawer” and a simulated Panda arm to do it, in a new Unreal Engine scene the model had never seen, on one 48 GB GPU." />
        <div className="vx-g vx-row">
          <div className="vx-card s4"><div className="lbl"><Dot c="var(--cyan)" />A person types</div><div className="vx-val vx-val-q">“put the tool in the drawer”</div><div className="vx-sub">and it should just work</div></div>
          <div className="vx-card s4"><div className="lbl"><Dot c="var(--amber)" />A new Unreal scene</div><div className="vx-val">Never seen</div><div className="vx-sub">camera, arm and action scale all new to the model</div></div>
          <div className="vx-card s4"><div className="lbl"><Dot c="var(--violet)" />Compute</div><div className="vx-val">1 GPU</div><div className="vx-sub">48 GB, so the 7B model has to fit</div></div>
        </div>
      </section>

      {/* 02 · the approach */}
      <section className="vx-wrap vx-sec">
        <Head n="02" k="the approach" title="Two models, one loop." />
        <div className="vx-g">
          <Pt t="Llama picks the task" d="Free text goes to Llama 3 8B, which maps it to one of five trained sentences, or refuses." />
          <Pt t="OpenVLA moves the hand" d="One camera frame and that sentence in, a 7-D hand move out, about once a second." />
          <Pt t="IK moves the joints" d="A gateway turns the hand move into joint targets and clamps the step for safety." />
        </div>
        <RequestFlow />
      </section>

      {/* 03 · the data */}
      <section className="vx-wrap vx-sec">
        <Head n="03" k="the data" title="A perfect teacher, pushed off course." />
        <div className="vx-g">
          <Pt t="Scripted experts" d="One per task, reading the true object poses. 200 clean demos each." />
          <Pt t="DART noise" d="I nudged the arm while recording but kept the clean action as the label, so the data has recoveries, not just perfect runs." />
          <div className="vx-pt vx-stat s4"><div className="vx-big">1,000</div><p>demos recorded in Unreal → <b>67,900</b> training frames</p></div>
        </div>
        <div className="vx-card vx-tasks vx-row">
          <div className="lbl">5 tasks · 200 demos each</div>
          <div className="vx-tasks-g">
            {TASKS.map((t) => (
              <div key={t.n} className="vx-task"><i style={{ background: t.c }} /><span className="mono">{t.n}</span><b>{t.k}</b></div>
            ))}
          </div>
        </div>
      </section>

      {/* 04 · the model */}
      <section className="vx-wrap vx-sec">
        <Head n="04" k="the model" title="Tune a sliver, keep the rest." />
        <div className="vx-g">
          <Pt t="QLoRA on one GPU" d="The 7B base stays frozen in 4-bit. Only small adapters train: about 1.5% of the model." />
          <Pt t="Actions are tokens" d="Each of the 7 numbers becomes one of 256 bins, written as a token, so training is plain next-token prediction." />
          <Pt t="Two adapters" d="Task 1 got its own, because fixing tasks 2–5 had made it worse." />
        </div>
        <div className="vx-g vx-row">
          <div className="vx-card s8">
            <div className="lbl"><Dot c="var(--amber)" />OpenVLA-7B · QLoRA · bar not to scale</div>
            <div className="vx-qlora"><span /><i /></div>
            <div className="vx-split"><span>frozen base, 4-bit</span><span className="acc"><b>110.8M</b> trainable · 1.5%</span></div>
          </div>
          <div className="vx-card s4">
            <div className="lbl"><Dot c="var(--violet)" />One base, two adapters</div>
            <div className="vx-split vx-kv"><span>task 1</span><b className="acc">bench_9k</b></div>
            <div className="vx-split vx-kv"><span>tasks 2–5</span><b style={{ color: 'var(--amber)' }}>bench_sub</b></div>
            <div className="vx-sub">the server picks one from the sentence</div>
          </div>
        </div>
      </section>

      {/* 05 · what broke */}
      <section className="vx-wrap vx-sec">
        <Head n="05" k="what broke" title="Four things that broke it." />
        <div className="vx-g">
          {BROKE.map((b, i) => (
            <div key={b.k} className="vx-card vx-broke s3">
              <span className="mono vx-n">0{i + 1}</span>
              <h3>{b.k}</h3>
              <p>{b.p}</p>
              <div className="vx-fix"><span className="lbl">fix</span>{b.f}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 06 · the results */}
      <section className="vx-wrap vx-sec">
        <Head n="06" k="the results" title="Five for five, with the caveats." />
        <div className="vx-g">
          <div className="vx-card vx-res s4">
            <div className="lbl">Task 1 · held-out frames</div>
            <div className="vx-big">0.20 → <span className="acc">0.94</span></div>
            <div className="vx-res-v"><Bar l="before fine-tuning" v={0.2} c="var(--red)" /><Bar l="after fine-tuning" v={0.94} c="var(--acc)" /></div>
            <h3>Direction match</h3>
            <p>The old adapter got vertical moves right and lateral ones wrong.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">Live in Unreal · one run each</div>
            <div className="vx-big">5 / 5</div>
            <div className="vx-res-v vx-chips">{TASKS.map((t) => <span key={t.n} className="chip"><i style={{ background: 'var(--acc)' }} />{t.k}</span>)}</div>
            <h3>All five tasks completed</h3>
            <p>One run each, on a fixed layout.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">Llama 3 router · 35 requests</div>
            <div className="vx-big" style={{ color: 'var(--violet)' }}>32 / 35</div>
            <div className="vx-res-v vx-dots" aria-hidden="true">{Array.from({ length: 35 }, (_, i) => <i key={i} className={i < 32 ? 'on' : ''} />)}</div>
            <h3>Routed correctly</h3>
            <p>Every refusal was right. The misses were ambiguous asks like “close it”.</p>
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="vx-wrap vx-sec vx-close">
        <div className="vx-close-g">
          <div>
            <div className="lbl">what this project taught me</div>
            <div className="st-quote vx-quote">“Label consistency<br />beat data volume.”</div>
          </div>
          <div className="vx-end">
            <h2>What I learnt, and where it stops.</h2>
            <h3>Make similar images get similar labels</h3>
            <p>Smoothing labels and moving the phase into the sentence fixed more than extra data would have.</p>
            <h3>Honest limits</h3>
            <p>One scene, one run per task, so 5/5 is not a success rate. Grasps are simplified, and I haven’t tested generalisation.</p>
            <p>I started from a friend’s MuJoCo task-1 pipeline. The Unreal port, tasks 2 to 5, the demos, the training, the language front end and the IK gateway are mine.</p>
          </div>
        </div>
        <div className="vx-next"><NextProject slug={p.slug} /></div>
      </section>
    </div>
  );
}

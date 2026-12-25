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
  { k: 'Look-alike frames', p: 'A closed drawer looks the same at the start and at the end, so the policy just hovered.', f: 'I put the phase into the sentence.' },
  { k: 'One fix hurt another', p: 'After I retrained for tasks 2 to 5, task 1 started putting the cube back.', f: 'I gave task 1 its own adapter.' },
  { k: 'The gripper chattered', p: 'A held object hung in places the demos never showed.', f: 'I snap it to the grasp centre.' },
  { k: 'Offline fine, live frozen', p: 'The merged adapter matched offline, then froze live at the task-4 lift.', f: 'I serve the adapters unmerged.' },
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
          <p className="vx-lead">You type a request and a simulated Franka Panda arm does it. Llama 3 works out which task you mean, and an OpenVLA-7B I fine-tuned with QLoRA moves the arm.</p>
          <a href={p.repo} className="btn-solid vx-btn" target="_blank" rel="noreferrer">GitHub ↗</a>
          <dl className="vx-facts">
            <div><dt>built</dt><dd>Unreal port, tasks 2 to 5</dd></div>
            <div><dt>hardware</dt><dd>one 48 GB GPU</dd></div>
            <div><dt>data</dt><dd>1,000 demos · 67.9K frames</dd></div>
          </dl>
        </div>
      </section>

      {/* 01 · the problem */}
      <section className="vx-wrap vx-sec">
        <Head n="01" k="the problem" title={<>The model had never seen my scene.</>}
          lead="I wanted someone to type “put the tool in the drawer” and have a simulated Panda arm do it. The scene was a new one in Unreal Engine, and I had one 48 GB GPU to make it work." />
        <div className="vx-g vx-row">
          <div className="vx-card s4"><div className="lbl"><Dot c="var(--cyan)" />A person types</div><div className="vx-val vx-val-q">“put the tool in the drawer”</div><div className="vx-sub">and the arm should just do it</div></div>
          <div className="vx-card s4"><div className="lbl"><Dot c="var(--amber)" />A new Unreal scene</div><div className="vx-val">Never seen</div><div className="vx-sub">the camera, the arm and the action scale were all new to it</div></div>
          <div className="vx-card s4"><div className="lbl"><Dot c="var(--violet)" />Compute</div><div className="vx-val">1 GPU</div><div className="vx-sub">48 GB, so the 7B model had to fit</div></div>
        </div>
      </section>

      {/* 02 · the approach */}
      <section className="vx-wrap vx-sec">
        <Head n="02" k="the approach" title="Llama reads the request, OpenVLA moves the arm." />
        <div className="vx-g">
          <Pt t="Llama picks the task" d="Whatever you type goes to Llama 3 8B. It maps it to one of the five sentences I trained on, or refuses." />
          <Pt t="OpenVLA moves the hand" d="It takes one camera frame and that sentence, and gives back a 7-D move for the hand, about once a second." />
          <Pt t="IK moves the joints" d="A small gateway turns that hand move into joint targets, and clamps each step to keep it safe." />
        </div>
        <RequestFlow />
      </section>

      {/* 03 · the data */}
      <section className="vx-wrap vx-sec">
        <Head n="03" k="the data" title="I recorded perfect demos, then pushed the arm off course." />
        <div className="vx-g">
          <Pt t="Scripted experts" d="I wrote one expert per task. It reads the true object poses, so every demo is clean. 200 of them per task." />
          <Pt t="DART noise" d="While recording, I nudged the arm but kept the clean action as the label. That way the data also shows how to recover." />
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
        <Head n="04" k="the model" title="I trained about 1.5% of the model and froze the rest." />
        <div className="vx-g">
          <Pt t="QLoRA on one GPU" d="The 7B base stays frozen in 4-bit and only small adapters train, so the whole thing fits on one GPU." />
          <Pt t="Actions are tokens" d="Each of the 7 numbers goes into one of 256 bins and is written as a token. So training is just next-token prediction." />
          <Pt t="Two adapters" d="Task 1 ended up with its own adapter, because fixing tasks 2 to 5 had made it worse." />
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
            <div className="vx-split vx-kv"><span>tasks 2 to 5</span><b style={{ color: 'var(--amber)' }}>bench_sub</b></div>
            <div className="vx-sub">the server picks one from the sentence</div>
          </div>
        </div>
      </section>

      {/* 05 · what broke */}
      <section className="vx-wrap vx-sec">
        <Head n="05" k="what broke" title="Four things went wrong, and how I fixed each." />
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
        <Head n="06" k="the results" title="All five tasks worked, once each." />
        <div className="vx-g">
          <div className="vx-card vx-res s4">
            <div className="lbl">Task 1 · held-out frames</div>
            <div className="vx-big">0.20 → <span className="acc">0.94</span></div>
            <div className="vx-res-v"><Bar l="before fine-tuning" v={0.2} c="var(--red)" /><Bar l="after fine-tuning" v={0.94} c="var(--acc)" /></div>
            <h3>Direction match</h3>
            <p>The old adapter got the up and down moves right, but the side to side ones wrong.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">Live in Unreal · one run each</div>
            <div className="vx-big">5 / 5</div>
            <div className="vx-res-v vx-chips">{TASKS.map((t) => <span key={t.n} className="chip"><i style={{ background: 'var(--acc)' }} />{t.k}</span>)}</div>
            <h3>All five tasks completed</h3>
            <p>I ran each task once, on a fixed layout.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">Llama 3 router · 35 requests</div>
            <div className="vx-big" style={{ color: 'var(--violet)' }}>32 / 35</div>
            <div className="vx-res-v vx-dots" aria-hidden="true">{Array.from({ length: 35 }, (_, i) => <i key={i} className={i < 32 ? 'on' : ''} />)}</div>
            <h3>Routed correctly</h3>
            <p>It refused every time it should have. The three misses were vague asks like “close it”.</p>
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
            <p>Smoothing the labels and putting the phase into the sentence fixed more than extra data would have.</p>
            <h3>Honest limits</h3>
            <p>It’s one scene with one run per task, so 5/5 isn’t a success rate. The grasps are simplified, and I haven’t tested how well it generalises.</p>
            <p>I started from a friend’s MuJoCo task-1 pipeline. The Unreal port, tasks 2 to 5, the demos, the training, the language front end and the IK gateway are mine.</p>
          </div>
        </div>
        <div className="vx-next"><NextProject slug={p.slug} /></div>
      </section>
    </div>
  );
}

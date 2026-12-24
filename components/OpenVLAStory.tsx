import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';

const p = PROJECTS.find((x) => x.slug === 'openvla')!;
const Dot = ({ c }: { c: string }) => <span className="dotc" style={{ background: c }} />;
const Where = ({ t }: { t: string }) => <span className="mono" style={{ fontSize: 11, color: 'var(--mut)' }}>{t}</span>;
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
  { a: 'Hovering: look-alike frames, opposite labels', b: 'Soft approach law for the labels' },
  { a: 'Gripper chattered', b: 'Snap held objects to the grasp centre' },
  { a: 'Merged adapter froze live at task 4', b: 'Serve the adapters unmerged' },
  { a: 'Elbow drifted into a joint limit', b: 'Null-space pull to the home posture' },
];
const ROUTER = [['Direct', '5/5'], ['Paraphrases', '15/15'], ['Refusals', '6/6'], ['Typos', '4/5'], ['Ambiguous', '2/4']];
const DIMS = ['dx', 'dy', 'dz', 'roll', 'pitch', 'yaw', 'grip'];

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
              <div><div className="lbl">data</div><div style={{ marginTop: 6 }}>1,000 demos · 67.9K frames</div></div>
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
            <div className="card" style={{ left: '14%', right: '14%', top: 380 }}><div className="lbl"><Dot c="var(--amber)" />A new Unreal Engine scene</div><div style={{ fontSize: 18, marginTop: 8, color: 'var(--mut)' }}>a camera, arm and action scale the model has never seen</div></div>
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

        {/* 2 · how it works */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <svg viewBox="0 0 720 900" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }} aria-hidden="true"><path d="M360 110 L 360 820" stroke="var(--vfaint)" strokeDasharray="4 6" fill="none" /></svg>
            <div className="card" style={{ left: '12%', right: '12%', top: 40 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--cyan)" />You type</span><Where t="Unreal" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>“shut off the coolant”</div></div>
            <div className="card" style={{ left: '12%', right: '12%', top: 140 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--violet)" />Llama 3 8B</span><Where t="GPU server" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>free text → task 1–5, or refuse</div></div>
            <div className="card" style={{ left: '12%', right: '12%', top: 240 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--cyan)" />Trained sentence</span><Where t="Unreal" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>“close the coolant valve”</div></div>
            <span className="tag" style={{ left: 'calc(50% - 40px)', top: 336 }}>↻ every ~1 s</span>
            <div className="vline" style={{ position: 'absolute', left: '7%', right: '7%', top: 360, height: 510, border: '1px dashed var(--b2)', borderRadius: 22 }} />
            <div className="card" style={{ left: '12%', right: '12%', top: 385 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--cyan)" />Camera frame</span><Where t="Unreal → gateway" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>320×240, resized to 224×224</div></div>
            <div className="card" style={{ left: '12%', right: '12%', top: 485, borderColor: 'var(--accbg)' }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--amber)" />OpenVLA-7B + LoRA</span><Where t="GPU server" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>image + sentence → 7 action tokens</div></div>
            <div className="card" style={{ left: '12%', right: '12%', top: 585 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--acc)" />7-D hand move</span><Where t="de-normalised" /></div><div className="mono" style={{ fontSize: 14, fontWeight: 600, marginTop: 8 }}>[dx dy dz roll pitch yaw grip]</div></div>
            <div className="card" style={{ left: '12%', right: '12%', top: 685 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--violet)" />IK gateway</span><Where t="Mac" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>hand move → 7 joint targets</div></div>
            <div className="card" style={{ left: '12%', right: '12%', top: 785 }}><div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="lbl"><Dot c="var(--accbg)" />Panda moves</span><Where t="Unreal" /></div><div style={{ fontSize: 17, fontWeight: 600, marginTop: 6 }}>done when success holds 10 steps</div></div>
          </div></div>
          <section className="st-ch">
            <h2>Two models,<br />one loop.</h2>
            <h3>Language goes through Llama</h3><p>OpenVLA only knows five trained sentences. Llama 3 8B maps whatever you type to one of them, or refuses. Free text never reaches OpenVLA.</p>
            <h3>Pixels go through OpenVLA</h3><p>One camera frame and one sentence in, a 7-D hand move out, about once a second. The model sees nothing else: no joint angles, no gripper state.</p>
            <h3>Geometry goes through IK</h3><p>A gateway turns the hand move into joint targets with damped-least-squares IK, then clamps the step for safety.</p>
            <h3>The split</h3><p>Unreal and the gateway run on a MacBook. Both models run on a remote GPU server, reached over an SSH tunnel.</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 22 }}>{['Python', 'PyTorch', 'PEFT / bitsandbytes', 'OpenVLA', 'Llama 3', 'MuJoCo', 'Unreal Engine 5', 'IK'].map((t) => <span key={t} className="chip">{t}</span>)}</div>
          </section>
        </div>

        {/* 3 · the data */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <div className="card" style={{ left: '8%', right: '8%', top: 50 }}><div className="lbl"><Dot c="var(--amber)" />Recorded in Unreal</div><div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginTop: 8, flexWrap: 'wrap' }}><span style={{ fontSize: 34, fontWeight: 600 }}>1,000</span><span style={{ color: 'var(--mut)', fontSize: 14 }}>demos → <b style={{ color: 'var(--text)' }}>67,900</b> frames · 950 train / 50 held out</span></div></div>
            {TASKS.map((t, i) => (
              <div key={t.n} className="card" style={{ left: '8%', right: '8%', top: 215 + i * 82, padding: '12px 18px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 14 }}><span><span className="mono" style={{ color: 'var(--mut)' }}>{t.n}</span>&nbsp; <b>{t.k}</b></span><span style={{ color: 'var(--mut)' }}>200 demos · ~{t.steps} steps</span></div>
                <div style={{ height: 6, borderRadius: 999, background: 'var(--b0b)', marginTop: 10 }}><div style={{ width: `${(t.steps / 346) * 100}%`, height: '100%', borderRadius: 999, background: t.c }} /></div>
              </div>
            ))}
            <div className="card" style={{ left: '8%', right: '8%', top: 655, padding: '18px 20px' }}>
              <div className="lbl"><Dot c="var(--red)" />DART noise</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, alignItems: 'center', fontSize: 14 }}>
                <span className="chip"><i style={{ background: 'var(--red)' }} />arm drifts</span><span style={{ color: 'var(--mut)' }}>→</span>
                <span className="chip"><i style={{ background: 'var(--acc)' }} />label stays clean</span>
              </div>
              <div className="lbl" style={{ marginTop: 12, lineHeight: 1.6 }}>noise is executed, never stored. The label is what the expert would do from where the arm ended up.</div>
            </div>
          </div></div>
          <section className="st-ch">
            <h2>A perfect teacher,<br />deliberately pushed off course.</h2>
            <h3>Scripted experts</h3><p>One per task, reading the true object poses. 200 successful demos each, about 15 hours of recording.</p>
            <h3>DART noise</h3><p>While recording, I added correlated drift to the executed motion but stored the clean action as the label. The data now contains recoveries, not just perfect runs.</p>
            <h3>67.9K frames</h3><p>Every third frame, since neighbours 0.1 s apart are near-duplicates. 10 episodes per task held out for testing.</p>
          </section>
        </div>

        {/* 4 · the model */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <div className="card" style={{ left: '8%', right: '8%', top: 60 }}>
              <div className="lbl"><Dot c="var(--amber)" />OpenVLA-7B · QLoRA · bar not to scale</div>
              <div style={{ display: 'flex', height: 18, borderRadius: 999, overflow: 'hidden', marginTop: 14, background: 'var(--b0b)' }}>
                <div style={{ flex: 1, background: 'var(--b2)' }} /><div style={{ width: '6%', background: 'var(--acc)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, fontSize: 13, marginTop: 10, color: 'var(--mut)' }}><span>frozen base, 4-bit NF4</span><span style={{ color: 'var(--acc)' }}><b>110.8M</b> trainable · 1.5%</span></div>
              <Row l="LoRA rank / alpha" r="32 / 16" />
              <Row l="Applied to" r="all linear layers" />
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 290 }}>
              <div className="lbl"><Dot c="var(--cyan)" />Actions as words</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 12 }}>{DIMS.map((d) => <span key={d} className="chip mono" style={{ padding: '5px 10px' }}>{d}</span>)}</div>
              <div className="lbl" style={{ marginTop: 12, lineHeight: 1.6 }}>each number → one of 256 bins → one reserved token, so the loss is plain next-token cross-entropy</div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 500 }}>
              <div className="lbl"><Dot c="var(--violet)" />One base, two adapters</div>
              <Row l="bench_9k · step 7,000" r="task 1" c="var(--acc)" />
              <Row l="bench_sub · step 3,500" r="tasks 2–5" c="var(--amber)" />
              <div className="lbl" style={{ marginTop: 10 }}>the server picks the adapter from the sentence</div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 700 }}>
              <div className="lbl"><Dot c="var(--accbg)" />Training</div>
              <Row l="bench_9k" r="9,000 steps · ~7.5 h" />
              <Row l="bench_sub" r="3,500 steps · ~3.7 h" />
              <Row l="Served as" r="bf16, unmerged" />
            </div>
          </div></div>
          <section className="st-ch">
            <h2>Tune a sliver,<br />keep the rest.</h2>
            <h3>QLoRA on one GPU</h3><p>The 7B base stays frozen in 4-bit. Only small low-rank adapters train: 110.8M parameters, about 1.5% of the model.</p>
            <h3>Actions are tokens</h3><p>Each of the 7 numbers is binned into 256 slices and written as a token. Quantisation error is about 0.02 mm, so precision is not the bottleneck.</p>
            <h3>I wrote the data side</h3><p>What the 7 numbers mean (a hand move from forward kinematics), their ranges and the labels. The tokenising machinery is OpenVLA’s own.</p>
            <h3>It started from an adapter, not from scratch</h3><p>Both runs resumed from an adapter trained in MuJoCo on one task, so the starting point was already close.</p>
          </section>
        </div>

        {/* 5 · what broke */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            {BROKE.map((b, i) => (
              <div key={b.a} className="card" style={{ left: '8%', right: '8%', top: 50 + i * 140, padding: '14px 18px' }}>
                <div className="lbl"><Dot c="var(--red)" />Broke</div><div style={{ fontSize: 16, fontWeight: 600, marginTop: 4 }}>{b.a}</div>
                <div className="lbl" style={{ marginTop: 8 }}><Dot c="var(--accbg)" />Fix · <span style={{ color: 'var(--text)' }}>{b.b}</span></div>
              </div>
            ))}
          </div></div>
          <section className="st-ch">
            <h2>Six things<br />that broke it.</h2>
            <h3>Look-alike frames, different answers</h3><p>A closed drawer looks the same at the start and the end, so the policy hovered. The model sees one frame, so I put the phase in the sentence: open, put the tool in, close. Task 5 got the same treatment.</p>
            <h3>Fixing one task hurt another</h3><p>The sub-step model put the cube back in task 1, so task 1 got its own adapter.</p>
            <h3>Contradicting labels cause hovering</h3><p>Near the target, two almost identical images got “go up” and “go down”. A soft approach law makes the goal height rise smoothly with sideways error.</p>
            <h3>The gripper chattered</h3><p>A grasped object hung 4 cm below the hand, a view never seen in the demos. I snap held objects to the grasp centre. That changes the environment to fit the model, and it is a trade-off.</p>
            <h3>Offline said fine, live froze</h3><p>The merged adapter matched offline and froze at the task-4 lift. I serve unmerged.</p>
            <h3>The seventh joint</h3><p>The arm has one spare degree of freedom, and the elbow drifted into a limit. A null-space pull toward the home posture fixed it without moving the hand.</p>
          </section>
        </div>

        {/* 6 · results */}
        <div className="st-row">
          <div className="st-pic"><div className="st-layer">
            <div className="card" style={{ left: '8%', right: '8%', top: 50, padding: '22px 24px' }}>
              <div className="lbl">Task 1 · direction match on held-out frames</div>
              <div style={{ marginTop: 16 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'var(--sec)' }}>before fine-tuning</span><b style={{ color: 'var(--red)' }}>0.20</b></div><div style={{ height: 8, borderRadius: 999, background: 'var(--b0b)', marginTop: 8 }}><div style={{ width: '20%', height: '100%', borderRadius: 999, background: 'var(--red)' }} /></div></div>
              <div style={{ marginTop: 16 }}><div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}><span style={{ color: 'var(--sec)' }}>after fine-tuning</span><b style={{ color: 'var(--acc)' }}>0.94</b></div><div style={{ height: 8, borderRadius: 999, background: 'var(--b0b)', marginTop: 8 }}><div style={{ width: '94%', height: '100%', borderRadius: 999, background: 'var(--acc)' }} /></div></div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 270 }}>
              <div className="lbl"><Dot c="var(--acc)" />Live in Unreal · one run each</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 12 }}>{TASKS.map((t) => <span key={t.n} className="chip"><i style={{ background: 'var(--acc)' }} />{t.k} ✓</span>)}</div>
            </div>
            <div className="card" style={{ left: '8%', right: '8%', top: 480 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><span className="lbl"><Dot c="var(--violet)" />Llama 3 router · 35 requests</span><b style={{ color: 'var(--violet)', fontSize: 18 }}>32 / 35</b></div>
              {ROUTER.map(([l, r]) => <Row key={l} l={l} r={r} />)}
            </div>
            <div className="card" style={{ left: '8%', width: '40%', top: 740 }}><div className="lbl">speed</div><div style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }}>~0.55 s</div><div className="lbl" style={{ marginTop: 4 }}>model time per step</div></div>
            <div className="card" style={{ left: '52%', width: '40%', top: 740 }}><div className="lbl">tested on</div><div style={{ fontSize: 24, fontWeight: 600, marginTop: 6 }}>5,330</div><div className="lbl" style={{ marginTop: 4 }}>held-out frames</div></div>
          </div></div>
          <section className="st-ch">
            <h2>Five for five,<br />with the caveats attached.</h2>
            <h3>Direction match, 0.20 → 0.94</h3><p>On task 1, the MuJoCo-trained adapter matched the expert’s hand direction at a cosine of 0.20 on Unreal frames: vertical moves fine, lateral wrong. After fine-tuning on Unreal demos it reached 0.94 on held-out frames.</p>
            <h3>All five tasks completed live</h3><p>One run each, on a fixed layout.</p>
            <h3>Llama routed 32 of 35 requests</h3><p>Every refusal was right. The misses were ambiguous requests like “close it”, where it should have asked.</p>
            <h3>About one move a second</h3><p>0.55 s of model time per step, plus capture, network and IK. I prefetch the next action and ease the joint speeds to keep the arm moving smoothly.</p>
          </section>
        </div>
      </div>

      {/* 7 · what I learnt */}
      <section style={{ borderTop: '1px solid var(--b1)', padding: 'clamp(80px, 10vw, 140px) var(--pad) clamp(60px, 7vw, 100px)' }}>
        <div className="st-end" style={{ maxWidth: 1200, margin: '0 auto' }}>
          <div><div className="lbl">what this project taught me</div><div className="st-quote">“Label consistency<br />beat data volume.”</div></div>
          <div>
            <h2 style={{ fontSize: 'clamp(28px, 3.2vw, 42px)', fontWeight: 500, letterSpacing: '-0.03em', lineHeight: 1.12, margin: 0 }}>What I learnt, and where it stops.</h2>
            <h3 style={{ marginTop: 40 }}>Make similar images get similar labels</h3><p>Smoothing labels and moving the phase into the sentence fixed more than any extra data would have.</p>
            <h3>Offline accuracy did not predict the live freeze</h3><p>Only closed-loop runs in the simulator found it.</p>
            <h3>Simulator parity quietly breaks a VLA</h3><p>A mismatched camera or geometry fails without any error message.</p>
            <h3>Honest limits</h3>
            <p>One scene and one run per task, so 5/5 is not a success rate. Grasps are simplified: an attach proxy, gravity off. The sub-step switch comes from Unreal’s task state, not the image. I haven’t tested generalisation or run ablations, and I haven’t tried it outside this simulator.</p>
            <p>I started from a friend’s MuJoCo task-1 pipeline and adapter. The Unreal port, tasks 2 to 5, the demos, the training, the language front end and the IK gateway are mine.</p>
            <h3>Next</h3><p>Randomised multi-trial evaluation, action chunking for speed (OpenVLA-OFT), and a learned phase instead of the state-derived one.</p>
          </div>
        </div>
        <NextProject slug={p.slug} />
      </section>
    </>
  );
}

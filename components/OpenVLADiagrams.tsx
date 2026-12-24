import type { CSSProperties, ReactNode } from 'react';

type Kind = 'code' | 'model' | 'data';
const KIND: Record<Kind, { stroke: string; fill: string; title: string; sub: string }> = {
  code: { stroke: 'var(--b2)', fill: 'var(--surf8)', title: 'var(--text)', sub: 'var(--mut)' },
  model: { stroke: 'var(--violet)', fill: 'color-mix(in srgb, var(--violet) 13%, var(--surf8))', title: 'var(--violet)', sub: 'var(--sec)' },
  data: { stroke: 'var(--acc)', fill: 'color-mix(in srgb, var(--acc) 12%, var(--surf8))', title: 'var(--acc)', sub: 'var(--sec)' },
};

const FONT = 'var(--sans)';

function Defs() {
  return (
    <defs>
      <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
        <path d="M1 1 L9 5 L1 9" fill="none" stroke="var(--mut)" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </marker>
    </defs>
  );
}

function Box({ x, y, w, h, t, s, k = 'code', ts = 20, top }: { x: number; y: number; w: number; h: number; t: string; s?: string; k?: Kind; ts?: number; top?: boolean }) {
  const c = KIND[k];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} style={{ fill: c.fill, stroke: c.stroke }} strokeWidth={1.4} />
      <text x={x + w / 2} y={top ? y + 38 : y + (s ? h / 2 - 4 : h / 2 + 6)} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={ts} style={{ fill: c.title }}>{t}</text>
      {s && <text x={x + w / 2} y={y + h / 2 + 20} textAnchor="middle" fontFamily={FONT} fontSize={16} style={{ fill: c.sub }}>{s}</text>}
    </g>
  );
}

const Line = ({ d, both }: { d: string; both?: boolean }) => (
  <path d={d} fill="none" stroke="var(--mut)" strokeWidth={1.6} strokeLinejoin="round" markerEnd="url(#ar)" markerStart={both ? 'url(#ar)' : undefined} />
);

const Label = ({ x, y, t, anchor = 'start', strong }: { x: number; y: number; t: string; anchor?: 'start' | 'middle' | 'end'; strong?: boolean }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily={strong ? FONT : 'var(--mono)'} fontSize={strong ? 15 : 12} fontWeight={strong ? 600 : 400} style={{ fill: strong ? 'var(--sec)' : 'var(--mut)' }}>{t}</text>
);

function Legend({ x, y, items }: { x: number; y: number; items: [Kind, string][] }) {
  const xs = items.reduce<number[]>((acc, _it, i) => [...acc, i === 0 ? x : acc[i - 1] + 60 + items[i - 1][1].length * 8], []);
  return (
    <g>
      {items.map(([k, t], i) => (
        <g key={t}>
          <rect x={xs[i]} y={y - 12} width={18} height={18} rx={5} style={{ fill: KIND[k].fill, stroke: KIND[k].stroke }} strokeWidth={1.4} />
          <text x={xs[i] + 28} y={y + 2} fontFamily={FONT} fontSize={16} style={{ fill: 'var(--mut)' }}>{t}</text>
        </g>
      ))}
    </g>
  );
}

function Wrap({ children, label }: { children: ReactNode; label: string }) {
  return (
    <div className="dg-pane">
      <div className="dg-scroll">{children}</div>
      <span className="sr-only" style={{ position: 'absolute', width: 1, height: 1, overflow: 'hidden', clip: 'rect(0 0 0 0)' }}>{label}</span>
    </div>
  );
}

/* A · where everything runs */
export function ArchDiagram() {
  return (
    <Wrap label="Architecture: Unreal Engine and a Python gateway run on a MacBook; Llama 3 8B and OpenVLA-7B run on a GPU server, reached over an SSH tunnel on port 8001.">
      <svg className="dgm" viewBox="0 0 720 880" role="img" aria-hidden="true" style={{ '--mw': '560px' } as CSSProperties}>
        <Defs />
        <rect x={10} y={10} width={700} height={380} rx={22} fill="none" stroke="var(--b2)" strokeWidth={1.4} strokeDasharray="6 6" />
        <text x={40} y={55} fontFamily={FONT} fontWeight={600} fontSize={25} style={{ fill: 'var(--text)' }}>MacBook Air M5</text>
        <text x={40} y={80} fontFamily={FONT} fontSize={16} style={{ fill: 'var(--mut)' }}>simulation, no CUDA</text>
        <Box x={40} y={105} w={640} h={76} t="Unreal Engine 5.8" s="camera · Panda arm · success checks" k="data" />
        <Line d="M360 181 V 215" both />
        <Box x={40} y={215} w={640} h={150} t="Gateway (Python)" k="data" top />
        <text x={360} y={300} textAnchor="middle" fontFamily={FONT} fontSize={16} style={{ fill: 'var(--sec)' }}>PNG encode · inverse kinematics</text>
        <text x={360} y={325} textAnchor="middle" fontFamily={FONT} fontSize={16} style={{ fill: 'var(--sec)' }}>clamps · speed-up</text>
        <text x={360} y={350} textAnchor="middle" fontFamily={FONT} fontSize={16} style={{ fill: 'var(--sec)' }}>scripted expert · recorder</text>

        <Line d="M190 365 V 600" both />
        <Line d="M530 365 V 600" both />
        <rect x={262} y={450} width={196} height={50} rx={25} style={{ fill: 'var(--surf2)', stroke: 'var(--b2)' }} strokeWidth={1.2} />
        <text x={360} y={472} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={15} style={{ fill: 'var(--text)' }}>SSH tunnel</text>
        <text x={360} y={491} textAnchor="middle" fontFamily="var(--mono)" fontSize={14} style={{ fill: 'var(--mut)' }}>port 8001</text>

        <rect x={10} y={520} width={700} height={290} rx={22} fill="none" stroke="var(--b2)" strokeWidth={1.4} strokeDasharray="6 6" />
        <text x={40} y={565} fontFamily={FONT} fontWeight={600} fontSize={25} style={{ fill: 'var(--text)' }}>GPU server (RTX A6000)</text>
        <text x={40} y={590} fontFamily={FONT} fontSize={16} style={{ fill: 'var(--mut)' }}>PBS job, 48 GB</text>
        <Box x={40} y={610} w={300} h={110} t="Llama 3 8B (4-bit)" s="free text → task number" k="model" ts={19} />
        <Box x={380} y={610} w={300} h={110} t="OpenVLA-7B + LoRA" s="image + sentence → action" k="model" ts={19} />
        <text x={360} y={770} textAnchor="middle" fontFamily="var(--mono)" fontSize={14} style={{ fill: 'var(--mut)' }}>the adapter is chosen from the sentence</text>
        <Legend x={20} y={850} items={[['data', 'My code'], ['model', 'Neural models']]} />
      </svg>
    </Wrap>
  );
}

/* B · one request, step by step */
export function RequestFlow() {
  const top = [
    { t: '1 · Type a request', s: 'Unreal command box', k: 'code' as Kind },
    { t: '2 · Llama 3 routes', s: 'task 1–5, or refuse', k: 'model' as Kind },
    { t: '3 · Look up sentence', s: 'trained wording only', k: 'code' as Kind },
  ];
  const bot = [
    { t: '4 · Frame', s: '320×240 → 224×224', k: 'code' as Kind },
    { t: '5 · OpenVLA', s: '7-D hand action', k: 'model' as Kind },
    { t: '6 · IK solver', s: '7 joint targets', k: 'code' as Kind },
    { t: '7 · Arm moves', s: 'eased, then checked', k: 'code' as Kind },
  ];
  return (
    <Wrap label="One request: type, Llama routes to a task, look up the trained sentence, then every second capture a frame, OpenVLA predicts a 7-D action, IK solves joints and the arm moves, repeating until success holds for 10 steps.">
      <svg className="dgm" viewBox="0 0 1200 470" role="img" aria-hidden="true" style={{ '--mw': '760px' } as CSSProperties}>
        <Defs />
        <Label x={20} y={28} t="ONCE PER REQUEST" />
        {top.map((b, i) => <Box key={b.t} x={20 + i * 385} y={44} w={410 - 40 + 0} h={90} t={b.t} s={b.s} k={b.k} />)}
        <Line d="M390 89 H 405" />
        <Line d="M775 89 H 790" />
        <Line d="M975 134 V 190 H 147 V 244" />
        <Label x={20} y={228} t="EVERY STEP · ABOUT ONCE A SECOND" />
        {bot.map((b, i) => <Box key={b.t} x={20 + i * 308} y={246} w={255} h={90} t={b.t} s={b.s} k={b.k} />)}
        <Line d="M275 291 H 328" />
        <Line d="M583 291 H 636" />
        <Line d="M891 291 H 944" />
        <Line d="M1071 336 V 390 H 147 V 340" />
        <text x={600} y={425} textAnchor="middle" fontFamily={FONT} fontSize={15} style={{ fill: 'var(--sec)' }}>repeat until the success check holds for 10 steps (cap 600)</text>
        <Legend x={20} y={455} items={[['code', 'Code'], ['model', 'Neural model']]} />
      </svg>
    </Wrap>
  );
}

/* C · how the model was built */
export function TrainFlow() {
  const top = [
    { t: '1 · Scripted expert', s: 'uses true object poses' },
    { t: '2 · DART recording', s: '1,000 noisy demos' },
    { t: '3 · Export', s: '67,900 frames' },
  ];
  const bot = [
    { t: '4 · QLoRA fine-tune', s: 'r = 32 · 110.8M params' },
    { t: '5 · Offline eval', s: '5,330 held-out frames' },
    { t: '6 · Serve', s: 'bf16 · routed adapters' },
  ];
  return (
    <Wrap label="How the model was built: scripted expert, DART recording, export to 67,900 frames, then QLoRA fine-tune, offline evaluation on held-out frames, and serving with routed adapters.">
      <svg className="dgm" viewBox="0 0 1200 370" role="img" aria-hidden="true" style={{ '--mw': '760px' } as CSSProperties}>
        <Defs />
        {top.map((b, i) => <Box key={b.t} x={20 + i * 385} y={16} w={370} h={90} t={b.t} s={b.s} k="data" />)}
        <Line d="M390 61 H 405" />
        <Line d="M775 61 H 790" />
        <Line d="M975 106 V 150 H 205 V 196" />
        {bot.map((b, i) => <Box key={b.t} x={20 + i * 385} y={198} w={370} h={90} t={b.t} s={b.s} k="model" />)}
        <Line d="M390 243 H 405" />
        <Line d="M775 243 H 790" />
        <Legend x={20} y={345} items={[['data', 'Data steps'], ['model', 'Model steps']]} />
      </svg>
    </Wrap>
  );
}

/* E · inside OpenVLA */
export function ModelDiagram() {
  return (
    <Wrap label="Inside OpenVLA: the camera image goes through DINOv2 and SigLIP, features are joined per patch and projected into Llama 2 word space; the text instruction is tokenised; Llama 2 7B with LoRA adapters reads both and writes 7 action tokens, which are de-tokenised to a 7-D action.">
      <svg className="dgm" viewBox="0 0 720 800" role="img" aria-hidden="true" style={{ '--mw': '560px' } as CSSProperties}>
        <Defs />
        <Box x={10} y={10} w={320} h={64} t="Camera image" s="224×224 RGB, one frame" />
        <Box x={400} y={10} w={310} h={64} t="Text instruction" s="“What should the robot do?”" />
        <Line d="M170 74 V 118" />
        <Label x={190} y={104} t="two encoders, same image" />
        <Box x={10} y={120} w={150} h={70} t="DINOv2" s="shapes" k="model" />
        <Box x={180} y={120} w={150} h={70} t="SigLIP" s="meaning" k="model" />
        <Line d="M85 190 V 232" />
        <Line d="M255 190 V 232" />
        <Box x={10} y={234} w={320} h={68} t="Join features per patch" s="256 patches, both views" k="data" />
        <Line d="M170 302 V 344" />
        <Box x={10} y={346} w={320} h={68} t="MLP projector" s="to Llama word space" k="model" />
        <Line d="M555 74 V 120" />
        <Box x={400} y={122} w={310} h={64} t="Llama tokenizer" s="text → token embeddings" />
        <Line d="M555 186 V 470" />
        <Line d="M170 414 V 470" />
        <Label x={20} y={452} t="image path" />
        <Label x={565} y={452} t="text path" />
        <Box x={60} y={472} w={600} h={96} t="Llama 2 7B · LoRA adapters live here" s="256 image + prompt tokens in, action tokens out" k="model" />
        <Line d="M360 568 V 610" />
        <Box x={60} y={612} w={600} h={66} t="7 action tokens" s="one per dimension" k="data" />
        <Line d="M360 678 V 710" />
        <Box x={60} y={712} w={600} h={66} t="De-tokenise to a 7-D action" s="token → bin → value in [q01, q99]" k="data" />
      </svg>
    </Wrap>
  );
}

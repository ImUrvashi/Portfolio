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

function Box({ x, y, w, h, t, s, k = 'code', ts = 22, top }: { x: number; y: number; w: number; h: number; t: string; s?: string; k?: Kind; ts?: number; top?: boolean }) {
  const c = KIND[k];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={14} style={{ fill: c.fill, stroke: c.stroke }} strokeWidth={1.4} />
      <text x={x + w / 2} y={top ? y + 38 : y + (s ? h / 2 - 4 : h / 2 + 6)} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={ts} style={{ fill: c.title }}>{t}</text>
      {s && <text x={x + w / 2} y={y + h / 2 + 20} textAnchor="middle" fontFamily={FONT} fontSize={18} style={{ fill: c.sub }}>{s}</text>}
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
      <svg className="dgm" viewBox="0 0 1200 385" role="img" aria-hidden="true" style={{ '--mw': '760px' } as CSSProperties}>
        <Defs />
        <rect x={10} y={10} width={520} height={320} rx={22} fill="none" stroke="var(--b2)" strokeWidth={1.4} strokeDasharray="6 6" />
        <text x={40} y={50} fontFamily={FONT} fontWeight={600} fontSize={25} style={{ fill: 'var(--text)' }}>MacBook Air M5</text>
        <text x={40} y={74} fontFamily={FONT} fontSize={16} style={{ fill: 'var(--mut)' }}>simulation, no CUDA</text>
        <Box x={40} y={92} w={460} h={70} t="Unreal Engine 5.8" s="camera · Panda arm · success checks" k="data" />
        <Line d="M270 162 V 192" both />
        <Box x={40} y={192} w={460} h={110} t="Gateway (Python)" s="inverse kinematics · safety clamps" k="data" top />

        <Line d="M500 225 H 575 V 155 H 698" both />
        <Line d="M500 265 H 698" both />
        <text x={600} y={296} textAnchor="middle" fontFamily={FONT} fontWeight={600} fontSize={16} style={{ fill: 'var(--text)' }}>SSH tunnel</text>
        <text x={600} y={316} textAnchor="middle" fontFamily="var(--mono)" fontSize={14} style={{ fill: 'var(--mut)' }}>port 8001</text>

        <rect x={670} y={10} width={520} height={320} rx={22} fill="none" stroke="var(--b2)" strokeWidth={1.4} strokeDasharray="6 6" />
        <text x={700} y={50} fontFamily={FONT} fontWeight={600} fontSize={25} style={{ fill: 'var(--text)' }}>GPU server</text>
        <text x={700} y={74} fontFamily={FONT} fontSize={16} style={{ fill: 'var(--mut)' }}>one 48 GB card</text>
        <Box x={700} y={110} w={460} h={90} t="Llama 3 8B" s="text → task 1–5" k="model" ts={22} />
        <Box x={700} y={220} w={460} h={90} t="OpenVLA-7B + LoRA" s="image + sentence → action" k="model" ts={22} />
        <Legend x={20} y={368} items={[['data', 'My code'], ['model', 'Neural models']]} />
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
        <Label x={175} y={228} t="EVERY STEP · ABOUT ONCE A SECOND" />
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

'use client';

import { useState } from 'react';

/* ---------- the value graph, forward and backward ---------- */

type Node = { id: string; x: number; y: number; data: string; grad: string };
const NODES: Node[] = [
  { id: 'w', x: 10, y: 30, data: '0.500', grad: '0.141' },
  { id: 'x', x: 10, y: 140, data: '2.000', grad: '0.035' },
  { id: 'wx', x: 300, y: 85, data: '1.000', grad: '0.071' },
  { id: 'b', x: 300, y: 185, data: '1.000', grad: '0.071' },
  { id: 'z', x: 590, y: 135, data: '2.000', grad: '0.071' },
  { id: 'o', x: 880, y: 135, data: '0.964', grad: '1.000' },
];
const OPS = [
  { k: '×', x: 250, y: 107 },
  { k: '+', x: 540, y: 157 },
  { k: 'tanh', x: 830, y: 157 },
];
const EDGES = [
  'M180 52 C 210 52, 215 100, 228 105',
  'M180 162 C 210 162, 215 114, 228 109',
  'M272 107 L 300 107',
  'M470 107 C 500 107, 505 150, 518 155',
  'M470 207 C 500 207, 505 164, 518 159',
  'M562 157 L 590 157',
  'M760 157 L 806 157',
  'M854 157 L 880 157',
];
const W = 170, H = 44;

const CODE = `w = Value(0.5, label='w')
x = Value(2, label='x')
b = Value(1, label='b')
wx = w * x
z = wx + b
o = z.tanh()
o.backward()`;

export function ValueGraph() {
  const [mode, setMode] = useState<'fwd' | 'bwd'>('fwd');
  const bwd = mode === 'bwd';
  return (
    <div className="lg-panel lg-graph">
      <div className="lg-graph-side">
        <div className="lbl">the playground preset</div>
        <pre className="lg-code">{CODE}</pre>
      </div>
      <div className="lg-graph-main">
        <div className="lg-tabs" role="tablist" aria-label="Pass">
          <button role="tab" aria-selected={!bwd} className={!bwd ? 'on' : ''} onClick={() => setMode('fwd')}>Forward pass</button>
          <button role="tab" aria-selected={bwd} className={bwd ? 'on' : ''} onClick={() => setMode('bwd')}>Backprop</button>
        </div>
        <div className="lg-graph-scroll">
          <svg viewBox="0 0 1060 240" className={`lg-svg ${bwd ? 'is-bwd' : 'is-fwd'}`} role="img"
            aria-label={bwd
              ? 'Backprop on tanh(w·x + b): o.grad is 1, z, wx and b get 0.071, w gets 0.141 and x gets 0.035.'
              : 'Forward pass on tanh(w·x + b) with w 0.5, x 2 and b 1: wx is 1, z is 2 and o is 0.964.'}>
            {EDGES.map((d) => <path key={d} d={d} className="lg-edge" />)}
            {OPS.map((o) => (
              <g key={o.k}>
                <circle cx={o.x} cy={o.y} r={o.k === 'tanh' ? 24 : 20} className="lg-op" />
                <text x={o.x} y={o.y + 5} textAnchor="middle" className="lg-op-t">{o.k}</text>
              </g>
            ))}
            {NODES.map((n) => (
              <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
                <rect width={W} height={H} rx={8} className={`lg-node${n.id === 'o' ? ' is-out' : ''}`} />
                <line x1={36} y1={0} x2={36} y2={H} className="lg-div" />
                <line x1={103} y1={0} x2={103} y2={H} className="lg-div" />
                <text x={18} y={27} textAnchor="middle" className="lg-id">{n.id}</text>
                <text x={69} y={20} textAnchor="middle" className="lg-k">data</text>
                <text x={69} y={35} textAnchor="middle" className="lg-v lg-data">{n.data}</text>
                <text x={136} y={20} textAnchor="middle" className="lg-k">grad</text>
                <text x={136} y={35} textAnchor="middle" className="lg-v lg-grad">{bwd ? n.grad : '0'}</text>
              </g>
            ))}
          </svg>
        </div>
        <p className="lg-status">
          {bwd
            ? <>✓ Every node now has its gradient. It starts at <b>o.grad = 1</b> and runs the chain rule backward.</>
            : <>✓ Forward pass complete. Values fill in from the inputs, and <b>o = 0.964</b>.</>}
        </p>
      </div>
    </div>
  );
}

/* ---------- the game: journey, a question, the bosses ---------- */

const CHAPTERS = [
  { k: 'Derivative Village', xp: 0 },
  { k: 'Graph Forest', xp: 100 },
  { k: 'Chain Rule Caverns', xp: 200 },
  { k: 'Backprop Temple', xp: 350 },
  { k: 'Neural Academy', xp: 500 },
  { k: 'MLP Fortress', xp: 700 },
];

export function Journey() {
  return (
    <div className="lg-panel lg-journey">
      <div className="lg-stats">
        <div><b className="acc">1</b><span>day streak</span></div>
        <div><b style={{ color: 'var(--red)' }}>♥♥♥</b><span>hearts</span></div>
        <div><b>0</b><span>total XP</span></div>
        <div><b style={{ color: 'var(--violet)' }}>0</b><span>badges</span></div>
      </div>
      <div className="lbl">your journey</div>
      <ol className="lg-chapters">
        {CHAPTERS.map((c, i) => (
          <li key={c.k} className={i === 0 ? 'is-open' : ''}>
            <span className="mono">{String(i + 1).padStart(2, '0')}</span>
            <b>{c.k}</b>
            <span className="mono lg-xp">{i === 0 ? '▶ 0/3' : `🔒 ${c.xp} XP`}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Question() {
  return (
    <div className="lg-panel lg-q">
      <div className="lbl">derivative village · question 1 of 3</div>
      <p className="lg-hint">The derivative measures how fast a function changes. For f(x) = xⁿ, it’s n·xⁿ⁻¹.</p>
      <h3>f(x) = x². What is the derivative at x = 4?</h3>
      <div className="lg-mini" aria-hidden="true">
        <span className="lg-chip">x · data 4.0</span><i>→</i><span className="lg-opc">**2</span><i>→</i><span className="lg-chip">data 16.0</span>
      </div>
      <ul className="lg-opts">
        {['2', '4', '8', '16'].map((o) => (
          <li key={o} className={o === '8' ? 'is-right' : ''}><span className="mono">{o}</span>{o === '8' && <em>✓ correct · +25 XP</em>}</li>
        ))}
      </ul>
      <p className="lg-foot">A wrong answer costs a heart. They refill every day.</p>
    </div>
  );
}

const BOSSES = [
  { name: 'Vanishing Gradient Dragon', line: 'Lurks in deep networks. Pick the activation that keeps your gradients alive.', opts: ['Sigmoid', 'Tanh', 'ReLU'], win: 'ReLU' },
  { name: 'Exploding Gradient Titan', line: 'Grows stronger with every layer. Find a way to tame the gradients.', opts: ['Add more layers', 'Use gradient clipping', 'Increase learning rate'], win: 'Use gradient clipping' },
];

export function Bosses() {
  return (
    <div className="lg-panel lg-boss">
      {BOSSES.map((b) => (
        <div key={b.name} className="lg-boss-one">
          <div className="lg-boss-h"><b>⚔ {b.name}</b><span className="mono">+100 XP</span></div>
          <p>{b.line}</p>
          <ul className="lg-weap">
            {b.opts.map((o) => <li key={o} className={o === b.win ? 'is-right' : ''}>{o}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}

/* ---------- training: network, loss, decision surface ---------- */

const LAYERS = [2, 4, 4, 1];
const LX = [30, 130, 230, 320];
const ly = (n: number, i: number) => 100 + (i - (n - 1) / 2) * 44;
/* a fixed pattern of signs and sizes so the drawing reads like the app's */
const wgt = (a: number, b: number, c: number) => {
  const v = Math.sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453;
  return v - Math.floor(v) - 0.5;
};

function Network() {
  const lines: { d: string; s: number; pos: boolean }[] = [];
  LAYERS.slice(0, -1).forEach((n, l) => {
    for (let i = 0; i < n; i++) for (let j = 0; j < LAYERS[l + 1]; j++) {
      const v = wgt(l, i, j);
      lines.push({ d: `M${LX[l]} ${ly(n, i)} L${LX[l + 1]} ${ly(LAYERS[l + 1], j)}`, s: 0.6 + Math.abs(v) * 4, pos: v > 0 });
    }
  });
  return (
    <svg viewBox="0 0 350 200" className="lg-net" role="img" aria-label="A 2 → 4 → 4 → 1 network. Blue lines are positive weights, orange are negative, and thicker means larger.">
      {lines.map((e, k) => <path key={k} d={e.d} strokeWidth={e.s} className={e.pos ? 'pos' : 'neg'} />)}
      {LAYERS.map((n, l) => Array.from({ length: n }, (_, i) => (
        <circle key={`${l}${i}`} cx={LX[l]} cy={ly(n, i)} r={l === 3 ? 13 : 11} className={l === 0 ? 'in' : l === 3 ? 'out' : 'hid'} />
      )))}
    </svg>
  );
}

/* the shape of the real run: a drop, one spike near epoch 18, then flat at zero */
const LOSS = [3.5, 3.2, 2.9, 2.6, 2.3, 2.0, 1.8, 1.6, 1.4, 1.25, 1.1, 1.0, 0.95, 0.9, 1.4, 4.2, 9.1, 3.0, 0.9, 0.6, 0.45, 0.32, 0.22, 0.15, 0.1, 0.07, 0.05, 0.03, 0.02, 0.01];
function Loss() {
  const pts = LOSS.map((v, i) => {
    const ep = i < 25 ? i : 25 + (i - 25) * 19;
    return `${20 + (ep / 120) * 320},${170 - (v / 10) * 150}`;
  }).concat(['340,170']).join(' ');
  return (
    <svg viewBox="0 0 350 200" className="lg-loss" role="img" aria-label="Training loss over 120 epochs: it falls, spikes once near epoch 18, then drops to zero.">
      {[0, 2, 4, 6, 8].map((v) => <line key={v} x1={20} x2={340} y1={170 - (v / 10) * 150} y2={170 - (v / 10) * 150} className="grid" />)}
      <polyline points={pts} className="curve" />
      <text x={20} y={192} className="ax">0</text><text x={180} y={192} textAnchor="middle" className="ax">epoch</text><text x={340} y={192} textAnchor="end" className="ax">120</text>
    </svg>
  );
}

const N = 16;
function Surface() {
  const cells = [];
  for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) {
    const x = -0.5 + (c + 0.5) * (2 / N), y = 1.5 - (r + 0.5) * (2 / N);
    const v = -Math.tanh(8 * (x - 0.5) * (y - 0.5));
    cells.push(<rect key={`${r}-${c}`} x={c * 12.5} y={r * 12.5} width={12.5} height={12.5} shapeRendering="crispEdges" className={v > 0 ? "p" : "n"} style={{ fillOpacity: 0.15 + Math.abs(v) * 0.75 }} />);
  }
  const at = (v: number) => (v + 0.5) * 100;
  return (
    <svg viewBox="0 0 200 200" className="lg-surf" role="img" aria-label="Decision surface for XOR: (0,1) and (1,0) land on one side, (0,0) and (1,1) on the other.">
      {cells}
      {[[0, 0, -1], [0, 1, 1], [1, 0, 1], [1, 1, -1]].map(([x, y, t]) => (
        <circle key={`${x}${y}`} cx={at(x)} cy={200 - at(y)} r={7} className={t > 0 ? 'dp' : 'dn'} />
      ))}
    </svg>
  );
}

export function Training() {
  return (
    <div className="lg-panel lg-train">
      <div className="lg-metrics">
        <div><span>epoch</span><b>120/120</b></div>
        <div><span>loss</span><b className="acc">0.0000</b></div>
        <div><span>network</span><b>2 → 4 → 4 → 1</b></div>
        <div><span>parameters</span><b>37</b></div>
      </div>
      <div className="lg-train-g">
        <figure><figcaption className="lbl">network</figcaption><Network /></figure>
        <figure><figcaption className="lbl">training loss</figcaption><Loss /></figure>
        <figure><figcaption className="lbl">decision surface</figcaption><Surface /></figure>
      </div>
      <p className="lg-status">✓ Converged. Final loss = 0.0000, with tanh, lr 0.05 and 120 epochs on my engine.</p>
    </div>
  );
}

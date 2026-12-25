/* clean.py, step by step. Counts are from the notebook's rejection table. */
const CLEAN = [
  { n: '1', t: 'Normalise the text', r: 'Curly quotes become straight, long dashes become -, … becomes ..., stray backslashes go, repeated spaces collapse to one.', out: 0 },
  { n: '2', t: 'Printable ASCII only', r: 'Any character outside codes 32 to 127 rejects the story. Newlines stay, as paragraph breaks.', out: 1282 },
  { n: '3', t: 'No banned characters', r: '< > / * = _ & @ ~ # % [ ] + ( )  These point to HTML, chat templates or code that slipped in.', out: 720 },
  { n: '4', t: 'At least 100 characters', r: 'Drops empty rows and fragments too short to learn from.', out: 238 },
  { n: '5', t: 'Ends like a sentence', r: 'The last character has to be . ! " or ? so every story is complete.', out: 10456 },
];

export function CleanSteps() {
  return (
    <figure className="lg-panel slm-clean" aria-label="clean.py takes 2,745,330 GPT-4 stories through five checks and keeps 2,732,634.">
      <div className="slm-io"><span className="lbl">in</span><b>2,745,330</b><span>GPT-4 stories from TinyStories</span></div>
      <ol>
        {CLEAN.map((c) => (
          <li key={c.n}>
            <span className="mono slm-n">{c.n}</span>
            <div><b>{c.t}</b><p>{c.r}</p></div>
            <div className="slm-out">
              {c.out ? <><span className="mono">−{c.out.toLocaleString('en-US')}</span><i style={{ width: `${Math.max(4, (c.out / 10456) * 100)}%` }} /></> : <span className="mono slm-fix">fixes, keeps all</span>}
            </div>
          </li>
        ))}
      </ol>
      <div className="slm-io is-out"><span className="lbl">out</span><b>2,732,634</b><span>stories, 12,696 rejected (0.46%), 74 distinct characters left</span></div>
    </figure>
  );
}

/* the model reads x and has to predict y, the same window one token later */
const WORDS = ['Once', 'upon', 'a', 'time', 'there', 'was', 'a'];
export function Shift() {
  return (
    <div className="lg-panel slm-shift" aria-label="The input window x and the target y are the same tokens, with y shifted one place to the left.">
      <div className="lbl">one window, shown as words</div>
      <div className="slm-row"><span className="mono">x</span>{WORDS.slice(0, 6).map((w, i) => <span key={i} className="slm-tok">{w}</span>)}</div>
      <div className="slm-row"><span className="mono">y</span>{WORDS.slice(1).map((w, i) => <span key={i} className="slm-tok is-y">{w}</span>)}</div>
      <p className="vx-sub">At every position the target is simply the next token, so one 128-token window gives 128 training examples at once.</p>
    </div>
  );
}

type Box = { t: string; s?: string; k?: 'hot' | 'add' | 'io' };
const MODEL: Box[] = [
  { t: 'Token ids', s: 'batch 32 × 128 tokens', k: 'io' },
  { t: 'Token embedding + position embedding', s: '50,257 × 384  and  128 × 384, added' },
  { t: 'Dropout 0.1' },
  { t: 'Transformer block × 6', s: 'shape stays 32 × 128 × 384', k: 'hot' },
  { t: 'Final LayerNorm' },
  { t: 'lm_head', s: '384 → 50,257, shares its weights with the token embedding' },
  { t: 'Logits → cross-entropy with y', s: 'one score per vocabulary word, per position', k: 'io' },
];
const BLOCK: Box[] = [
  { t: 'x', s: '32 × 128 × 384', k: 'io' },
  { t: 'LayerNorm' },
  { t: 'Causal self-attention', s: 'c_attn 384 → 1,152 gives Q, K, V · 6 heads × 64 · softmax(QKᵀ / √64 + mask) V · c_proj 384 → 384' },
  { t: '+ x', s: 'residual', k: 'add' },
  { t: 'LayerNorm' },
  { t: 'MLP', s: '384 → 1,536 · GELU · 1,536 → 384' },
  { t: '+ x', s: 'residual', k: 'add' },
];

const Stack = ({ items, label }: { items: Box[]; label: string }) => (
  <div className="slm-col">
    <div className="vx-flow-l">{label}</div>
    <ol className="slm-stack">
      {items.map((b, i) => (
        <li key={i} className={`slm-box${b.k ? ` is-${b.k}` : ''}`}><b>{b.t}</b>{b.s && <span>{b.s}</span>}</li>
      ))}
    </ol>
  </div>
);

export function ModelDiagram() {
  return (
    <figure className="slm-arch" aria-label="The full model on the left and the inside of one transformer block on the right.">
      <Stack items={MODEL} label="the whole model" />
      <Stack items={BLOCK} label="inside one block" />
    </figure>
  );
}

/* train.bin: written once in shards, read as random windows */
const WINDOWS = [{ l: 9, w: 7 }, { l: 41, w: 7 }, { l: 74, w: 7 }];
export function Memmap() {
  return (
    <figure className="lg-panel slm-mm" aria-label="train.bin is written once as 1,024 shards placed end to end, then every batch reads 32 random 128-token windows from it.">
      <div className="lbl">write once · 1,024 shards, end to end</div>
      <div className="slm-strip">
        {Array.from({ length: 32 }, (_, i) => <span key={i} className={i % 2 ? 'is-alt' : ''} />)}
      </div>
      <div className="slm-strip-k mono"><span>shard 0</span><span>train.bin · uint16 · on disk</span><span>shard 1,023</span></div>
      <div className="lbl slm-mm-gap">read every batch · 32 random windows of 128 tokens</div>
      <div className="slm-strip is-read">
        {WINDOWS.map((w, i) => <i key={i} style={{ left: `${w.l}%`, width: `${w.w}%` }} />)}
      </div>
      <div className="slm-strip-k mono"><span>offset = randint(0, len − 128)</span><span>x = data[offset : offset + 128]</span><span>y = data[offset + 1 : offset + 129]</span></div>
    </figure>
  );
}

/* attention, the way the notebook codes it, with the shapes from its comments */
const ATTN = [
  { t: 'One projection', c: 'self.c_attn(x)', s: '32 × 128 × 1,152' },
  { t: 'Split into Q, K, V', c: '.split(384, dim=2)', s: '3 × (32 × 128 × 384)' },
  { t: 'Six heads of 64', c: '.view(B, T, 6, 64).transpose(1, 2)', s: '32 × 6 × 128 × 64' },
  { t: 'Scaled scores', c: '(q @ k.transpose(-2, -1)) / √64', s: '32 × 6 × 128 × 128' },
  { t: 'Hide the future', c: 'masked_fill(mask == 0, −inf)', s: '32 × 6 × 128 × 128', hot: true },
  { t: 'Softmax, dropout', c: 'F.softmax(att, dim=-1)', s: 'each row sums to 1' },
  { t: 'Mix the values', c: 'att @ v', s: '32 × 6 × 128 × 64' },
  { t: 'Merge the heads', c: '.transpose(1, 2).view(B, T, 384)', s: '32 × 128 × 384' },
  { t: 'Project back', c: 'self.c_proj(y), dropout', s: '32 × 128 × 384' },
];
const MW = ['Once', 'upon', 'a', 'time', 'there', 'was'];

export function AttentionSteps() {
  return (
    <ol className="lg-panel slm-attn" aria-label="Causal self-attention in nine steps, with the tensor shape after each step.">
      {ATTN.map((a, i) => (
        <li key={i} className={a.hot ? 'is-hot' : ''}>
          <span className="mono slm-n">{i + 1}</span>
          <b>{a.t}</b>
          <code>{a.c}</code>
          <span className="mono slm-shape">{a.s}</span>
        </li>
      ))}
    </ol>
  );
}

export function CausalMask() {
  return (
    <figure className="lg-panel slm-mask" aria-label="A causal mask: each word can attend to itself and the words before it, never the words after.">
      <div className="lbl">the causal mask · who can see whom</div>
      <div className="slm-grid" style={{ gridTemplateColumns: `52px repeat(${MW.length}, minmax(0, 1fr))` }}>
        <span />
        {MW.map((w) => <span key={w} className="mono slm-gk">{w}</span>)}
        {MW.map((r, i) => [
          <span key={`r${i}`} className="mono slm-gk is-row">{r}</span>,
          ...MW.map((_, j) => <span key={`${i}${j}`} className={`slm-cell${j <= i ? ' is-on' : ''}`} />),
        ])}
      </div>
      <p className="vx-sub">Row = the token doing the looking. Cells above the diagonal get −inf before the softmax, so their weight is exactly zero.</p>
    </figure>
  );
}

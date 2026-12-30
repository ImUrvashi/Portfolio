import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';
import { CleanSteps, Shift, ModelDiagram, Memmap, AttentionSteps, CausalMask } from './SLMViz';

const p = PROJECTS.find((x) => x.slug === 'slm')!;

const Pt = ({ t, d, s = 's4' }: { t: string; d: string; s?: string }) => (
  <div className={`vx-pt ${s}`}><h3>{t}</h3><p>{d}</p></div>
);

function Head({ n, k, title, lead }: { n: string; k: string; title: React.ReactNode; lead?: string }) {
  return (
    <header className="vx-head">
      <div className="vx-k">{n} · {k}</div>
      <h2>{title}</h2>
      {lead && <p className="vx-lead">{lead}</p>}
    </header>
  );
}

type Step = { n: string; t: string; s: string; hot?: boolean };
function Flow({ label, steps, foot, aria }: { label: string; steps: Step[]; foot?: string; aria: string }) {
  return (
    <figure className="vx-flow" aria-label={aria}>
      <div className="vx-flow-top"><span className="vx-flow-l">{label}</span></div>
      <ol className="vx-g vx-flow-row">
        {steps.map((b) => (
          <li key={b.n} className={`vx-step s3${b.hot ? ' is-model' : ''}`}>
            <span className="mono">{b.n}</span><b>{b.t}</b><span className="vx-step-s">{b.s}</span>
          </li>
        ))}
      </ol>
      {foot && <div className="vx-flow-foot"><span>{foot}</span></div>}
    </figure>
  );
}

const OVERVIEW: Step[] = [
  { n: '01', t: 'Input', s: '2.75M GPT-4 stories, cleaned by clean.py' },
  { n: '02', t: 'Preprocessing', s: 'GPT-2 tokens in one file, cut into random 128-token windows' },
  { n: '03', t: 'Model', s: '6-block GPT, 30M parameters, trained 25,000 iterations', hot: true },
  { n: '04', t: 'Output', s: 'one sampled token at a time, decoded back to text' },
];

const PREP: Step[] = [
  { n: '01', t: 'Clean text', s: '2,732,634 stories, split into train, val and test' },
  { n: '02', t: 'GPT-2 BPE', s: '"Hello world!" → [15496, 995, 0], 8 processes at once' },
  { n: '03', t: 'train.bin', s: 'every id is below 2¹⁶, so uint16, written in 1,024 shards to a memmap' },
  { n: '04', t: 'get_batch', s: '32 random offsets → x and y, each 32 × 128, pinned and sent to the GPU', hot: true },
];

const TRAIN: Step[] = [
  { n: '01', t: 'Batch', s: 'get_batch("train"), 32 × 128 tokens' },
  { n: '02', t: 'Forward in bf16', s: 'logits and loss under autocast, loss divided by 32' },
  { n: '03', t: 'Backward', s: 'gradients add up over 32 batches' },
  { n: '04', t: 'Update', s: 'clip to 0.5, AdamW step, scheduler step, zero the gradients', hot: true },
];

const GEN: Step[] = [
  { n: '01', t: 'Encode the prompt', s: 'GPT-2 BPE, same as training' },
  { n: '02', t: 'Forward', s: 'last 128 tokens in, logits for the last position only' },
  { n: '03', t: 'Shape the odds', s: 'divide by temperature, optional top-k, softmax' },
  { n: '04', t: 'Sample and append', s: 'draw one token, add it to the end, go again', hot: true },
];

export default function SLMStory() {
  return (
    <div className="vx">
      <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>

      {/* hero */}
      <section className="vx-wrap vx-hero vx-g">
        <div className="vx-hero-vid"><DemoWindow p={p} host="notebook · generate()" /></div>
        <div className="vx-hero-txt">
          <div className="vx-k">language model · pre-training · 2026</div>
          <h1>A small GPT,<br />written <span className="it acc">by hand.</span></h1>
          <p className="vx-lead">I wrote a GPT-style language model from scratch in PyTorch and pre-trained it on 2.7 million short stories. It has about 30 million parameters, and I trained it for 25,000 iterations on one RTX A6000, which took 22 minutes.</p>
          <div className="vx-btns">
            <a href={p.repo} className="btn-solid" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <dl className="vx-facts">
            <div><dt>model</dt><dd>30M params · 6 layers</dd></div>
            <div><dt>data</dt><dd>2.73M TinyStories</dd></div>
            <div><dt>result</dt><dd>val loss 2.95</dd></div>
          </dl>
        </div>
      </section>

      {/* 01 · why */}
      <section className="vx-wrap vx-sec">
        <Head n="01" k="why" title="I wanted to know what’s inside a GPT."
          lead="Calling a library would have trained a model, but I wouldn’t have learnt much. So I went through a GPT one piece at a time, used nanoGPT as my reference, and rebuilt each part myself with notes in the notebook: the data on disk, the batches, LayerNorm, attention, the MLP, the residual block, the training loop and the sampler. This page follows the same path, from raw stories to generated text." />
        <Flow label="the whole pipeline" steps={OVERVIEW}
          aria="Input stories are cleaned, tokenized into one file and cut into windows, fed to a 6-block GPT, and the output is sampled one token at a time." />
      </section>

      {/* 02 · input */}
      <section className="vx-wrap vx-sec">
        <Head n="02" k="input" title="What clean.py keeps, and what it throws out."
          lead="TinyStories has about 5 million short stories written by GPT-3.5 and GPT-4. I used the GPT-4 half, run through Karpathy’s clean.py. Before training on it I went through what the script does and wrote it up in the notebook. It runs five checks on every story." />
        <div className="vx-g">
          <div className="s8"><CleanSteps /></div>
          <div className="vx-stack s4">
            <Pt s="" t="Most rejects are unfinished" d="10,456 of the 12,696 rejects fail the last check and don’t end in . ! &quot; or ?. Only 720 had characters that look like code or markup." />
            <Pt s="" t="A tiny alphabet" d="What’s left uses 74 characters: letters, digits, newline, space and ! &quot; $ , - . : ; ? '. The model never sees an odd symbol." />
            <Pt s="" t="Fixed splits" d="The data comes pre-shuffled, so the first 10,000 stories are test, the next 10,000 validation, and the other 2,712,634 train." />
          </div>
        </div>
      </section>

      {/* 03 · preprocessing */}
      <section className="vx-wrap vx-sec">
        <Head n="03" k="preprocessing" title="From stories to batches of token ids."
          lead="Tokenizing 2.7 million stories is slow, so I do it once, write every split to a single binary file, and skip the step if the files already exist." />
        <Flow label="text → tokens → file → batch" steps={PREP}
          aria="Clean text is tokenized with GPT-2 BPE, written as uint16 into train.bin, and get_batch cuts random windows from it." />
        <div className="vx-g vx-row">
          <div className="s8"><Memmap /></div>
          <div className="vx-stack s4">
            <Pt s="" t="2 bytes a token" d="The largest GPT-2 id is 50,256, below 2¹⁶, so every id fits in a uint16. That’s a quarter of the space int64 would take." />
            <Pt s="" t="Sized before writing" d="I add up every story’s token count first, create a memmap of exactly that length, then write 1,024 shards of about 2,650 stories each at a moving pointer, and flush at the end." />
            <Pt s="" t="Read-only, reopened every batch" d="Training opens the file in mode r, so the OS only loads the slices a batch touches. I recreate the memmap for each batch, which avoids a memory leak when one stays open." />
          </div>
        </div>
        <div className="vx-g vx-row">
          <Pt t="Windows, not stories" d="get_batch ignores story boundaries. It draws 32 random offsets and builds every window in one indexing step instead of a Python loop." />
          <Pt t="int64 at the last moment" d="The file stays uint16. Only the sliced windows are turned into int64, because the embedding lookup needs long indices, and then pinned so the copy to the GPU doesn’t block the CPU." />
          <div className="s4"><Shift /></div>
        </div>
      </section>

      {/* 04 · model */}
      <section className="vx-wrap vx-sec">
        <Head n="04" k="model" title="Six transformer blocks, written from scratch."
          lead="Every layer is my own class: LayerNorm, CausalSelfAttention, MLP, Block and GPT. Attention lets tokens share information; the MLP then works on each token on its own." />
        <ModelDiagram />
        <div className="vx-g vx-row">
          <Pt t="My own LayerNorm" d="nn.LayerNorm wouldn’t let me switch off the bias, so I wrote my own. The scale starts at 1 and the shift at 0, so at the start it only normalises each token’s 384 features." />
          <Pt t="Pre-norm residuals" d="Each block normalises first and adds its input back after attention and after the MLP. That short path for gradients is what makes stacking six blocks stable." />
          <Pt t="Two tricks from GPT-2" d="The token embedding and lm_head share one matrix, which saves 19.3M parameters. Each c_proj starts with a smaller spread, 0.02 / √12, so the residual stream doesn’t grow with depth." />
        </div>
        <div className="vx-flow-foot"><span>6 blocks × 1.77M + 19.3M shared embedding + 49K positions ≈ 30.0M parameters</span></div>
      </section>

      {/* 05 · attention */}
      <section className="vx-wrap vx-sec">
        <Head n="05" k="attention" title="Attention, one tensor shape at a time."
          lead="This was the part I most wanted to understand, so I coded it twice: once with PyTorch’s flash attention kernel and once by hand as the fallback. I wrote the tensor shape into the comments after every line." />
        <div className="vx-g">
          <div className="s8"><AttentionSteps /></div>
          <div className="s4"><CausalMask /></div>
        </div>
        <div className="vx-g vx-row">
          <Pt t="Query, key, value" d="Query is what a token is looking for, key is what it can be matched on, and value is what it hands over once matched. One 384 → 1,152 layer makes all three in a single matrix multiply." />
          <Pt t="Why divide by √64" d="Dot products grow with the head size. Scaling by √64 keeps the scores small enough that the softmax doesn’t collapse onto one token early in training." />
          <Pt t="Six heads, one output" d="Each head attends on its own 64 features. Merging them back to 384 and passing through c_proj lets the block combine what the six heads found." />
        </div>
      </section>

      {/* 06 · training */}
      <section className="vx-wrap vx-sec">
        <Head n="06" k="training" title="25,000 iterations on one A6000."
          lead="Each update sees 32 batches of 32 × 128 tokens, 131,072 tokens in all. Over the run that is about 102 million tokens." />
        <Flow label="one iteration · update every 32" steps={TRAIN}
          foot="Every 500 iterations: average the loss over 500 train and 500 validation batches, and save the checkpoint when validation loss hits a new low."
          aria="Each iteration takes a batch, runs the forward pass in bf16, backpropagates, and every 32 iterations clips the gradients and steps AdamW and the scheduler." />
        <div className="vx-g vx-row">
          <Pt t="Optimiser" d="AdamW with betas 0.9 and 0.95 and weight decay 0.1. Gradients are clipped to a norm of 0.5 before every update." />
          <Pt t="Memory" d="bf16 autocast on the A6000 and gradient accumulation let a 131K-token update fit on one GPU. The seed is fixed at 42." />
          <Pt t="What the loss shows" d="Validation loss fell from 10.79 to 2.95, and train loss stayed within 0.02 of it the whole way, so there’s no sign of overfitting yet. It was still dropping about 0.03 every 500 iterations at the end." />
        </div>
        <div className="vx-g vx-row">
          <div className="vx-card vx-res s6">
            <div className="lbl">learning rate · the plan</div>
            <div className="slm-sched mono">1e-7 <span>→</span> 1e-4 <span>→</span> 1e-5</div>
            <h3>Linear warmup, then cosine decay</h3>
            <p>Small steps first, so the early updates don’t wreck the random weights. Then the rate eases down so the last updates make fine adjustments.</p>
          </div>
          <div className="vx-card vx-res s6">
            <div className="lbl">learning rate · what actually ran</div>
            <div className="vx-big">781 <span className="acc">/ 782</span></div>
            <h3>Updates spent warming up</h3>
            <p>The scheduler steps once per optimiser update, and 25,000 iterations with 32-step accumulation make only 782. The rate climbed for the whole run, reached 1e-4 near iteration 24,990, and dropped to 1e-5 on the very last update.</p>
          </div>
        </div>
      </section>

      {/* 06 · output */}
      <section className="vx-wrap vx-sec">
        <Head n="07" k="output" title="It writes stories, sort of."
          lead="generate() loads the best checkpoint and writes one token at a time. In this mode the model only computes logits for the last position, since that’s the only one it needs." />
        <Flow label="generate() · repeat for each new token" steps={GEN}
          foot="300 new tokens for the pumpkin prompt, then decode the ids back to text."
          aria="The prompt is encoded, the last 128 tokens go through the model, the logits are scaled and turned into probabilities, and one token is sampled and appended." />
        <div className="vx-g vx-row">
          <div className="vx-card vx-res s4">
            <div className="lbl">validation loss</div>
            <div className="vx-big">10.79 → <span className="acc">2.95</span></div>
            <h3>After 25,000 iterations</h3>
            <p>Train loss ended at 2.9535, right on top of it. The whole run took 22m 9s.</p>
          </div>
          <div className="vx-card s8 slm-gen">
            <div className="lbl">prompt → what it wrote</div>
            <p><b>Once upon a time there was a pumpkin.</b> B Kris was a kind lady who’s room. She was so curious. She wasLet me drink with it and each baby!</p>
            <div className="vx-sub">The words and the story shape are there. The sense isn’t yet.</div>
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="vx-wrap vx-sec vx-close">
        <div className="vx-close-g">
          <div>
            <div className="lbl">what this project taught me</div>
            <div className="st-quote vx-quote">“Check what the<br />scheduler is counting.”</div>
          </div>
          <div className="vx-end">
            <h2>What I learnt, and where it stops.</h2>
            <h3>Read what the code counts</h3>
            <p>I thought of warmup_steps in iterations, and the scheduler read it as optimiser updates. The run still learnt, but it never got the decay I planned.</p>
            <h3>Honest limits</h3>
            <p>The loss was still falling when the run ended, so this isn’t a finished model. Each run used one seed, and I’ve only measured loss so far.</p>
            <p>The data prep and the batch loader follow Karpathy’s nanoGPT, and the cleaned dataset comes from his clean.py. I wrote the model, the training setup and the notes in the notebook myself.</p>
          </div>
        </div>
        <div className="vx-next"><NextProject slug={p.slug} /></div>
      </section>
    </div>
  );
}

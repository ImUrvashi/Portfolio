import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';
import { Stages, Choices, Results } from './BhashaViz';

const p = PROJECTS.find((x) => x.slug === 'bhashameet')!;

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

const FLOW = [
  { n: '01', t: 'Who spoke when', s: 'pyannote splits the recording into speaker turns' },
  { n: '02', t: 'What they said', s: 'IndicConformer writes each turn in Hindi, Kannada or English' },
  { n: '03', t: 'In English', s: 'each turn translated with the 8 turns around it' },
  { n: '04', t: 'Minutes and a check', s: 'a local LLM writes the minutes and flags risky translations', hot: true },
];

export default function BhashaStory() {
  return (
    <div className="vx">
      <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>

      {/* hero */}
      <section className="vx-wrap vx-hero vx-g">
        <div className="vx-hero-vid"><DemoWindow p={p} host="bhashameet · localhost:8765" /></div>
        <div className="vx-hero-txt">
          <div className="vx-k">speech AI · meetings · 2026</div>
          <h1>Who said what,<br />and what <span className="it acc">it meant.</span></h1>
          <p className="vx-lead">BhashaMeet takes a recording of a meeting in Hindi, Kannada, English or a mix of them. It works out who spoke when, writes down each turn, translates it to English and writes the minutes. Everything runs locally on open models.</p>
          <div className="vx-btns">
            <a href={p.repo} className="btn-solid" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <dl className="vx-facts">
            <div><dt>languages</dt><dd>Hindi · Kannada · English</dd></div>
            <div><dt>held-out test</dt><dd>15 h, run once</dd></div>
            <div><dt>built</dt><dd>solo, end to end</dd></div>
          </dl>
        </div>
      </section>

      {/* 01 · what it does */}
      <section className="vx-wrap vx-sec">
        <Head n="01" k="what it does" title="One recording in, minutes out."
          lead="I designed and built the pipeline, the evaluation and the web app on my own. Every line of the minutes links back to the turns it came from, so you can always check what was actually said." />
        <figure className="vx-flow" aria-label="Speaker turns, then transcription, then translation with context, then minutes and a translation check.">
          <div className="vx-flow-top"><span className="vx-flow-l">meeting audio → four stages</span></div>
          <ol className="vx-g vx-flow-row">
            {FLOW.map((b) => (
              <li key={b.n} className={`vx-step s3${b.hot ? ' is-model' : ''}`}>
                <span className="mono">{b.n}</span><b>{b.t}</b><span className="vx-step-s">{b.s}</span>
              </li>
            ))}
          </ol>
        </figure>
      </section>

      {/* 02 · the pipeline */}
      <section className="vx-wrap vx-sec">
        <Head n="02" k="the pipeline" title="Six stages, each with its own saved output." />
        <div className="vx-g">
          <div className="s8"><Stages /></div>
          <div className="vx-stack s4">
            <Pt s="" t="Saved by config" d="Each stage writes runs/<hash>/<meeting>/<stage>.json. The hash covers that stage and every stage before it, so changing the translator never reuses old minutes, and a rerun skips finished work." />
            <Pt s="" t="Human or system input" d="Any stage can read the human reference or the stage before it. That is how I measure where meaning gets lost along the way." />
            <Pt s="" t="No API calls" d="Every model is pinned to an exact version and runs locally. The web app needs no GPU; it only reads saved outputs." />
          </div>
        </div>
      </section>

      {/* 03 · choosing models */}
      <section className="vx-wrap vx-sec">
        <Head n="03" k="choosing models" title="I tried the obvious options first."
          lead="Indic DiarBench has Hindi and Kannada meetings with speaker labels. I split it by recording into dev (36 clips, 4.2 h) and test (147 clips, 15 h), made every choice on dev, and ran test once at the end." />
        <Choices />
        <div className="vx-g vx-row">
          <Pt t="Whisper made things up" d="Its word error rate on dev was over 100% because it kept adding text that nobody said, worst on Kannada. IndicConformer, trained on Indian languages, more than halved the errors." />
          <Pt t="Context helped translation" d="Translating each turn with the 8 turns around it raised CometKiwi by about 0.01. Three LLM judges, shown both versions blind, preferred the context one 47 times to 26 (p = 0.019)." />
          <Pt t="Fewer, better flags" d="The rule-based check flagged twice as many turns, and most of its flags were wrong. The LLM check flags 3.6% of turns, and about two in three of those are real meaning errors." />
        </div>
      </section>

      {/* 04 · the translation check */}
      <section className="vx-wrap vx-sec">
        <Head n="04" k="the translation check" title="Catching the English that says the opposite." />
        <div className="vx-g">
          <div className="vx-card s8 bm-flag">
            <div className="lbl">a flag it raised</div>
            <div className="bm-pair">
              <div><span className="mono">Kannada, meaning</span><p>“No need to call in advance.”</p></div>
              <div><span className="mono">translated as</span><p>“I’ll call you in advance.”</p></div>
            </div>
            <div className="bm-chip mono">⚠ negation flipped</div>
          </div>
          <div className="vx-stack s4">
            <Pt s="" t="What it looks for" d="A changed negation, hedge, number, date or name. The LLM reads the original and the English side by side and is told to trust the original." />
            <Pt s="" t="Three prompt versions" d="Version 2 counted invalid output as a failure. Version 3 caps the number of warnings and recovers output that was cut off." />
          </div>
        </div>
      </section>

      {/* 05 · the minutes */}
      <section className="vx-wrap vx-sec">
        <Head n="05" k="the minutes" title="Fewer action items, but fewer wrong ones."
          lead="The minutes list decisions, action items with an owner and how firm the commitment is, open questions and disagreements. I compared two prompts on dev, using the human transcript." />
        <div className="vx-g">
          <div className="vx-card vx-res s4"><div className="lbl">wrong action items</div><div className="vx-big">42% → <span className="acc">27%</span></div><h3>Prompt v1 → v2</h3><p>v2 also inflated a commitment twice instead of five times.</p></div>
          <div className="vx-card vx-res s4"><div className="lbl">real tasks found</div><div className="vx-big">18 → <span className="acc">11</span><span className="bm-of"> / 19</span></div><h3>The cost</h3><p>v2 misses more real tasks, and the app notes this next to the minutes.</p></div>
          <div className="vx-card vx-res s4"><div className="lbl">on the automatic transcript</div><div className="vx-big">~½</div><h3>Questions and disagreements lost</h3><p>Decisions and action items hold up better than the softer parts of a meeting.</p></div>
        </div>
        <div className="vx-g vx-row">
          <Pt t="Thinking mode, dropped" d="Running the model with thinking on took over 45 minutes and still hadn’t finished one 30-minute meeting on two A6000s, so it’s not in the product." />
          <Pt t="Sorted by time" d="Minutes come out in the order things were said, and every item cites the turns it came from." />
          <Pt t="Markdown export" d="Each meeting exports as JSON and as a minutes.md you can paste anywhere." />
        </div>
      </section>

      {/* 06 · results */}
      <section className="vx-wrap vx-sec">
        <Head n="06" k="results" title="Test was harder than dev."
          lead="Scores are corpus-level, with 95% bootstrap intervals over recordings in the repo. An audit script recomputes every reported number with metric code written separately." />
        <div className="vx-g">
          <div className="s8"><Results /></div>
          <div className="vx-stack s4">
            <Pt s="" t="Why test is worse" d="The test set has more far-field Hindi rooms (WER 49.0) and more meetings with 6 to 9 speakers (DER 31.6). Kannada stays about the same." />
            <Pt s="" t="CER for Kannada" d="Kannada joins words together, so one wrong suffix counts as a whole wrong word. Character error rate is the fairer number." />
            <Pt s="" t="Code-mixing" d="Once I controlled for turn length, mixing languages in a turn had no measurable effect on recognition or translation." />
          </div>
        </div>
      </section>

      {/* 07 · the app */}
      <section className="vx-wrap vx-sec">
        <Head n="07" k="the web app" title="Built to check the minutes against the meeting." />
        <div className="vx-g">
          <Pt t="Library and upload" d="A list of meetings, and an upload that runs the full pipeline on the GPU node and adds the result when it’s done." />
          <Pt t="Synced transcript" d="Audio plays with a speaker timeline. The transcript shows the original and the English together, with warning chips from the translation check." />
          <Pt t="Minutes view" d="Summary, decisions, action items, questions and disagreements, each linked back to its turns, with DER and cpWER shown per meeting." />
        </div>
      </section>

      {/* closing */}
      <section className="vx-wrap vx-sec vx-close">
        <div className="vx-close-g">
          <div>
            <div className="lbl">what this project taught me</div>
            <div className="st-quote vx-quote">“Decide on dev.<br />Run test once.”</div>
          </div>
          <div className="vx-end">
            <h2>What I learnt, and where it stops.</h2>
            <h3>Errors travel downstream</h3>
            <p>A misheard word or a wrong speaker early on carries into the translation and then the minutes. Keeping every stage’s output, for both human and system input, is what let me see where that happens.</p>
            <h3>Honest limits</h3>
            <p>Kannada recognition is still weak (WER about 59), Hindi drops badly in far-field rooms, and diarization struggles with 6 or more speakers. CometKiwi can’t see recognition errors. The minutes and translation-check numbers come from an LLM annotator on dev, with no native-speaker review yet, so treat them as indicative. The LLM stage needs two 48 GB GPUs.</p>
          </div>
        </div>
        <div className="vx-next"><NextProject slug={p.slug} /></div>
      </section>
    </div>
  );
}

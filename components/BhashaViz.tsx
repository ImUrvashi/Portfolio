/* BhashaMeet: the pipeline stages, and what I compared before choosing each one.
   Numbers are from the repo's results/ files and README. */

const STAGES = [
  { t: 'Audio in', m: 'ffmpeg', o: 'any format → 16 kHz mono' },
  { t: 'Who spoke when', m: 'pyannote community-1', o: 'speaker turns' },
  { t: 'What they said', m: 'IndicConformer 600M, RNNT', o: 'turns cut to ≤ 30 s, text per speaker' },
  { t: 'What it means in English', m: 'Indic-Translate, 8 turns of context', o: 'English next to every original line' },
  { t: 'Minutes', m: 'Qwen3.8-27B, local, greedy', o: 'summary, decisions, action items, questions, disagreements', hot: true },
  { t: 'Translation check', m: 'same LLM, its own prompt', o: 'turns where the English may flip a negation, hedge, number, date or name', hot: true },
];

export function Stages() {
  return (
    <ol className="lg-panel bm-stages" aria-label="The BhashaMeet pipeline in six stages, with the model and output of each.">
      {STAGES.map((s, i) => (
        <li key={s.t} className={s.hot ? 'is-hot' : ''}>
          <span className="mono slm-n">{i + 1}</span>
          <b>{s.t}</b>
          <span className="mono bm-model">{s.m}</span>
          <span className="bm-out">{s.o}</span>
        </li>
      ))}
    </ol>
  );
}

type Row = { name: string; v: string; note?: string; pick?: boolean };
const GROUPS: { k: string; metric: string; rows: Row[] }[] = [
  {
    k: 'Speech recognition', metric: 'WER on dev, lower is better',
    rows: [
      { name: 'Whisper large-v3', v: '117.1%', note: 'hallucinated on 32.6% of turns' },
      { name: 'Whisper large-v3 + fallback', v: '77.6%' },
      { name: 'IndicConformer 600M, CTC', v: '41.0%' },
      { name: 'IndicConformer 600M, RNNT', v: '39.2%', pick: true },
    ],
  },
  {
    k: 'Translation', metric: 'CometKiwi on dev, higher is better',
    rows: [
      { name: 'IndicTrans2 1B', v: '0.707' },
      { name: 'Indic-Translate, one turn at a time', v: '0.725' },
      { name: 'Indic-Translate, 8 turns of context', v: '0.738', pick: true },
    ],
  },
  {
    k: 'Translation check', metric: 'turns flagged · flags that were real errors',
    rows: [
      { name: 'Hand-written rules', v: '8.0% · 35%' },
      { name: 'LLM check, prompt v3', v: '3.6% · 68%', pick: true },
    ],
  },
];

export function Choices() {
  return (
    <div className="vx-g bm-choices">
      {GROUPS.map((g) => (
        <div key={g.k} className="vx-card s4">
          <div className="lbl">{g.k}</div>
          <div className="mono bm-metric">{g.metric}</div>
          <ul>
            {g.rows.map((r) => (
              <li key={r.name} className={r.pick ? 'is-pick' : ''}>
                <span>{r.name}{r.note && <em>{r.note}</em>}</span>
                <b className="mono">{r.v}</b>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

const RESULTS = [
  { s: 'Speech recognition, Hindi', m: 'WER', dev: '28.2', test: '38.2' },
  { s: 'Speech recognition, Kannada', m: 'CER', dev: '30.6', test: '31.9' },
  { s: 'Who spoke when (speaker count not given)', m: 'DER', dev: '16.7', test: '22.7' },
  { s: 'Speakers and words together', m: 'cpWER', dev: '42.2', test: '46.4' },
  { s: 'Translation of the automatic transcript', m: 'CometKiwi', dev: '0.723', test: '0.731' },
];

export function Results() {
  return (
    <div className="lg-panel bm-results" role="table" aria-label="Dev and test results for each stage">
      <div className="bm-r is-head" role="row"><span role="columnheader">stage</span><span role="columnheader">metric</span><span role="columnheader">dev · 4.2 h</span><span role="columnheader">test · 15 h</span></div>
      {RESULTS.map((r) => (
        <div key={r.s} className="bm-r" role="row">
          <span role="cell">{r.s}</span><span role="cell" className="mono">{r.m}</span>
          <span role="cell" className="mono">{r.dev}</span><span role="cell" className="mono acc">{r.test}</span>
        </div>
      ))}
    </div>
  );
}

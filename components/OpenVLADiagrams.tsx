type Step = { n: string; t: string; s: string; model?: boolean };

const ONCE: Step[] = [
  { n: '1', t: 'Type a request', s: 'Unreal command box' },
  { n: '2', t: 'Llama 3 routes', s: 'task 1–5, or refuse', model: true },
  { n: '3', t: 'Look up sentence', s: 'trained wording only' },
];

const LOOP: Step[] = [
  { n: '4', t: 'Capture frame', s: '320×240 → 224×224' },
  { n: '5', t: 'OpenVLA', s: '7-D hand action', model: true },
  { n: '6', t: 'IK solver', s: '7 joint targets' },
  { n: '7', t: 'Arm moves', s: 'eased, then checked' },
];

function Row({ steps, span }: { steps: Step[]; span: string }) {
  return (
    <ol className="vx-g vx-flow-row">
      {steps.map((b) => (
        <li key={b.n} className={`vx-step ${span}${b.model ? ' is-model' : ''}`}>
          <span className="mono">{b.n.padStart(2, '0')}</span>
          <b>{b.t}</b>
          <span className="vx-step-s">{b.s}</span>
        </li>
      ))}
    </ol>
  );
}

/* one request, step by step: a short chain, then the loop that runs every second */
export function RequestFlow() {
  return (
    <figure className="vx-flow" aria-label="One request: type it, Llama routes it to a task, the trained sentence is looked up; then about once a second a frame is captured, OpenVLA predicts a 7-D action, IK solves the joints and the arm moves, until the success check holds for 10 steps.">
      <div className="vx-flow-top">
        <span className="vx-flow-l">once per request</span>
        <span className="vx-legend"><i /> code <i className="is-model" /> neural model</span>
      </div>
      <Row steps={ONCE} span="s4" />
      <div className="vx-elbow" aria-hidden="true">
        <div className="ln"><i className="a" /><i className="b" /><i className="c" /></div>
        <span className="vx-flow-tag">then every step · about once a second</span>
      </div>
      <Row steps={LOOP} span="s3" />
      <div className="vx-loop" aria-hidden="true">
        <div className="ln" />
        <span className="vx-flow-tag">repeat until the success check holds for 10 steps · cap 600</span>
      </div>
    </figure>
  );
}

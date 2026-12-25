/* fraud detection: the dashboard's views, redrawn from the repo's results */

/* 1 in 578 is 0.173%, the fraud rate in the data */
export function Needle() {
  return (
    <div className="lg-panel fr-needle">
      <div className="lbl">578 payments · 1 is fraud</div>
      <div className="fr-dots" role="img" aria-label="A grid of 578 dots with one red dot: the fraud rate is 0.173%.">
        {Array.from({ length: 578 }, (_, i) => <i key={i} className={i === 361 ? 'is-fraud' : ''} />)}
      </div>
      <p className="fr-foot">Each square is one payment. Over two days of data, about one in every 578 is fraud.</p>
    </div>
  );
}

const STRATS = ['baseline', 'class weight', 'under', 'over', 'SMOTE', 'ADASYN', 'SMOTE Tomek'];
/* PR-AUC on the validation set, from model_comparison.csv; null = class_weight not supported */
const GRID: [string, (number | null)[]][] = [
  ['CatBoost', [0.809, null, 0.618, 0.783, 0.772, 0.759, 0.772]],
  ['XGBoost', [0.723, null, 0.698, 0.806, 0.793, 0.803, 0.793]],
  ['LightGBM', [0.163, null, 0.630, 0.793, 0.761, 0.777, 0.761]],
  ['Random forest', [0.774, 0.774, 0.659, 0.773, 0.774, 0.784, 0.774]],
  ['KNN', [0.713, null, 0.540, 0.616, 0.558, 0.558, 0.558]],
  ['Logistic reg.', [0.655, 0.628, 0.591, 0.625, 0.630, 0.600, 0.630]],
  ['SVM (linear)', [0.652, 0.595, 0.604, 0.595, 0.602, 0.590, 0.602]],
  ['Decision tree', [0.540, 0.502, 0.018, 0.523, 0.256, 0.214, 0.256]],
  ['Naive Bayes', [0.080, null, 0.057, 0.076, 0.077, 0.083, 0.077]],
];

export function Leaderboard() {
  return (
    <div className="lg-panel fr-board">
      <div className="fr-board-scroll">
        <table className="fr-grid">
          <caption className="lbl">PR-AUC on validation · 58 runs · darker is better</caption>
          <thead><tr><th />{STRATS.map((s) => <th key={s} scope="col">{s}</th>)}</tr></thead>
          <tbody>
            {GRID.map(([m, vals]) => (
              <tr key={m}>
                <th scope="row">{m}</th>
                {vals.map((v, i) => v === null
                  ? <td key={i} className="na">n/a</td>
                  : <td key={i} className={v === 0.809 ? 'best' : ''} style={{ ['--v' as string]: v }}>{v.toFixed(3)}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="fr-foot">n/a: class weights only apply to logistic regression, the SVM, the decision tree and the random forest, so those five runs were skipped.</p>
    </div>
  );
}

const RUNS = [
  { k: 'CatBoost · no resampling', caught: 36, fa: 2, best: true },
  { k: 'Logistic regression · no resampling', caught: 24, fa: 5 },
  { k: 'Logistic regression · class weight', caught: 42, fa: 667 },
  { k: 'XGBoost · undersample', caught: 42, fa: 720 },
];

export function Tradeoff() {
  return (
    <div className="lg-panel fr-trade">
      <div className="fr-trade-h lbl"><span>run</span><span>frauds caught, of 49</span><span>false alarms, of 28,432 normal</span></div>
      {RUNS.map((r) => (
        <div key={r.k} className={`fr-trade-r${r.best ? ' is-best' : ''}`}>
          <b>{r.k}</b>
          <div className="fr-bar"><i style={{ width: `${(r.caught / 49) * 100}%` }} /><span className="mono">{r.caught}</span></div>
          <div className="fr-bar is-fa"><i style={{ width: `${Math.max((r.fa / 720) * 100, 0.8)}%` }} /><span className="mono">{r.fa}</span></div>
        </div>
      ))}
    </div>
  );
}

/* fraud count by hour of day, training set (dataset_summary.json) */
const HOURS = [3, 4, 40, 12, 15, 10, 5, 15, 8, 13, 3, 36, 12, 11, 18, 19, 15, 24, 23, 11, 15, 13, 6, 14];
export function ByHour() {
  return (
    <div className="lg-panel fr-hour">
      <div className="lbl">fraud by hour of day · training set · 345 frauds</div>
      <div className="fr-hour-g" role="img" aria-label="Fraud count by hour of day. The two peaks are 2 am with 40 and 11 am with 36.">
        {HOURS.map((n, h) => (
          <div key={h} className={n >= 36 ? 'pk' : ''}>
            <i style={{ height: `${(n / 40) * 100}%` }} />
            <span className="mono">{h % 3 === 0 ? h : ''}</span>
          </div>
        ))}
      </div>
      <p className="fr-foot">Peaks at 2 am (40) and 11 am (36). The hour went in as a feature.</p>
    </div>
  );
}

/* CatBoost's mean |SHAP| per feature, top 8, as the live dashboard reports it */
const SHAP = [['V1', 0.694], ['V4', 0.595], ['V14', 0.521], ['V8', 0.32], ['V13', 0.317], ['V3', 0.298], ['V12', 0.291], ['V26', 0.29]] as const;
export function Shap() {
  return (
    <div className="lg-panel fr-shap">
      <div className="lbl">feature importance · CatBoost · mean |SHAP|</div>
      {SHAP.map(([k, v], i) => (
        <div key={k} className={`fr-shap-r${i < 3 ? ' top' : ''}`}>
          <span className="mono">{k}</span>
          <div className="fr-bar"><i style={{ width: `${(v / 0.694) * 100}%` }} /></div>
          <span className="mono">{v.toFixed(3)}</span>
        </div>
      ))}
      <p className="fr-foot">V1, V4 and V14 do most of the work. After them, the rest are close together.</p>
    </div>
  );
}

/* the first eight rows from the live stream, as it played */
const FEED = [
  ['406s', '$0.00', 'Fraud', 0.8],
  ['472s', '$529.00', 'Fraud', 0.0],
  ['6986s', '$59.00', 'Fraud', 0.96],
  ['7891s', '$1.00', 'Fraud', 0.995],
  ['8408s', '$1.00', 'Fraud', 0.999],
  ['9064s', '$1809.68', 'Fraud', 0.869],
  ['9434s', '$0.01', 'Legit', 0.0],
  ['11092s', '$1.00', 'Fraud', 1.0],
] as const;
export function Stream() {
  return (
    <div className="lg-panel fr-stream">
      <div className="lbl">live stream · held-out test payments, in time order</div>
      <table className="fr-feed">
        <thead><tr><th>time</th><th>amount</th><th>actual</th><th>score</th><th>flag</th></tr></thead>
        <tbody>
          {FEED.map(([t, a, y, sc]) => {
            const flag = sc >= 0.5;
            const miss = y === 'Fraud' && !flag;
            return (
              <tr key={t} className={miss ? 'miss' : flag ? 'hit' : ''}>
                <td className="mono">{t}</td><td className="mono">{a}</td><td>{y}</td><td className="mono">{sc.toFixed(3)}</td>
                <td>{flag ? <span className="fr-flag">flagged</span> : miss ? <span className="fr-miss">missed</span> : 'ok'}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p className="fr-foot">One row every 1.2 seconds, flagged at a score of 0.5 or more. The $529 fraud scored 0.000 and got through.</p>
    </div>
  );
}

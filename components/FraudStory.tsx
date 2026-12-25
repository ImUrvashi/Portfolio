import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';
import { ByHour, Leaderboard, Needle, Shap, Stream, Tradeoff } from './FraudViz';

const p = PROJECTS.find((x) => x.slug === 'fraud-detection')!;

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

export default function FraudStory() {
  return (
    <div className="vx">
      <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>

      {/* hero */}
      <section className="vx-wrap vx-hero vx-g">
        <div className="vx-hero-vid"><DemoWindow p={p} host="credit-card-fraud-detection.onrender.com" /></div>
        <div className="vx-hero-txt">
          <div className="vx-k">imbalanced ML · dashboard · 2025</div>
          <h1>Catching<br />the <span className="it acc">0.173%.</span></h1>
          <p className="vx-lead">Only 492 of these 284,807 card payments are fraud. I trained 9 algorithms with 7 ways of handling that imbalance, ranked all 58 runs by PR-AUC, and built a dashboard that explains every flag with SHAP.</p>
          <div className="vx-btns">
            <a href={p.live} className="btn-solid" target="_blank" rel="noreferrer">Open the live app ↗</a>
            <a href={p.repo} className="btn-out" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <dl className="vx-facts">
            <div><dt>data</dt><dd>284,807 payments</dd></div>
            <div><dt>runs</dt><dd>58 of 63 combinations</dd></div>
            <div><dt>best</dt><dd>CatBoost · PR-AUC 0.809</dd></div>
          </dl>
        </div>
      </section>

      {/* 01 · the problem */}
      <section className="vx-wrap vx-sec">
        <Head n="01" k="the problem" title="Only 492 of 284,807 payments are fraud."
          lead="A model that says “not fraud” every single time gets 99.83% accuracy here and catches none of the 492. So before training anything, I picked PR-AUC to rank by, because it only cares how well you find the rare class." />
        <div className="vx-g">
          <div className="s8"><Needle /></div>
          <div className="vx-card s4">
            <div className="lbl">a model that always says “not fraud”</div>
            <div className="vx-big">99.83%</div>
            <div className="vx-sub">accuracy</div>
            <div className="fr-zero"><b>0</b> of 492 frauds caught</div>
          </div>
        </div>
      </section>

      {/* 02 · the setup */}
      <section className="vx-wrap vx-sec">
        <Head n="02" k="the setup" title="Same splits for every run, so the comparison is fair." />
        <div className="vx-g">
          <Pt t="One split for everything" d="I split the data 70/10/20 into train, validation and test, keeping the fraud rate the same in each. Every run trains on the same rows." />
          <Pt t="30 features" d="The 28 anonymised PCA features, V1 to V28, plus the log of the amount and the hour of the day. Time is in seconds over two days, so I turned it into an hour." />
          <Pt t="Resample only the training set" d="Undersampling, oversampling, SMOTE, ADASYN and SMOTETomek only ever touch the training rows. Validation and test stay real." />
        </div>
        <div className="vx-row"><ByHour /></div>
      </section>

      {/* 03 · the comparison */}
      <section className="vx-wrap vx-sec">
        <Head n="03" k="the comparison" title="9 algorithms × 7 strategies, 58 runs." />
        <div className="vx-g">
          <Pt t="Trees won" d="The top 20 runs are all CatBoost, XGBoost, LightGBM or random forest. Naive Bayes never got above 0.083." />
          <Pt t="No resampling came first" d="The best run used no resampling at all. CatBoost on the raw data beat every resampled version of itself." />
          <Pt t="SMOTE and SMOTETomek tied" d="For every model the two gave exactly the same numbers, so the Tomek clean-up step changed nothing here." />
        </div>
        <div className="vx-row"><Leaderboard /></div>
      </section>

      {/* 04 · the trade-off */}
      <section className="vx-wrap vx-sec">
        <Head n="04" k="the trade-off" title="Catching a few more frauds cost hundreds of false alarms."
          lead="Undersampling raised recall for all 9 models and wrecked precision for all of them. XGBoost with undersampling caught 6 more frauds than the winner, and flagged 720 normal payments to do it." />
        <Tradeoff />
      </section>

      {/* 05 · the dashboard */}
      <section className="vx-wrap vx-sec">
        <Head n="05" k="the dashboard" title="The dashboard explains each flag with SHAP." />
        <div className="vx-g">
          <Pt t="SHAP for each model" d="For the best run of each model I precomputed SHAP values. Tree models use TreeExplainer, logistic regression and the SVM use LinearExplainer, and KNN and Naive Bayes use KernelExplainer on a smaller sample, because it’s slow." />
          <Pt t="A threshold you can drag" d="Move the cutoff and precision, recall, F1 and the confusion matrix update, with a marker on the PR or ROC curve. At 0.5 it flags 38 payments: 36 frauds and 2 false alarms." />
          <Pt t="Click a point, see why" d="PCA, t-SNE and UMAP put every payment on a 2D map. Click one and its SHAP breakdown loads above." />
        </div>
        <div className="vx-g vx-row">
          <div className="s6"><Shap /></div>
          <div className="s6"><Stream /></div>
        </div>
      </section>

      {/* 06 · the results */}
      <section className="vx-wrap vx-sec">
        <Head n="06" k="the results" title="CatBoost, with no resampling, at 0.809." />
        <div className="vx-g">
          <div className="vx-card vx-res s4">
            <div className="lbl">PR-AUC · validation</div>
            <div className="vx-big acc">0.809</div>
            <h3>Best of 58 runs</h3>
            <p>Precision 0.947, recall 0.735, F1 0.828.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">frauds caught · threshold 0.5</div>
            <div className="vx-big">36 / 49</div>
            <h3>13 missed</h3>
            <p>The validation set has 49 frauds among 28,481 payments.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">false alarms</div>
            <div className="vx-big" style={{ color: 'var(--violet)' }}>2</div>
            <h3>Out of 28,432 normal payments</h3>
            <p>It flagged 38 payments and 36 of them were fraud, so a flag is almost always right.</p>
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="vx-wrap vx-sec vx-close">
        <div className="vx-close-g">
          <div>
            <div className="lbl">what this project taught me</div>
            <div className="st-quote vx-quote">“Pick the metric<br />before the model.”</div>
          </div>
          <div className="vx-end">
            <h2>What I learnt, and where it stops.</h2>
            <h3>Accuracy told me nothing here</h3>
            <p>Every one of the 58 runs scores above 92% accuracy, even the ones that raised over 2,000 false alarms. PR-AUC is what told them apart.</p>
            <h3>Resampling helped some models and hurt others</h3>
            <p>It lifted LightGBM from 0.163 to 0.793 and XGBoost from 0.723 to 0.806. For CatBoost, logistic regression, the SVM, KNN and the decision tree, every resampled run scored below the plain one.</p>
            <h3>Honest limits</h3>
            <p>The ranking uses the validation set, which has only 49 frauds, so one fraud more or less moves recall by about 2 points. I kept every model at its default settings and didn’t tune them. And because the features are anonymised, SHAP can say V1 matters but not what V1 is.</p>
          </div>
        </div>
        <div className="vx-next"><NextProject slug={p.slug} /></div>
      </section>
    </div>
  );
}

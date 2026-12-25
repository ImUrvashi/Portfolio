import ParticleField from './ParticleField';
import { PROJECTS } from '@/lib/content';
import { DemoWindow, NextProject } from './StoryParts';
import { Bosses, Journey, Question, Training, ValueGraph } from './LearnGradViz';

const p = PROJECTS.find((x) => x.slug === 'learngrad')!;
const Dot = ({ c }: { c: string }) => <span className="dotc" style={{ background: c }} />;

export default function LearnGradStory() {
  return (
    <div className="vx">
      <div className="st-hero-bg" aria-hidden="true"><ParticleField /></div>

      {/* hero */}
      <section className="vx-wrap vx-hero vx-g">
        <div className="vx-hero-vid"><DemoWindow p={p} host="learngrad.onrender.com" /></div>
        <div className="vx-hero-txt">
          <div className="vx-k">autograd · game · 2025</div>
          <h1>Learn backprop<br />by <span className="it acc">playing it.</span></h1>
          <p className="vx-lead">I built this while learning backprop myself. It’s a small game, and every forward pass, gradient and training run in it comes from an autograd engine I wrote from scratch. No PyTorch, no TensorFlow.</p>
          <div className="vx-btns">
            <a href={p.live} className="btn-solid" target="_blank" rel="noreferrer">Play it live ↗</a>
            <a href={p.repo} className="btn-out" target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
          <dl className="vx-facts">
            <div><dt>engine</dt><dd>my own scalar autograd</dd></div>
            <div><dt>game</dt><dd>6 chapters · 18 challenges</dd></div>
            <div><dt>tests</dt><dd>46 with pytest</dd></div>
          </dl>
        </div>
      </section>

      {/* 01 · the problem */}
      <section className="vx-wrap vx-sec">
        <header className="vx-head">
          <div className="vx-k">01 · the problem</div>
          <h2>I wanted to see what loss.backward() actually does.</h2>
          <p className="vx-lead">So I wrote it myself, from first principles. One number class that remembers where it came from, the chain rule, and a sort. Once it worked, I turned what I’d learnt into a game, so the next person can learn it the way I did.</p>
        </header>
        <div className="vx-g">
          <div className="s8"><Journey /></div>
          <div className="s4 vx-stack">
            <div className="vx-pt"><h3>First, I built it</h3><p>My own autograd, then neurons, layers and an MLP on top of it.</p></div>
            <div className="vx-pt"><h3>Then, I watched it</h3><p>Forward and backward, one step at a time, on a live graph.</p></div>
            <div className="vx-pt"><h3>Then, I made it a game</h3><p>Chapters, XP, hearts and two boss fights, for the next learner.</p></div>
          </div>
        </div>
      </section>

      {/* 02 · the engine */}
      <section className="vx-wrap vx-sec">
        <header className="vx-head">
          <div className="vx-k">02 · the engine</div>
          <h2>One number class, and that’s all of backprop.</h2>
        </header>
        <div className="vx-g">
          <div className="vx-pt s4"><h3>Every number remembers</h3><p>Each Value keeps its data, its gradient, the values it was made from, and a tiny rule for its own derivative.</p></div>
          <div className="vx-pt s4"><h3>Sort first, then walk back</h3><p>backward() sorts the graph so each node comes after its inputs, sets the output’s gradient to 1, then runs every rule in reverse.</p></div>
          <div className="vx-pt s4"><h3>Seven operations</h3><p>Add, multiply, power, tanh, ReLU, sigmoid and exp. Neurons, layers and the whole MLP are built out of just these.</p></div>
        </div>
        <div className="vx-row"><ValueGraph /></div>
      </section>

      {/* 03 · the game */}
      <section className="vx-wrap vx-sec">
        <header className="vx-head">
          <div className="vx-k">03 · the game</div>
          <h2>Six chapters, from a slope to an MLP.</h2>
        </header>
        <div className="vx-g">
          <div className="vx-pt s4"><h3>Story mode</h3><p>Each chapter unlocks with XP and has three questions on one idea, starting at derivatives and ending at training.</p></div>
          <div className="vx-pt s4"><h3>Hearts and XP</h3><p>You get three hearts. A wrong answer costs one, and they refill every day. A right answer pays 25 to 50 XP.</p></div>
          <div className="vx-pt s4"><h3>Two boss fights</h3><p>The Vanishing Gradient Dragon only goes down to ReLU, and the Exploding Gradient Titan to gradient clipping.</p></div>
        </div>
        <div className="vx-g vx-row">
          <div className="s6"><Question /></div>
          <div className="s6"><Bosses /></div>
        </div>
      </section>

      {/* 04 · training */}
      <section className="vx-wrap vx-sec">
        <header className="vx-head">
          <div className="vx-k">04 · training</div>
          <h2>A real network, trained right in the page.</h2>
        </header>
        <div className="vx-g">
          <div className="vx-pt s4"><h3>Build the net</h3><p>Pick one to four hidden layers, up to eight neurons in each, and tanh, ReLU or sigmoid.</p></div>
          <div className="vx-pt s4"><h3>Train on my engine</h3><p>The loss is squared error. Then it’s backward() and a plain gradient step on every parameter, and that’s it.</p></div>
          <div className="vx-pt s4"><h3>Watch it learn</h3><p>The loss curve and the decision surface redraw while it trains. Get the loss under 1.0 and you earn the Neural Trainer badge.</p></div>
        </div>
        <div className="vx-g vx-row">
          <div className="s8"><Training /></div>
          <div className="vx-card s4">
            <div className="lbl"><Dot c="var(--violet)" />XOR · the targets</div>
            {[['0, 0', '−1'], ['0, 1', '1'], ['1, 0', '1'], ['1, 1', '−1']].map(([x, y]) => (
              <div key={x} className="vx-split vx-kv"><span className="mono">({x})</span><b>{y}</b></div>
            ))}
            <div className="vx-sub">no straight line splits these, so it needs a hidden layer</div>
          </div>
        </div>
      </section>

      {/* 05 · what’s in it */}
      <section className="vx-wrap vx-sec">
        <header className="vx-head">
          <div className="vx-k">05 · what’s in it</div>
          <h2>A small engine with a whole course on top.</h2>
        </header>
        <div className="vx-g">
          <div className="vx-card vx-res s4">
            <div className="lbl">Frameworks used</div>
            <div className="vx-big acc">0</div>
            <h3 style={{ marginTop: 22 }}>Lines of PyTorch</h3>
            <p>Every gradient in the game comes from my Value class.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">pytest</div>
            <div className="vx-big">46</div>
            <h3 style={{ marginTop: 22 }}>Tests</h3>
            <p>Engine, networks, challenges, bosses, XP and the database.</p>
          </div>
          <div className="vx-card vx-res s4">
            <div className="lbl">Live on Render</div>
            <div className="vx-big" style={{ color: 'var(--violet)' }}>Per user</div>
            <h3 style={{ marginTop: 22 }}>Saved progress</h3>
            <p>Sign in with Google, and your XP, badges and streak are saved in SQLite.</p>
          </div>
        </div>
      </section>

      {/* closing */}
      <section className="vx-wrap vx-sec vx-close">
        <div className="vx-close-g">
          <div>
            <div className="lbl">what this project taught me</div>
            <div className="st-quote vx-quote">“Backprop is the chain rule, in the right order.”</div>
          </div>
          <div className="vx-end">
            <h2>What I learnt, and where it stops.</h2>
            <h3>Building it is how I understood it</h3>
            <p>Writing each local derivative by hand, then getting backward() to visit the nodes in the right order, is what finally made backprop make sense to me.</p>
            <h3>The hard part was the order</h3>
            <p>The maths at each node is one line. Running every node after the ones that use it, and adding up gradients with +=, is what makes it work.</p>
            <h3>Honest limits</h3>
            <p>It works on one number at a time, so it’s slow. That’s fine for XOR and toy data, but it won’t handle real datasets.</p>
            <p>I was inspired by Andrej Karpathy’s micrograd. I built the engine, the game, the visualisations, the chapters, the bosses and the progress system myself.</p>
          </div>
        </div>
        <div className="vx-next"><NextProject slug={p.slug} /></div>
      </section>
    </div>
  );
}

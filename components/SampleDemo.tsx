import type { Project } from '@/lib/content';

/* stands in for a demo video: the model's own prompt and output */
export default function SampleDemo({ s }: { s: NonNullable<Project['sample']> }) {
  return (
    <div className="sample-demo">
      <div className="mono sample-k">● generated · temperature 1.0</div>
      <p><span className="sample-p">{s.prompt}</span> {s.out}<i className="sample-cur" aria-hidden="true" /></p>
    </div>
  );
}

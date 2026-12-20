import Link from 'next/link';
export default function NotFound() {
  return (
    <main id="main" className="grid-bg" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, textAlign: 'center' }}>
      <div>
        <div className="eyebrow">404</div>
        <h1 className="h2">Nothing <span className="it acc">here.</span></h1>
        <p className="lede" style={{ margin: '16px auto 0' }}>This page doesn’t exist, or it moved.</p>
        <Link href="/" className="btn-pri" style={{ marginTop: 28 }}>← back home</Link>
      </div>
    </main>
  );
}

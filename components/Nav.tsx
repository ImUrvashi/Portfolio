'use client';
import Link from 'next/link';
import { SITE } from '@/lib/site';

const LINKS = [
  ['about', 'about'], ['experience', 'experience'], ['work', 'work'], ['lab', 'lab'], ['life', 'life'],
] as const;

export function ThemeToggle() {
  const apply = () => {
    const light = document.documentElement.classList.toggle('th-light');
    try { localStorage.setItem('theme', light ? 'light' : 'dark'); } catch {}
    window.dispatchEvent(new Event('themechange'));
  };
  const toggle = () => {
    const doc = document as Document & { startViewTransition?: (cb: () => void) => { finished: Promise<void> } };
    if (!doc.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const edge = document.createElement('div');
    edge.className = 'th-edge';
    const vt = doc.startViewTransition(() => { apply(); document.body.appendChild(edge); });
    vt.finished.finally(() => edge.remove());
  };
  return (
    <button className="th-btn" onClick={toggle} aria-label="Switch between light and dark mode" title="Light / dark">
      <svg className="sun" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><circle cx="12" cy="12" r="4.2" /><path d="M12 2.5v2.2M12 19.3v2.2M4.6 4.6l1.6 1.6M17.8 17.8l1.6 1.6M2.5 12h2.2M19.3 12h2.2M4.6 19.4l1.6-1.6M17.8 6.2l1.6-1.6" /></svg>
      <svg className="moon" viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" /></svg>
    </button>
  );
}

export default function Nav({ home = true }: { home?: boolean }) {
  const base = home ? '' : '/';
  return (
    <nav className="nav" aria-label="Main">
      <div className="nav-in">
        <Link href="/" className="nav-name">{SITE.shortName}<span className="acc">.</span></Link>
        <span className="nav-links">
          {LINKS.map(([id, label], i) => (
            <a key={id} href={`${base}#${id}`}><b>0{i + 1}</b> {label}</a>
          ))}
        </span>
        <span className="nav-right">
          <ThemeToggle />
          <a href={`${base}#connect`} className="nav-cta">connect →</a>
        </span>
      </div>
    </nav>
  );
}

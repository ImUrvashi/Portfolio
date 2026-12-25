'use client';
import { useEffect, useState } from 'react';

// Plays the dark video, or the light one when the site is in light theme.
export default function ThemedVideo({ dark, light, poster, label }: { dark: string; light?: string; poster?: string; label: string }) {
  const [isLight, setIsLight] = useState(false);
  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setIsLight(root.classList.contains('th-light'));
    sync();
    const mo = new MutationObserver(sync);
    mo.observe(root, { attributes: true, attributeFilter: ['class'] });
    return () => mo.disconnect();
  }, []);
  const src = light && isLight ? light : dark;
  return <video key={src} src={src} poster={src === dark ? poster : undefined} autoPlay muted loop playsInline preload="metadata" aria-label={label} />;
}

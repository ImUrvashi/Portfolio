'use client';
import { useEffect, useState } from 'react';

export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);
  return reduced;
}

// waits until a script loaded with next/script has put its object on window
export function useGlobal<T>(name: string): T | null {
  const [value, setValue] = useState<T | null>(null);
  useEffect(() => {
    const w = window as unknown as Record<string, T | undefined>;
    const check = () => { if (w[name]) { setValue(() => w[name] as T); clearInterval(t); } };
    const t = setInterval(check, 80);
    const first = setTimeout(check, 0);
    return () => { clearInterval(t); clearTimeout(first); };
  }, [name]);
  return value;
}

// locks page scroll and closes on Escape while a full-page room is open
export function useRoom(open: boolean, onClose: () => void) {
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const key = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', key);
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', key); };
  }, [open, onClose]);
}

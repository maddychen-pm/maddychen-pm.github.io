import { useEffect, useState } from 'react';

const STORAGE_KEY = 'pw-tv-loader-seen';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export const TvLoader = () => {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return true;
    if (prefersReducedMotion()) return false;
    try {
      return sessionStorage.getItem(STORAGE_KEY) !== '1';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (!visible) return;
    const t = window.setTimeout(() => {
      setVisible(false);
      try {
        sessionStorage.setItem(STORAGE_KEY, '1');
      } catch {
        /* ignore */
      }
    }, 3200);
    return () => window.clearTimeout(t);
  }, [visible]);

  if (!visible) return null;

  return (
    <div className="pw-tv-loader" aria-hidden="true">
      <div className="pw-tv-loader__frame">
        <div className="pw-tv-loader__scanline" />
        <span className="pw-tv-loader__icon" aria-hidden>
          ◆
        </span>
        <p className="pw-tv-loader__title">Booting AI Logic…</p>
      </div>
    </div>
  );
};

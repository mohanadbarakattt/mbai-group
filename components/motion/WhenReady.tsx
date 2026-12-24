import React, { Suspense, useEffect, useRef, useState } from 'react';

type Props = {
  /** Media query that must match, e.g. to keep 3D off phones. */
  media?: string;
  /** Wait until this spot is near the viewport instead of until the browser is idle. */
  near?: boolean;
  children: React.ReactNode;
};

/** Mounts decorative, lazily imported children only after the page is usable. Skipped under Save-Data. */
const WhenReady: React.FC<Props> = ({ media, near, children }) => {
  const [ready, setReady] = useState(false);
  const spot = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if ((navigator as any).connection?.saveData || (media && !window.matchMedia(media).matches)) return;
    if (near) {
      const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setReady(true); io.disconnect(); } }, { rootMargin: '600px' });
      io.observe(spot.current!);
      return () => io.disconnect();
    }
    let id = 0;
    const idle = () => { id = window.requestIdleCallback ? window.requestIdleCallback(() => setReady(true), { timeout: 2500 }) : window.setTimeout(() => setReady(true), 600); };
    if (document.readyState === 'complete') idle(); else window.addEventListener('load', idle, { once: true });
    return () => { window.removeEventListener('load', idle); if (window.cancelIdleCallback) window.cancelIdleCallback(id); else clearTimeout(id); };
  }, [media, near]);
  return ready ? <Suspense fallback={null}>{children}</Suspense> : <span ref={spot} aria-hidden />;
};

export default WhenReady;

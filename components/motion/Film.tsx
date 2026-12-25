import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play } from 'lucide-react';

type Props = { name: string; label: string; pause: string; play: string; className?: string };

/** A silent looping film from public/films. Shows its poster until it is near the screen, stays still for
 *  people who ask for less motion or less data, and can always be paused. Drawn by scripts/films. */
const Film: React.FC<Props> = ({ name, label, pause, play, className = '' }) => {
  const video = useRef<HTMLVideoElement>(null), stopped = useRef(false);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const v = video.current!;
    stopped.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches || !!(navigator as any).connection?.saveData;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting && !stopped.current) v.play().catch(() => {}); else if (!e.isIntersecting) v.pause(); }, { threshold: .25 });
    io.observe(v);
    return () => io.disconnect();
  }, []);
  const toggle = () => { const v = video.current!; stopped.current = !v.paused; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  return (
    <div className={`film ${className}`}>
      <video ref={video} src={`/films/${name}.mp4`} poster={`/films/${name}.webp`} width={1280} height={720} muted loop playsInline preload="none" role="img" aria-label={label} onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
      <button type="button" onClick={toggle} aria-label={playing ? pause : play}>{playing ? <Pause size={18} aria-hidden /> : <Play size={18} aria-hidden />}</button>
    </div>
  );
};
export default Film;

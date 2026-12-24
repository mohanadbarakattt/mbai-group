import React, { useEffect, useRef, useState } from 'react';
import { m, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform, useVelocity } from 'motion/react';
import { useI18n } from '../../i18n';
import { useHome } from '../../i18n/home';

const COPIES = 4;
const SPEED = 60; // px per second

/**
 * Services banner that speeds up and changes direction with the page scroll.
 * Adapted from Magic UI "Scroll Based Velocity" (MIT, magicui.design): added RTL, hover pause and a full stop under reduced motion.
 */
const Ticker: React.FC = () => {
  const items = useHome().ticker;
  const { dir } = useI18n();
  const box = useRef<HTMLDivElement>(null);
  const first = useRef<HTMLUListElement>(null);
  const [held, setHeld] = useState(false);
  const inView = useRef(true);
  const heading = useRef(1);
  const still = useReducedMotion();

  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const travelled = useMotionValue(0);
  const x = useTransform(travelled, (v) => {
    const w = first.current?.offsetWidth || 1;
    const at = ((v % w) + w) % w;
    return dir === 'rtl' ? at : -at;
  });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { inView.current = e.isIntersecting; });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);

  useAnimationFrame((_, delta) => {
    if (still || held || !inView.current) return;
    const v = velocity.get();
    if (Math.abs(v) > 40) heading.current = v < 0 ? -1 : 1;
    travelled.set(travelled.get() + heading.current * SPEED * (1 + Math.min(6, Math.abs(v) / 250)) * Math.min(delta, 50) / 1000);
  });

  return (
    <div className="ticker" ref={box} onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}>
      <m.div className="ticker-track" style={{ x }}>
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul key={copy} ref={copy === 0 ? first : undefined} aria-hidden={copy > 0}>
            {items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        ))}
      </m.div>
    </div>
  );
};

export default Ticker;

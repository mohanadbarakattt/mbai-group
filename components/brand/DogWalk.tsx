import React, { useEffect, useRef } from 'react';
import { drawDog } from './dogs';

type Dog = { id: 'raad' | 'spiky'; size: number; x: number; dir: 1 | -1; target: number; speed: number; rest: number; phase: number; jump: number; vy: number; sit: number };

const HEIGHT = 130;
const BASE = { sit: 0, lie: 0, beg: 0, roll: 0, jump: 0, phase: 0, stride: 0, tail: 0.4, tailSpeed: 8, headTilt: 0, headLook: 0, mouth: 0, eyes: 0, ear: 0.4, t: 0 };

/**
 * Raad and Spiky wander along the bottom edge of their container. Click one and
 * it jumps. Stops drawing off screen; with reduced motion they just sit.
 */
const DogWalk: React.FC<{ label: string }> = ({ label }) => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0, raf = 0, last = 0, t = 0, onScreen = false;

    const dogs: Dog[] = [
      { id: 'raad', size: 0.82, x: 0, dir: 1, target: 0, speed: 62, rest: 0, phase: 0, jump: 0, vy: 0, sit: 0 },
      { id: 'spiky', size: 0.82, x: 0, dir: 1, target: 0, speed: 46, rest: 0, phase: 0, jump: 0, vy: 0, sit: 0 },
    ];
    const pick = () => 70 + Math.random() * Math.max(1, width - 140);

    const draw = () => {
      ctx.clearRect(0, 0, width, HEIGHT);
      for (const d of dogs) {
        const walking = d.rest <= 0 && d.jump <= 0;
        drawDog(ctx, d.id, d.x, HEIGHT - 3, d.dir, d.size, {
          ...BASE, t, phase: d.phase, stride: walking && !still ? 1 : 0, sit: d.sit, jump: d.jump,
          mouth: d.jump > 0 ? 0.7 : 0.15, tongue: d.jump > 0 || d.id === 'spiky' ? 1 : 0, blink: (t + d.speed) % 4 < 0.12,
        });
      }
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now; t += dt;
      for (const d of dogs) {
        if (d.jump > 0 || d.vy > 0) {
          d.vy -= 620 * dt;
          d.jump = Math.max(0, d.jump + d.vy * dt);
          if (d.jump === 0) d.vy = 0;
        } else if (d.rest > 0) {
          d.rest -= dt;
          d.sit = d.rest > 0.4 ? Math.min(1, d.sit + dt * 3.5) : Math.max(0, d.sit - dt * 3.5);
          if (d.rest <= 0) { d.sit = 0; d.target = pick(); }
        } else {
          d.dir = d.target > d.x ? 1 : -1;
          d.x += d.dir * d.speed * dt;
          d.phase += (d.speed * dt) / (12 * d.size);
          if (Math.abs(d.target - d.x) < 3) d.rest = 2 + Math.random() * 4;
        }
      }
      draw();
      raf = requestAnimationFrame(step);
    };

    const resize = () => {
      const first = width === 0;
      width = canvas.clientWidth;
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      canvas.width = width * dpr; canvas.height = HEIGHT * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (first) {
        dogs[0].x = width * 0.12; dogs[1].x = width * 0.12 + 110;
        dogs[0].target = width * 0.7; dogs[1].target = width * 0.45;
        if (still) dogs.forEach((d) => { d.sit = 1; d.rest = 1; });
      }
      dogs.forEach((d) => { d.x = Math.min(d.x, width - 60); d.target = Math.min(d.target, width - 60); });
      draw();
    };

    const sync = () => {
      cancelAnimationFrame(raf);
      if (onScreen && !still) { last = performance.now(); raf = requestAnimationFrame(step); }
    };
    const ro = new ResizeObserver(resize); ro.observe(canvas);
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; sync(); }); io.observe(canvas);

    const poke = (e: PointerEvent) => {
      if (still) return;
      const x = e.clientX - canvas.getBoundingClientRect().left;
      const hit = dogs.find((d) => Math.abs(d.x - x) < 60);
      if (hit && hit.jump === 0) { hit.vy = 210; hit.jump = 0.1; hit.sit = 0; hit.rest = 0; }
    };
    canvas.addEventListener('pointerdown', poke);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener('pointerdown', poke); };
  }, []);

  return <canvas ref={ref} role="img" aria-label={label} className="dog-walk" style={{ height: HEIGHT }} />;
};

export default DogWalk;

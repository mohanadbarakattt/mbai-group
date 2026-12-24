import React, { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { PRODUCTS } from '../data/products';
import { useI18n } from '../../i18n';

gsap.registerPlugin(ScrollTrigger, useGSAP);

/**
 * Scroll and cursor choreography for the home page. Loaded after first paint and purely additive:
 * without it every section is already in its finished state.
 */
const ScrollMotion: React.FC = () => {
  const { dir, locale } = useI18n();
  const peek = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    const way = dir === 'rtl' ? -1 : 1;

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      // How it goes: the line is drawn from step to step as you scroll.
      const steps = gsap.utils.toArray<HTMLElement>('.steps li');
      if (steps.length) {
        const tl = gsap.timeline({ scrollTrigger: { trigger: '.steps', start: 'top 82%', end: 'top 32%', scrub: 0.5 } });
        steps.forEach((li) => {
          tl.from(li.querySelector('b'), { scale: 0, duration: 0.35, ease: 'back.out(2.5)' })
            .fromTo(li, { '--p': 0 }, { '--p': 1, duration: 1, ease: 'none' }, '<0.1');
        });
      }
      // Streams in, clips out: the two lines pass each other.
      gsap.utils.toArray<HTMLElement>('.reel h2 span').forEach((line, i) => {
        gsap.from(line, { x: way * (i ? 220 : -140), ease: 'none', scrollTrigger: { trigger: '.reel', start: 'top bottom', end: 'top 25%', scrub: 0.5 } });
      });
    });

    // Product index: the poster travels with the cursor.
    mm.add('(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const card = peek.current!;
      const strip = card.firstElementChild as HTMLElement;
      const list = document.querySelector<HTMLElement>('#ventures .index');
      if (!list) return;
      const rows = Array.from(list.children) as HTMLElement[];
      gsap.set(card, { scale: 0.6, autoAlpha: 0, xPercent: -50, yPercent: -50 });
      const x = gsap.quickTo(card, 'x', { duration: 0.5, ease: 'power3' });
      const y = gsap.quickTo(card, 'y', { duration: 0.5, ease: 'power3' });
      const tilt = gsap.quickTo(card, 'rotation', { duration: 0.6, ease: 'power3' });
      let lastX = 0;
      const level = gsap.delayedCall(0.1, () => tilt(0)).pause();
      const move = (e: PointerEvent) => {
        x(e.clientX); y(e.clientY);
        tilt(gsap.utils.clamp(-10, 10, (e.clientX - lastX) * 0.8));
        lastX = e.clientX;
        level.restart(true);
      };
      const over = (e: PointerEvent) => {
        const i = rows.findIndex((r) => r.contains(e.target as Node));
        if (i >= 0) gsap.to(strip, { yPercent: (-100 * i) / rows.length, duration: 0.5, ease: 'power3.out', overwrite: true });
      };
      const enter = (e: PointerEvent) => {
        lastX = e.clientX;
        gsap.set(card, { x: e.clientX, y: e.clientY });
        gsap.to(card, { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'power3.out', overwrite: 'auto' });
      };
      const leave = () => gsap.to(card, { scale: 0.6, autoAlpha: 0, duration: 0.25, overwrite: 'auto' });
      list.addEventListener('pointerenter', enter);
      list.addEventListener('pointermove', move);
      list.addEventListener('pointerover', over);
      list.addEventListener('pointerleave', leave);
      return () => {
        level.kill();
        list.removeEventListener('pointerenter', enter);
        list.removeEventListener('pointermove', move);
        list.removeEventListener('pointerover', over);
        list.removeEventListener('pointerleave', leave);
      };
    });
    return () => mm.revert();
  }, { dependencies: [dir, locale], revertOnUpdate: true });

  return (
    <div ref={peek} className="peek" aria-hidden>
      <div>{PRODUCTS.filter((p) => p.id !== 'clips').map((p) => <img key={p.id} src={p.poster} alt="" loading="lazy" decoding="async" />)}</div>
    </div>
  );
};

export default ScrollMotion;

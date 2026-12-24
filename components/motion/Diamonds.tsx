import React, { useEffect, useRef } from 'react';
// Only the parts of p5 this sketch draws with: the full build is several times larger.
import p5 from 'p5/core';
import shape from 'p5/shape';
import color from 'p5/color';
import math from 'p5/math';
import accessibility from 'p5/accessibility';

shape(p5);
color(p5);
math(p5);
accessibility(p5);

const COLOURS = ['#f77fb4', '#ffffff', '#f3cfc8', '#ef8570']; // light tones only, so the headline stays readable on top

/** A field of the banner's diamonds. They grow, turn and take product colours around the cursor. */
const Diamonds: React.FC = () => {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let stop = () => {};
    // p5 sets up asynchronously and cannot be removed before it has, so never start one that is about to unmount.
    const id = setTimeout(() => { stop = run(host.current!); }, 0);
    return () => { clearTimeout(id); stop(); };
  }, []);
  return <div ref={host} className="diamonds" aria-hidden />;
};

function run(el: HTMLElement) {
    const GAP = 46;
    let heat: number[] = [];
    let cols = 0;
    const mouse = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => { const r = el.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top; };
    window.addEventListener('pointermove', onMove, { passive: true });
    let refit = () => {};
    const sketch = new p5((p: any) => {
      const layout = () => { cols = Math.ceil(p.width / GAP) + 1; heat = new Array(cols * (Math.ceil(p.height / GAP) + 1)).fill(0); };
      p.setup = () => {
        p.pixelDensity(Math.min(window.devicePixelRatio, 2));
        p.createCanvas(el.clientWidth, el.clientHeight);
        p.noStroke(); p.rectMode(p.CENTER); p.frameRate(60);
        layout();
      };
      refit = () => { if (cols) { p.resizeCanvas(el.clientWidth, el.clientHeight); layout(); } };
      p.draw = () => {
        p.clear();
        const t = performance.now() / 1000;
        for (let i = 0; i < heat.length; i++) {
          const x = (i % cols) * GAP + 12; const y = Math.floor(i / cols) * GAP + 12;
          const near = Math.max(0, 1 - Math.hypot(mouse.x - x, mouse.y - y) / 170);
          heat[i] += (near - heat[i]) * (near > heat[i] ? 0.25 : 0.035); // quick to light up, slow to cool
          const h = heat[i];
          const wave = 1 + Math.sin(x * 0.011 + y * 0.017 + t * 1.3) * 0.45;
          p.push();
          p.translate(x, y);
          p.rotate(Math.PI / 4 + h * Math.PI);
          if (h > 0.04) p.fill(COLOURS[(i * 7) % COLOURS.length]); else p.fill(15, 32, 28, 26);
          p.square(0, 0, 5 * wave + h * 24);
          p.pop();
        }
      };
    }, el);
    const view = new IntersectionObserver(([e]) => { if (e.isIntersecting) sketch.loop(); else sketch.noLoop(); });
    view.observe(el);
    const size = new ResizeObserver(() => refit());
    size.observe(el);
    return () => { view.disconnect(); size.disconnect(); window.removeEventListener('pointermove', onMove); sketch.remove(); el.replaceChildren(); };
}

export default Diamonds;

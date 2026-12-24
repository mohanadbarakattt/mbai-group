import React, { useEffect, useRef } from 'react';
import {
  AmbientLight, Color, DirectionalLight, ExtrudeGeometry, Group, Mesh, MeshBasicMaterial, MeshLambertMaterial,
  PerspectiveCamera, Scene, WebGLRenderer,
} from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { MB_MARK_PATH } from '../Logo';

type Props = { front: string; side: string; turn: number };

/** The MB mark as a solid block. Leans to the pointer, can be dragged, and spins once per slide. */
const Mark3D: React.FC<Props> = ({ front, side, turn }) => {
  const host = useRef<HTMLDivElement>(null);
  const live = useRef({ front, side, turn });
  const redraw = useRef<() => void>(() => {});
  useEffect(() => { live.current = { front, side, turn }; redraw.current(); }, [front, side, turn]);

  useEffect(() => {
    const el = host.current!;
    let renderer: WebGLRenderer;
    try { renderer = new WebGLRenderer({ antialias: true, alpha: true }); } catch { return; } // no WebGL: the page works without it
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    el.appendChild(renderer.domElement);

    const scene = new Scene();
    const camera = new PerspectiveCamera(30, 1, 1, 2000);
    camera.position.z = 440;
    const sun = new DirectionalLight('#ffffff', 2.4);
    sun.position.set(-120, 180, 200);
    scene.add(new AmbientLight('#ffffff', 1.5), sun);

    const svg = new SVGLoader().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" d="${MB_MARK_PATH}"/></svg>`);
    const geometry = new ExtrudeGeometry(SVGLoader.createShapes(svg.paths[0]), { depth: 34, bevelEnabled: false, curveSegments: 20 });
    geometry.center();
    const face = new MeshBasicMaterial({ color: live.current.front });
    const edge = new MeshLambertMaterial({ color: live.current.side });
    const mark = new Mesh(geometry, [face, edge]);
    mark.rotation.x = Math.PI; // SVG y points down
    const rig = new Group();
    rig.add(mark);
    scene.add(rig);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const aim = { x: 0, y: 0 };
    const cFront = new Color(); const cSide = new Color();
    let spin = 0; let velocity = 0; let seen = live.current.turn; let raf = 0; let visible = false; let last = 0; let dragX: number | null = null;

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;
      const s = live.current;
      if (s.turn !== seen) { seen = s.turn; velocity += 9.2; }
      const ease = still ? 1 : 1 - Math.exp(-dt * 6);
      face.color.lerp(cFront.set(s.front), ease);
      edge.color.lerp(cSide.set(s.side), ease);
      if (!still) {
        spin += velocity * dt;
        velocity *= Math.exp(-dt * 1.6);
        // Once slow, settle on the nearest full turn so the logo always ends up readable.
        if (dragX === null && Math.abs(velocity) < 1.4) spin += (Math.round(spin / (Math.PI * 2)) * Math.PI * 2 - spin) * (1 - Math.exp(-dt * 3));
      }
      const sway = still ? 0 : Math.sin(now / 1600) * 0.09;
      rig.rotation.y += (-0.5 + spin + aim.x * 0.45 + sway - rig.rotation.y) * (still ? 1 : 1 - Math.exp(-dt * 9));
      rig.rotation.x += (0.24 + aim.y * 0.3 - rig.rotation.x) * ease;
      renderer.render(scene, camera);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    const start = () => { cancelAnimationFrame(raf); last = performance.now(); raf = requestAnimationFrame(frame); };
    redraw.current = () => { if (still) start(); };

    const size = new ResizeObserver(() => {
      const { width, height } = el.getBoundingClientRect();
      if (!width || !height) return;
      renderer.setSize(width, height);
      camera.aspect = width / height;
      camera.position.z = 330 * Math.max(1, 1.2 / camera.aspect);
      camera.updateProjectionMatrix();
      start();
    });
    size.observe(el);
    const view = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) start(); else cancelAnimationFrame(raf); });
    view.observe(el);

    const onMove = (e: PointerEvent) => {
      aim.x = (e.clientX / window.innerWidth) * 2 - 1;
      aim.y = (e.clientY / window.innerHeight) * 2 - 1;
      if (dragX !== null) { velocity = Math.max(-16, Math.min(16, (e.clientX - dragX) * 0.7)); dragX = e.clientX; }
    };
    const onDown = (e: PointerEvent) => { dragX = e.clientX; };
    const onUp = () => { dragX = null; };
    if (!still) {
      window.addEventListener('pointermove', onMove, { passive: true });
      window.addEventListener('pointerup', onUp);
      window.addEventListener('pointercancel', onUp);
      el.addEventListener('pointerdown', onDown);
    }
    return () => {
      cancelAnimationFrame(raf);
      size.disconnect(); view.disconnect();
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('pointercancel', onUp);
      el.removeEventListener('pointerdown', onDown);
      geometry.dispose(); face.dispose(); edge.dispose(); renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className="mark3d" aria-hidden />;
};

export default Mark3D;

import React, { lazy, useCallback, useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from 'lucide-react';
import SmartLink from '../SmartLink';
import DogWalk from '../brand/DogWalk';
import WhenReady from '../motion/WhenReady';
import { PRODUCTS, whatsapp } from '../data/products';
import { useI18n } from '../../i18n';
import { useHome } from '../../i18n/home';
import { useStatusLabel } from './status';

const Mark3D = lazy(() => import('../motion/Mark3D'));

const SLIDES = PRODUCTS.filter((p) => p.id !== 'be3ly');
const SECONDS = 5;

/** Headline plus product slideshow. The whole stage takes the colour of the current product. */
const HeroShow: React.FC = () => {
  const { dir, locale } = useI18n();
  const h = useHome();
  const statusLabel = useStatusLabel();
  const [viewport, embla] = useEmblaCarousel({ loop: true, align: 'center', direction: dir });
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(() => typeof window === 'undefined' || !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [held, setHeld] = useState(false);

  useEffect(() => { embla?.reInit({ direction: dir }); }, [embla, dir]);
  useEffect(() => {
    if (!embla) return;
    const onSelect = () => setIndex(embla.selectedScrollSnap());
    const onTouch = () => setPlaying(false);
    embla.on('select', onSelect).on('pointerDown', onTouch);
    return () => { embla.off('select', onSelect).off('pointerDown', onTouch); };
  }, [embla]);
  useEffect(() => {
    if (!embla || !playing || held) return;
    const id = setTimeout(() => { if (!document.hidden) embla.scrollNext(); }, SECONDS * 1000);
    return () => clearTimeout(id);
  }, [embla, playing, held, index]);

  // Once someone steers the slideshow it is theirs: it never moves on its own again unless they press play.
  const go = useCallback((i: number) => { setPlaying(false); embla?.scrollTo(i); }, [embla]);
  const step = (by: 1 | -1) => { setPlaying(false); if (by > 0) embla?.scrollNext(); else embla?.scrollPrev(); };
  const slide = SLIDES[index];
  const Prev = dir === 'rtl' ? ArrowRight : ArrowLeft;
  const Next = dir === 'rtl' ? ArrowLeft : ArrowRight;

  return (
    <section id="hero" className="stage" style={{ '--tone': slide.tone, '--on': slide.on } as React.CSSProperties}>
      <div className="wrap stage-head">
        <h1 key={locale}><span>{h.hero.line1}</span> <span>{h.hero.line2}</span></h1>
        <div className="stage-mark">
          <WhenReady media="(min-width: 1100px)">
            <Mark3D front={slide.on} side={slide.on === '#ffffff' ? '#ffb71b' : '#ffffff'} turn={index} />
          </WhenReady>
        </div>
        <div className="stage-pitch">
          <p>{h.hero.sub}</p>
          <div className="stage-actions">
            <a href={whatsapp(h.contact.message)} target="_blank" rel="noopener noreferrer" className="btn btn-on">{h.hero.whatsapp} <ArrowUpRight size={18} aria-hidden /></a>
            <a href="#ventures" className="btn btn-line">{h.hero.work}</a>
          </div>
        </div>
      </div>

      <div
        role="region" aria-roledescription="carousel" aria-label={h.hero.carousel}
        onMouseEnter={() => setHeld(true)} onMouseLeave={() => setHeld(false)}
        onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}
      >
        <div className="show" ref={viewport} dir={dir}>
          <div className="show-track">
            {SLIDES.map((p, i) => (
              <div key={p.id} className="show-slide" data-active={i === index} aria-roledescription="slide" aria-label={`${i + 1} / ${SLIDES.length}`} aria-hidden={i !== index}>
                <SmartLink href={p.href} tabIndex={i === index ? 0 : -1} onClick={(e) => { if (i !== index) { e.preventDefault(); go(i); } }}>
                  <img src={p.poster} alt={`${p.name}. ${h.products[p.id]}`} width={1600} height={900} draggable={false} fetchPriority={i === 0 ? 'high' : 'auto'} decoding="async" />
                </SmartLink>
              </div>
            ))}
          </div>
        </div>

        <div className="wrap show-bar">
          <div className="show-caption" key={slide.id}>
            <strong>{slide.name}</strong>
            <span>{h.products[slide.id]}</span>
            <em>{statusLabel(slide.status)}</em>
          </div>
          <div className="show-controls">
            <button type="button" onClick={() => step(-1)} aria-label={h.hero.prev}><Prev size={20} /></button>
            <div className="show-dots">
              {SLIDES.map((p, i) => (
                <button key={p.id} type="button" onClick={() => go(i)} aria-label={p.name} aria-current={i === index}>
                  <i key={`${i === index}-${playing}-${held}`} style={playing ? { animationDuration: `${SECONDS}s`, animationPlayState: held ? 'paused' : 'running' } : { animation: 'none', width: i === index ? '100%' : 0 }} />
                </button>
              ))}
            </div>
            <button type="button" onClick={() => step(1)} aria-label={h.hero.next}><Next size={20} /></button>
            <button type="button" onClick={() => setPlaying((v) => !v)} aria-label={playing ? h.hero.pause : h.hero.play}>{playing ? <Pause size={18} /> : <Play size={18} />}</button>
          </div>
        </div>
      </div>

      <DogWalk label={h.dogs} />
    </section>
  );
};

export default HeroShow;

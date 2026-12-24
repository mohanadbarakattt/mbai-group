import React, { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import SmartLink from '../SmartLink';
import { whatsapp } from '../data/products';
import { useHome, type NeedId } from '../../i18n/home';

const NEEDS: { id: NeedId; image: string; href: string; tone: string }[] = [
  { id: 'site', image: '/autoleads-images/lashcartel.webp', href: 'https://www.lashcartelcosmetics.com', tone: '#f3cfc8' },
  { id: 'leads', image: '/thumbnails/cards/autoleads.webp', href: 'https://autoleadss.com', tone: '#ef8570' },
  { id: 'app', image: '/tut/tut-desktop.webp', href: 'https://tutapp.co', tone: '#f2a985' },
  { id: 'clips', image: '/thumbnails/cards/autoclipper.webp', href: '/clips', tone: '#131a2b' },
];

/** Tabs: the visitor names their need, we answer with one sentence, one example, one button. */
const Needs: React.FC = () => {
  const { needs } = useHome();
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const need = NEEDS[active];
  const copy = needs.items[need.id];

  const onKey = (e: React.KeyboardEvent) => {
    const move = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!move) return;
    e.preventDefault();
    const next = (active + move + NEEDS.length) % NEEDS.length;
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section id="services" className="wrap block">
      <h2>{needs.heading}</h2>
      <p className="lede">{needs.sub}</p>
      <div className="needs">
        <div role="tablist" aria-orientation="vertical" aria-label={needs.heading} className="needs-tabs" onKeyDown={onKey}>
          {NEEDS.map((n, i) => (
            <button
              key={n.id} ref={(el) => { tabs.current[i] = el; }} type="button" role="tab" id={`need-${n.id}`}
              aria-selected={i === active} aria-controls="need-panel" tabIndex={i === active ? 0 : -1}
              onClick={() => setActive(i)}
            >
              {i === active && <m.span layoutId="need-marker" className="needs-marker" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />}
              <span>{needs.items[n.id].tab}</span>
            </button>
          ))}
        </div>
        <div role="tabpanel" id="need-panel" aria-labelledby={`need-${need.id}`} className="needs-panel">
          <div className="needs-image" style={{ background: need.tone }}>
            <AnimatePresence initial={false} mode="popLayout">
              <m.img
                key={need.id} src={need.image} alt="" decoding="async"
                initial={{ y: '112%', rotate: 5 }} animate={{ y: 0, rotate: 0 }} exit={{ y: '-112%', rotate: -5 }}
                transition={{ type: 'spring', stiffness: 210, damping: 27 }}
              />
            </AnimatePresence>
          </div>
          <p>{copy.text}</p>
          <div className="row">
            <a className="btn btn-ink" href={whatsapp(copy.message)} target="_blank" rel="noopener noreferrer">{needs.ask} <ArrowUpRight size={18} aria-hidden /></a>
            <SmartLink className="textlink" href={need.href}>{copy.proof}</SmartLink>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Needs;

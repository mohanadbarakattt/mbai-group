import React from 'react';
import { Link } from 'wouter';
import { ArrowUpRight, Github } from 'lucide-react';
import { CLIPS, AUTOCLIPPER_REPO } from '../data/clips';
import { whatsapp } from '../data/products';
import { useHome } from '../../i18n/home';

/** Night-coloured banner with a moving reel of clip covers. Covers only: videos play on /clips. */
const ClipReel: React.FC = () => {
  const { clips } = useHome();
  return (
    <section id="autoclipper" className="reel">
      <div className="wrap reel-head">
        <h2><span>{clips.heading1}</span> <span>{clips.heading2}</span></h2>
        <div>
          <p>{clips.text}</p>
          <div className="row">
            <a className="btn btn-sun" href={whatsapp(clips.message)} target="_blank" rel="noopener noreferrer">{clips.cta} <ArrowUpRight size={18} aria-hidden /></a>
            <Link href="/clips" className="textlink">{clips.all}</Link>
            <a href={AUTOCLIPPER_REPO} target="_blank" rel="noopener noreferrer" className="textlink"><Github size={16} aria-hidden /> {clips.code}</a>
          </div>
        </div>
      </div>
      <div className="reel-window" dir="ltr">
        <div className="reel-track">
          {[0, 1].map((copy) => (
            <div key={copy} aria-hidden={copy > 0}>
              {CLIPS.map((c) => (
                <Link key={c.id} href={`/clips#${c.id}`} tabIndex={copy > 0 ? -1 : undefined} aria-label={c.title}>
                  <img src={c.poster} alt="" loading="lazy" decoding="async" width={720} height={1280} />
                </Link>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ClipReel;

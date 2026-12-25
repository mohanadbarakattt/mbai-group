import React from 'react';
import { Link } from 'wouter';
import { ArrowUpRight } from 'lucide-react';
import { useI18n } from '../../i18n';
import { useBook } from '../../i18n/book';
import Film from '../motion/Film';

/** The paid consultation, on the home page. */
const Consult: React.FC = () => {
  const c = useBook(), { locale } = useI18n();
  return (
    <section id="consult" className="consult">
      <div className="wrap">
        <div>
          <h2>{c.band.heading}</h2>
          <p>{c.band.text}</p>
          <Link href={locale === 'ar' ? '/ar/book' : '/book'} className="btn btn-sun">{c.band.cta} <ArrowUpRight size={18} aria-hidden /></Link>
        </div>
        <Film name="book" label={c.film} pause={c.pause} play={c.play} />
      </div>
    </section>
  );
};
export default Consult;

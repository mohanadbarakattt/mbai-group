import React, { lazy } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { whatsapp } from './data/products';
import { useHome } from '../i18n/home';
import WhenReady from './motion/WhenReady';

const Diamonds = lazy(() => import('./motion/Diamonds'));

const EMAIL = 'mohanad.barakat@mbai-group.com';

const Contact: React.FC = () => {
  const { contact } = useHome();
  return (
    <section id="contact" className="contact">
      <WhenReady near media="(hover: hover) and (min-width: 1024px) and (prefers-reduced-motion: no-preference)"><Diamonds /></WhenReady>
      <div className="wrap">
        <h2>{contact.heading}</h2>
        <p>{contact.text}</p>
        <div className="row">
          <a className="btn btn-ink btn-big" href={whatsapp(contact.message)} target="_blank" rel="noopener noreferrer">{contact.whatsapp} <ArrowUpRight size={20} aria-hidden /></a>
          <a className="textlink" href={`mailto:${EMAIL}`}><bdi>{EMAIL}</bdi></a>
          <a className="textlink" href="https://www.linkedin.com/in/mohanad-barakat-4b8a9b109" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

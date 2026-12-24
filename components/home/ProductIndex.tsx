import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import SmartLink from '../SmartLink';
import { PRODUCTS } from '../data/products';
import { useHome } from '../../i18n/home';
import { useStatusLabel } from './status';

/** The group's own products as a scannable index. Each row fills with its product's colour. */
const ProductIndex: React.FC = () => {
  const h = useHome();
  const statusLabel = useStatusLabel();
  return (
    <section id="ventures" className="block">
      <div className="wrap">
        <h2>{h.ventures.heading}</h2>
        <p className="lede">{h.ventures.sub}</p>
      </div>
      <ul className="index">
        {PRODUCTS.filter((p) => p.id !== 'clips').map((p) => (
          <li key={p.id} style={{ '--tone': p.tone, '--on': p.on } as React.CSSProperties}>
            <SmartLink href={p.href} className="wrap">
              <strong>{p.name}</strong>
              <span>{h.products[p.id]}</span>
              <em>{statusLabel(p.status)}</em>
              <ArrowUpRight className="flip" size={28} aria-hidden />
            </SmartLink>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default ProductIndex;

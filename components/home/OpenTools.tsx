import React from 'react';
import { Link } from 'wouter';
import { OPEN_SOURCE } from '../data/repos';
import { useHome } from '../../i18n/home';

const OpenTools: React.FC = () => {
  const { open } = useHome();
  return (
    <section id="projects" className="wrap block">
      <div className="split-head">
        <div><h2>{open.heading}</h2><p className="lede">{open.sub}</p></div>
        <Link href="/open-source" className="textlink">{open.all}</Link>
      </div>
      <ul className="tools">
        {OPEN_SOURCE.map((r) => (
          <li key={r.name}>
            <a href={r.repo} target="_blank" rel="noopener noreferrer">
              <img src={r.thumbnail} alt="" loading="lazy" decoding="async" width={1200} height={600} />
              <strong>{r.name}</strong>
              <span>{open.code}</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
};

export default OpenTools;

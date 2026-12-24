import React from 'react';
import { Link } from 'wouter';
import { useHome } from '../../i18n/home';

const Founder: React.FC = () => {
  const { founder } = useHome();
  return (
    <section id="founder" className="founder">
      <div className="founder-photo"><img src="/avatar.webp" alt="Mohanad Barakat holding Spiky and Raad" width={900} height={900} loading="lazy" decoding="async" /></div>
        <figure>
          <blockquote>{founder.quote}</blockquote>
          <figcaption><strong>Mohanad Barakat</strong> {founder.role}</figcaption>
          <Link href="/about" className="textlink">{founder.story}</Link>
        </figure>
    </section>
  );
};

export default Founder;

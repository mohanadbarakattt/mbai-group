import React from 'react';
import { Plus } from 'lucide-react';
import { useHome } from '../i18n/home';

/** Client questions. App.tsx builds the FAQPage JSON-LD from the same copy. */
const FAQSection: React.FC = () => {
  const { faq } = useHome();
  return (
    <section id="faq" className="wrap block faq">
      <h2>{faq.heading}</h2>
      <div>
        {faq.items.map((item) => (
          <details key={item.q} name="faq">
            <summary>{item.q} <Plus size={22} aria-hidden /></summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
};

export default FAQSection;

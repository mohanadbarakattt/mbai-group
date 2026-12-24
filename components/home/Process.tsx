import React from 'react';
import { useI18n } from '../../i18n';
import { useHome } from '../../i18n/home';

const Process: React.FC = () => {
  const { dict } = useI18n();
  const h = useHome();
  return (
    <section id="how-we-work" className="wrap block">
      <div className="split-head">
        <h2>{h.process.heading}</h2>
        <p className="lede">{dict.howWeWork.avgTimeLabel} <strong>{dict.howWeWork.avgTimeValue}</strong></p>
      </div>
      <ol className="steps">
        {dict.howWeWork.steps.map((s, i) => (
          <li key={s.title}>
            <b aria-hidden>{i + 1}</b>
            <h3>{s.title}</h3>
            <p>{s.punch}</p>
          </li>
        ))}
      </ol>
    </section>
  );
};

export default Process;

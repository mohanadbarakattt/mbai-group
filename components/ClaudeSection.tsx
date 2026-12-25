import React, { useEffect, useRef, useState } from 'react';
import { Bot, GitBranch, Cpu, Layers, Workflow, ArrowRight } from 'lucide-react';

const CAPABILITIES = [
  { icon: <Workflow size={16} />, title: 'Several agents', sub: 'One plans, others build' },
  { icon: <GitBranch size={16} />, title: 'Own skills', sub: 'Good methods, saved' },
  { icon: <Layers size={16} />, title: 'Same way everywhere', sub: 'Every product, one method' },
  { icon: <Cpu size={16} />, title: 'Memory', sub: 'Nothing explained twice' },
];

const AGENTS = [
  { label: 'Executor', sub: 'Builds' },
  { label: 'Grunt', sub: 'Small, repeated jobs' },
  { label: 'Reviewer', sub: 'Looks for mistakes' },
];

const ClaudeSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect(); } }, { threshold: 0.1 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <section id="claude" dir="ltr" ref={ref} className="py-20 px-6 bg-transparent border-y border-[#d6ddd6] overflow-hidden relative">
      <div className="max-w-6xl mx-auto relative">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>

          {/* Left — positioning copy */}
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#0b6b5e] mb-4 flex items-center gap-2">
              <Bot size={13} /> Built with Claude
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[#0f201c] leading-tight mb-4">
              How I work with Claude
            </h2>
            <p className="text-[#4d5f59] text-sm leading-relaxed mb-8 max-w-lg">
              One model plans the work. Others build it and check it.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {CAPABILITIES.map((c, i) => (
                <div
                  key={c.title}
                  className={`flex items-center gap-3 bg-[#f5f7f2] hover:bg-[#ffffff] border border-[#d6ddd6] hover:border-[#d6ddd6] rounded-xl px-4 py-3.5 transition-all duration-300 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
                  style={{ transitionDelay: visible ? `${i * 80 + 150}ms` : '0ms', transitionProperty: 'opacity, transform, background-color, border-color' }}
                >
                  <div className="text-[#0b6b5e] shrink-0">{c.icon}</div>
                  <div>
                    <p className="text-[#0f201c] text-xs font-semibold leading-none mb-1">{c.title}</p>
                    <p className="text-[#4d5f59] text-[10px] leading-none">{c.sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — the actual delegation pattern, as a simple flow */}
          <div className="glass-card rounded-2xl p-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#0b6b5e] mb-6">Who does what</p>
            <div className="flex flex-col items-center gap-3">
              <div className="w-full rounded-xl border border-[#0b6b5e]/30 bg-[#0b6b5e]/10 px-5 py-3 text-center">
                <p className="text-[#0f201c] font-bold text-sm">Orchestrator</p>
                <p className="text-[#4d5f59] text-xs">Plans and reviews</p>
              </div>
              <ArrowRight size={16} className="text-[#5b6c66] rotate-90" />
              <div className="w-full grid grid-cols-3 gap-2.5">
                {AGENTS.map((a) => (
                  <div key={a.label} className="rounded-xl border border-[#d6ddd6] bg-[#f5f7f2] px-2.5 py-3 text-center">
                    <p className="text-[#0f201c] font-semibold text-xs">{a.label}</p>
                    <p className="text-[#4d5f59] text-[9px] mt-1 leading-tight">{a.sub}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ClaudeSection;

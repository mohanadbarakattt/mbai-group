import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Download } from 'lucide-react';
import SmartLink from '../SmartLink';
import data from '../data/toolkit.json';

type Kind = 'kit' | 'skill' | 'prompt' | 'stack';
type Entry = {
  id: string; type: Kind; title: string; text: string; project: string; added: string;
  body?: string; items?: string[][]; install?: string; link?: { href: string; label: string };
};

// Edit with `node scripts/toolkit.mjs add <entry.json>`, which checks for private details.
const ENTRIES = data as Entry[];
const FILTERS: { id: Kind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'kit', label: 'Kits' }, { id: 'skill', label: 'Skills' }, { id: 'prompt', label: 'Prompts' }, { id: 'stack', label: 'Stacks' },
];
const KIND: Record<Kind, string> = { kit: 'Kit', skill: 'Skill', prompt: 'Prompt', stack: 'Stack' };
const button = 'inline-flex items-center gap-1.5 min-h-10 px-3.5 rounded-md border border-[#d6ddd6] bg-white text-sm hover:border-[#0f201c] transition-colors';

const CopyButton: React.FC<{ text: string }> = ({ text }) => {
  const [state, setState] = useState<'idle' | 'done' | 'failed'>('idle');
  const timer = useRef<number>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try { await navigator.clipboard.writeText(text); setState('done'); } catch { setState('failed'); }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2500);
  };
  return (
    <button type="button" onClick={copy} className={button} aria-live="polite">
      {state === 'done' ? <Check size={15} aria-hidden /> : <Copy size={15} aria-hidden />}
      {state === 'done' ? 'Copied' : state === 'failed' ? 'Select the text to copy' : 'Copy'}
    </button>
  );
};

const download = (body: string) => {
  const url = URL.createObjectURL(new Blob([body], { type: 'text/markdown' }));
  const a = document.createElement('a');
  a.href = url; a.download = 'SKILL.md'; a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const Row: React.FC<{ entry: Entry }> = ({ entry: e }) => (
  <details id={e.id} className="group border-t border-[#d6ddd6] scroll-mt-28">
    <summary className="flex items-start gap-4 py-5 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
      <span className="flex-1 min-w-0">
        <span className="flex flex-wrap items-baseline gap-x-3">
          <strong className="text-lg font-semibold">{e.title}</strong>
          <span className="text-sm text-[#0b6b5e]">{KIND[e.type]} from {e.project}</span>
        </span>
        <span className="block mt-1 text-[#4d5f59]">{e.text}</span>
      </span>
      <ChevronDown size={20} aria-hidden className="shrink-0 mt-1 transition-transform group-open:rotate-180" />
    </summary>
    <div className="pb-7">
      {e.items && (
        <dl className="grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-x-6 mb-5">
          {e.items.map(([tool, why]) => (
            <React.Fragment key={tool}>
              <dt className="font-medium pt-2">{tool}</dt>
              <dd className="m-0 sm:pt-2 text-[#4d5f59]">{why}</dd>
            </React.Fragment>
          ))}
        </dl>
      )}
      {e.body && (
        <pre tabIndex={0} aria-label={`${e.title}, full text`} className="mb-4 max-h-96 overflow-y-auto whitespace-pre-wrap break-words rounded-lg border border-[#d6ddd6] bg-white p-4 text-[13px] leading-relaxed font-mono">{e.body}</pre>
      )}
      {e.install && (
        <>
          <p className="mb-2 text-sm text-[#4d5f59]">Install in Claude Code:</p>
          <pre tabIndex={0} aria-label={`Install ${e.title}`} className="mb-4 whitespace-pre-wrap break-words rounded-lg border border-[#d6ddd6] bg-white p-4 text-[13px] leading-relaxed font-mono">{e.install}</pre>
        </>
      )}
      <div className="flex flex-wrap items-center gap-3">
        {e.install && <CopyButton text={e.install} />}
        {e.body && <CopyButton text={e.body} />}
        {e.type === 'skill' && e.body && (
          <button type="button" onClick={() => download(e.body!)} className={button}><Download size={15} aria-hidden /> Download SKILL.md</button>
        )}
        {e.link && <SmartLink href={e.link.href} className="text-sm font-medium text-[#0b6b5e] underline underline-offset-4 py-2">{e.link.label}</SmartLink>}
      </div>
    </div>
  </details>
);

const Toolkit: React.FC = () => {
  const [filter, setFilter] = useState<Kind | 'all'>('all');
  const shown = ENTRIES.filter((e) => filter === 'all' || e.type === filter);

  // Links such as /open-source#site-audit open that entry.
  useEffect(() => {
    const el = document.getElementById(window.location.hash.slice(1) || '-');
    if (el instanceof HTMLDetailsElement) { el.open = true; requestAnimationFrame(() => el.scrollIntoView()); }
  }, []);

  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="mb-16 scroll-mt-28">
      <h2 id="toolkit-title" className="text-2xl font-semibold mb-2">Kits, skills, prompts and stacks</h2>
      <p className="text-[#4d5f59] mb-6 max-w-2xl">What we use while building, added as we go. A kit teaches an AI a whole job, and works with Claude, ChatGPT, Gemini and others. For a single skill, save the file as <code className="font-mono text-[0.9em]">.claude/skills/its-name/SKILL.md</code> and Claude Code picks it up.</p>
      <div role="group" aria-label="Show" className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
            className={`min-h-10 px-4 rounded-md border text-sm transition-colors ${filter === f.id ? 'bg-[#0f201c] border-[#0f201c] text-white' : 'bg-white border-[#d6ddd6] hover:border-[#0f201c]'}`}>{f.label}</button>
        ))}
      </div>
      <div className="border-b border-[#d6ddd6]">{shown.map((e) => <Row key={e.id} entry={e} />)}</div>
    </section>
  );
};

export default Toolkit;

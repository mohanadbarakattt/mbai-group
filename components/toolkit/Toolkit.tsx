import React, { useEffect, useRef, useState } from 'react';
import { Check, Copy, Download, X } from 'lucide-react';
import SmartLink from '../SmartLink';
import { JoinForm, useMember } from './member';
import data from '../data/toolkit.json';

type Kind = 'kit' | 'skill' | 'prompt' | 'stack' | 'asset';
type Entry = {
  id: string; type: Kind; title: string; text: string; project: string; added: string;
  body?: string; items?: string[][]; install?: string; link?: { href: string; label: string }; thumbnail?: string;
};

// Edit with `node scripts/toolkit.mjs add <entry.json>`, which checks for private details.
const ENTRIES = data as Entry[];
const FILTERS: { id: Kind | 'all'; label: string }[] = [
  { id: 'all', label: 'All' }, { id: 'kit', label: 'Kits' }, { id: 'skill', label: 'Skills' }, { id: 'prompt', label: 'Prompts' }, { id: 'stack', label: 'Stacks' }, { id: 'asset', label: 'Assets' },
];
const KIND: Record<Kind, string> = { kit: 'Kit', skill: 'Skill', prompt: 'Prompt', stack: 'Stack', asset: 'Asset' };
const thumb = (e: Entry) => e.thumbnail ?? `/thumbnails/cards/${e.id}.webp`;
const button = 'inline-flex items-center gap-1.5 min-h-10 px-3.5 rounded-md border border-[#d6ddd6] bg-white text-sm hover:border-[#0f201c] transition-colors';

export const CopyButton: React.FC<{ text: string; label?: string }> = ({ text, label = 'Copy' }) => {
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
      {state === 'done' ? 'Copied' : state === 'failed' ? 'Select the text to copy' : label}
    </button>
  );
};

const download = (body: string) => {
  const url = URL.createObjectURL(new Blob([body], { type: 'text/markdown' }));
  const a = document.createElement('a');
  a.href = url; a.download = 'SKILL.md'; a.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
};

const Card: React.FC<{ entry: Entry; open: () => void }> = ({ entry: e, open }) => (
  <li id={e.id} className="scroll-mt-28 min-w-0">
    <button type="button" onClick={open} aria-haspopup="dialog" className="group w-full h-full text-left rounded-2xl border border-[#d6ddd6] bg-white overflow-hidden flex flex-col hover:border-[#0f201c] transition-colors">
      <span className="block overflow-hidden"><img src={thumb(e)} alt="" loading="lazy" decoding="async" width={720} height={360} className="w-full aspect-[2/1] object-cover transition-transform duration-300 group-hover:scale-[1.04]" /></span>
      <span className="block p-5">
        <span className="block text-sm text-[#0b6b5e] mb-1">{KIND[e.type]} from {e.project}</span>
        <strong className="block text-lg font-semibold leading-snug">{e.title}</strong>
        <span className="block mt-1.5 text-[15px] leading-relaxed text-[#4d5f59]">{e.text}</span>
      </span>
    </button>
  </li>
);

const Details: React.FC<{ entry: Entry }> = ({ entry: e }) => {
  const member = useMember();
  return (
    <div>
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
          <pre tabIndex={0} aria-label={`How to install ${e.title}`} className="mb-4 whitespace-pre-wrap break-words rounded-lg border border-[#d6ddd6] bg-white p-4 text-[13px] leading-relaxed font-mono">{e.install}</pre>
        </>
      )}
      {!member ? <JoinForm source={e.id} why="Enter your email once to copy and download everything" button="Unlock, free" /> : <div className="flex flex-wrap items-center gap-3">
        {e.install && <CopyButton text={e.install} />}
        {e.body && <CopyButton text={e.body} />}
        {e.type === 'skill' && e.body && (
          <button type="button" onClick={() => download(e.body!)} className={button}><Download size={15} aria-hidden /> Download SKILL.md</button>
        )}
        {e.link && <SmartLink href={e.link.href} className="text-sm font-medium text-[#0b6b5e] underline underline-offset-4 py-2">{e.link.label}</SmartLink>}
      </div>}
    </div>
  );
};

const Toolkit: React.FC = () => {
  const [filter, setFilter] = useState<Kind | 'all'>('all');
  const shown = ENTRIES.filter((e) => filter === 'all' || e.type === filter);

  const [entry, setEntry] = useState<Entry | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  // Links such as /open-source#site-audit open that entry, on load and from links on this page.
  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1);
      const found = ENTRIES.find((e) => e.id === id);
      if (!found && id !== 'toolkit') return;
      setFilter('all');
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView());
      if (found) setEntry(found);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);
  useEffect(() => { if (entry && !dialog.current?.open) dialog.current?.showModal(); }, [entry]);
  // Closing also clears the hash, so the same link works again.
  const closed = () => { setEntry(null); if (window.location.hash) window.history.replaceState(window.history.state, '', window.location.pathname + window.location.search); };

  return (
    <section id="toolkit" aria-labelledby="toolkit-title" className="pt-8 mb-16 scroll-mt-28">
      <h2 id="toolkit-title" className="text-2xl font-semibold mb-2">Kits, skills, prompts and assets</h2>
      <p className="text-[#4d5f59] mb-6 max-w-2xl">What we use while building, added as we go. Open one to read it. Your email, once, unlocks copying and downloads. A kit teaches an AI a whole job, and works with Claude, ChatGPT, Gemini and others. For a single skill, save the file as <code className="font-mono text-[0.9em]">.claude/skills/its-name/SKILL.md</code> and Claude Code picks it up.</p>
      <div role="group" aria-label="Show" className="flex flex-wrap gap-2 mb-6">
        {FILTERS.map((f) => (
          <button key={f.id} type="button" aria-pressed={filter === f.id} onClick={() => setFilter(f.id)}
            className={`min-h-10 px-4 rounded-md border text-sm transition-colors ${filter === f.id ? 'bg-[#0f201c] border-[#0f201c] text-white' : 'bg-white border-[#d6ddd6] hover:border-[#0f201c]'}`}>{f.label}</button>
        ))}
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 list-none p-0 m-0">{shown.map((e) => <Card key={e.id} entry={e} open={() => setEntry(e)} />)}</ul>
      <dialog ref={dialog} aria-labelledby="toolkit-entry" onClose={closed} onClick={(ev) => { if (ev.target === ev.currentTarget) ev.currentTarget.close(); }}
        className="m-auto w-[min(46rem,calc(100vw-2rem))] max-h-[88dvh] overflow-y-auto overscroll-contain rounded-2xl bg-[#f5f7f2] text-[#0f201c] p-0 backdrop:bg-[#0f201c]/70">
        {entry && (
          <div>
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-3 bg-[#f5f7f2] border-b border-[#d6ddd6]">
              <span className="text-sm text-[#0b6b5e]">{KIND[entry.type]} from {entry.project}</span>
              <button type="button" onClick={() => dialog.current?.close()} className={button}><X size={15} aria-hidden /> Close</button>
            </div>
            <img src={thumb(entry)} alt="" width={720} height={360} className="w-full aspect-[5/2] object-cover" />
            <div className="p-6">
              <h3 id="toolkit-entry" className="text-2xl font-semibold mb-1">{entry.title}</h3>
              <p className="text-[#4d5f59] mb-5">{entry.text}</p>
              <Details entry={entry} />
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default Toolkit;

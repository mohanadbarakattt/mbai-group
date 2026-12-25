import React, { useId, useState, useSyncExternalStore } from 'react';

// One email opens the whole library. The browser keeps only the personal key, never the email.
const STORE = 'mbai-library-key';
const listeners = new Set<() => void>();
let current: string | null = null;
try { current = localStorage.getItem(STORE); } catch { /* storage is blocked: ask again next visit */ }
const save = (v: string) => { current = v; try { if (v !== 'open') localStorage.setItem(STORE, v); } catch { /* works for this visit */ } listeners.forEach((l) => l()); };

/** null until the person has joined. address is their own connector address. */
export function useMember() {
  const key = useSyncExternalStore((l) => { listeners.add(l); return () => listeners.delete(l); }, () => current, () => null);
  return key === null ? null : { address: `https://mbai-group.com/mcp${/^[a-f0-9]{20}$/.test(key) ? `/${key}` : ''}` };
}

export const JoinForm: React.FC<{ source: string; why: string; button: string; dark?: boolean }> = ({ source, why, button, dark }) => {
  const id = useId();
  const [email, setEmail] = useState(''), [news, setNews] = useState(false), [website, setWebsite] = useState('');
  const [busy, setBusy] = useState(false), [error, setError] = useState('');
  const submit = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const r = await fetch('/api/join', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, news, source, website }) });
      const d = await r.json();
      if (d.key || d.open) save(d.key ?? 'open'); else setError(d.error ?? 'That did not work. Try again.');
    } catch { setError('Could not connect. Check your internet and try again.'); }
    setBusy(false);
  };
  const soft = dark ? 'text-white/75' : 'text-[#4d5f59]';
  return (
    <form onSubmit={submit} className="max-w-lg">
      <label htmlFor={id} className="block font-medium mb-2">{why}</label>
      <div className="flex flex-wrap gap-2">
        <input id={id} type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-describedby={`${id}-note`} aria-invalid={!!error}
          className="flex-1 min-w-52 min-h-11 rounded-md border border-[#d6ddd6] bg-white text-[#0f201c] placeholder:text-[#5d6f69] px-3.5 text-base" />
        <button type="submit" disabled={busy} className={`min-h-11 px-5 rounded-md text-sm font-medium disabled:opacity-60 ${dark ? 'bg-[#ffb71b] text-[#0f201c]' : 'bg-[#0b6b5e] text-white'}`}>{busy ? 'One moment' : button}</button>
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={website} onChange={(e) => setWebsite(e.target.value)} className="hidden" />
      <label className={`flex items-start gap-2.5 mt-3 text-sm ${soft}`}>
        <input type="checkbox" checked={news} onChange={(e) => setNews(e.target.checked)} className="mt-0.5 size-4 shrink-0 accent-[#0b6b5e]" /> Email me when new kits and skills are added
      </label>
      <p role="alert" className={`text-sm ${error ? `mt-2 ${dark ? 'text-[#ffb71b]' : 'text-[#a33a20]'}` : ''}`}>{error}</p>
      <p id={`${id}-note`} className={`mt-2 text-sm ${soft}`}>You do this once. We save your email and count how often your address is used, never what you ask. <a href="/privacy" className="underline underline-offset-4 text-inherit">Privacy</a></p>
    </form>
  );
};

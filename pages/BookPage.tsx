import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Paperclip } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Film from '../components/motion/Film';
import { whatsapp } from '../components/data/products';
import { useI18n } from '../i18n';
import { useBook, type BookCopy } from '../i18n/book';

type Status = keyof BookCopy['status'];
type Booking = { reference: string; starts: string; minutes: number; price: number; status: Status; held_until: string; has_proof: boolean };
type Offer = { open: boolean; prices: Record<string, number>; free?: string[] };
type ErrorCode = keyof BookCopy['errors'];

const STORE = 'mbai-booking', MAX = 4_000_000;
const LANGUAGE = { en: 'en-GB', ar: 'ar-EG-u-nu-latn', franco: 'en-GB' } as const;
const remembered = () => { try { return localStorage.getItem(STORE) ?? ''; } catch { return ''; } };
const remember = (t: string) => { try { if (t) localStorage.setItem(STORE, t); else localStorage.removeItem(STORE); } catch { /* storage is blocked: the booking lives for this visit */ } };
async function api(method: string, body?: object | Blob, token?: string) {
  const r = await fetch('/api/book', { method, headers: { ...(token && { 'x-booking': token }), ...(body && { 'Content-Type': body instanceof Blob ? 'application/octet-stream' : 'application/json' }) }, body: body instanceof Blob ? body : body && JSON.stringify(body) });
  const d = await r.json().catch(() => ({}));
  if (!r.ok) throw (d.error ?? (r.status === 413 ? 'big' : 'server')) as ErrorCode;
  return d;
}

const CopyRow: React.FC<{ label: string; value: string; hint?: string; c: BookCopy }> = ({ label, value, hint, c }) => {
  const [done, setDone] = useState(false);
  const copy = async () => { try { await navigator.clipboard.writeText(value); setDone(true); window.setTimeout(() => setDone(false), 1800); } catch { /* the text can still be selected */ } };
  return (
    <div className="pay-row">
      <dt>{label}</dt>
      <dd><bdi>{value}</bdi>{hint && <small>{hint}</small>}</dd>
      <button type="button" onClick={copy} aria-label={`${c.copy} ${label}`}>{done ? <Check size={16} aria-hidden /> : <Copy size={16} aria-hidden />} <span aria-live="polite">{done ? c.copied : c.copy}</span></button>
    </div>
  );
};

const SERVICE = {
  '@context': 'https://schema.org', '@type': 'Service', name: 'One to one consultation with Mohanad Barakat', serviceType: 'Consultation on websites, apps and AI agents',
  url: 'https://mbai-group.com/book', provider: { '@id': 'https://mbai-group.com/#organization' },
  offers: [[30, 350], [60, 500]].map(([m, price]) => ({ '@type': 'Offer', name: `${m} minutes`, price, priceCurrency: 'USD' })),
};

const BookPage: React.FC = () => {
  const { locale } = useI18n(), c = useBook(), id = useId(), lang = LANGUAGE[locale];
  const [offer, setOffer] = useState<Offer | null>(null), [failed, setFailed] = useState(false);
  const [minutes, setMinutes] = useState(30), [day, setDay] = useState(''), [time, setTime] = useState('');
  const [name, setName] = useState(''), [email, setEmail] = useState(''), [topic, setTopic] = useState('');
  const [token, setToken] = useState(remembered), [mine, setMine] = useState<{ booking: Booking; bank: string } | null>(null);
  const [file, setFile] = useState<File | null>(null), [busy, setBusy] = useState(false), [error, setError] = useState<ErrorCode | ''>('');
  const top = useRef<HTMLHeadingElement>(null);
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  const load = () => { setFailed(false); api('GET').then(setOffer).catch(() => setFailed(true)); };
  useEffect(() => { window.scrollTo(0, 0); load(); }, []);
  useEffect(() => {
    if (!token || mine) return;
    api('GET', undefined, token).then((d) => { if (d.booking) setMine(d); }).catch((e) => { if (e === 'missing') { remember(''); setToken(''); } });
  }, [token, mine]);

  const show = (iso: string, o: Intl.DateTimeFormatOptions) => new Date(iso).toLocaleString(lang, o);
  const full = (iso: string) => show(iso, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit' });
  const days = useMemo(() => {
    const free = new Set<string>(offer?.free ?? []), out = new Map<string, string[]>();
    for (const t of free) {
      if (minutes === 60 && !free.has(new Date(Date.parse(t) + 1800000).toISOString())) continue;
      const k = new Date(t).toDateString(); out.set(k, [...(out.get(k) ?? []), t]);
    }
    return out;
  }, [offer, minutes]);
  const times = days.get(day) ?? [], chosen = times.includes(time) ? time : '';

  const hold = async (e: React.FormEvent) => {
    e.preventDefault(); setBusy(true); setError('');
    try {
      const d = await api('POST', { starts: chosen, minutes, name, email, topic, zone });
      if (!d.token) { load(); return; }
      remember(d.token); setToken(d.token); setMine(d); window.scrollTo({ top: 0 }); top.current?.focus();
    } catch (x) { const code = typeof x === 'string' ? x as ErrorCode : 'server'; setError(code); if (code === 'taken' || code === 'time') { setTime(''); load(); } } finally { setBusy(false); }
  };
  const sendProof = async (e: React.FormEvent) => {
    e.preventDefault(); if (!file) return;
    if (file.size > MAX) return setError('big');
    setBusy(true); setError('');
    try { const d = await api('PUT', file, token); setMine((m) => m && { ...m, booking: d.booking }); setFile(null); top.current?.focus(); } catch (x) { setError(typeof x === 'string' ? x as ErrorCode : 'server'); } finally { setBusy(false); }
  };
  const again = () => { remember(''); setToken(''); setMine(null); setTime(''); setDay(''); setError(''); load(); };
  const alert = <p role="alert" className="book-error">{error && c.errors[error]}</p>;

  const b = mine?.booking, payable = b && ['held', 'review', 'expired', 'late'].includes(b.status);
  return (
    <div className="min-h-screen text-[#0f201c] overflow-x-hidden">
      <Seo title={c.seo[0]} description={c.seo[1]} path={locale === 'ar' ? '/ar/book' : '/book'} translated="/book" jsonLd={SERVICE} />
      <Navigation />
      <main className="wrap book">
        <header className="book-head">
          <div>
            <h1 ref={top} tabIndex={-1}>{b ? c.status[b.status][0] : c.title}</h1>
            <p>{b ? c.status[b.status][1] : c.lede}</p>
            {b ? <p className="book-when"><strong>{full(b.starts)}</strong> <span>{b.minutes} {c.min}</span></p>
              : <a className="textlink" href={whatsapp(c.freeMessage)} target="_blank" rel="noopener noreferrer">{c.free}</a>}
          </div>
          <Film name="book" label={c.film} pause={c.pause} play={c.play} />
        </header>

        {b ? (
          <div className="book-pay">
            {(b.status === 'held' || b.status === 'expired') && (
              <section aria-labelledby={`${id}-pay`}>
                <h2 id={`${id}-pay`}>{c.pay}</h2>
                <p>{c.paySteps} {b.status === 'held' && c.until(full(b.held_until))}</p>
                <dl>
                  <CopyRow c={c} label={c.amount} value={`${b.price} USD`} />
                  <CopyRow c={c} label={c.reference} value={b.reference} hint={c.referenceHint} />
                  {mine!.bank.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => { const i = l.indexOf(':'); return <CopyRow key={l} c={c} label={i > 0 ? l.slice(0, i) : ''} value={l.slice(i + 1).trim()} />; })}
                </dl>
              </section>
            )}
            {payable && (
              <form onSubmit={sendProof}>
                <h2>{b.has_proof ? c.replace : c.proof}</h2>
                <label className="book-file">
                  <input type="file" accept="image/jpeg,image/png,image/webp,application/pdf" onChange={(e) => { setFile(e.target.files?.[0] ?? null); setError(''); }} />
                  <Paperclip size={20} aria-hidden /> <span><bdi>{file?.name ?? c.proof}</bdi><small>{c.proofHint}</small></span>
                </label>
                {alert}
                <button type="submit" disabled={busy || !file} className={`btn ${b.has_proof ? 'btn-line' : 'btn-ink'}`}>{busy ? c.sending : c.send}</button>
              </form>
            )}
            <div className="book-after">
              <a className={`btn ${b.has_proof ? 'btn-ink' : 'btn-line'}`} href={whatsapp(c.tellMessage(b.reference))} target="_blank" rel="noopener noreferrer">{c.tell} <ArrowUpRight size={18} aria-hidden /></a>
              <button type="button" className="textlink" onClick={again}>{c.another}</button>
              <p>{c.keep}</p>
            </div>
          </div>
        ) : failed ? (
          <div className="book-note"><p>{c.loadFailed}</p><button type="button" className="btn btn-ink" onClick={load}>{c.retry}</button></div>
        ) : !offer ? <p className="book-note" role="status">{c.loading}</p>
          : (
          <form onSubmit={hold} className="book-form">
            <fieldset>
              <legend>{c.length}</legend>
              <div className="book-lengths">
                {(Object.entries(offer.prices) as [string, number][]).map(([m, price]) => (
                  <label key={m}><input type="radio" name="minutes" checked={minutes === +m} onChange={() => setMinutes(+m)} /><span>{m} {c.min}</span><strong>{c.perMin(price)}</strong></label>
                ))}
              </div>
            </fieldset>
            {!offer.open ? (
              <div className="book-note"><h2>{c.closed}</h2><p>{c.closedText}</p><a className="btn btn-ink" href={whatsapp(`${c.title}: ${minutes} ${c.min}`)} target="_blank" rel="noopener noreferrer">{c.closedCta} <ArrowUpRight size={18} aria-hidden /></a></div>
            ) : (<>
              <fieldset>
                <legend>{c.when}</legend>
                <p>{c.zone(zone.replace(/_/g, ' '))}</p>
                {!days.size ? <p>{c.noTimes}</p> : (
                  <>
                    <div className="book-days">
                      {[...days].map(([k, list]) => (
                        <button key={k} type="button" aria-pressed={day === k} onClick={() => { setDay(k); setTime(''); }}>
                          <span>{show(list[0], { weekday: 'short' })}</span><strong>{show(list[0], { day: 'numeric' })}</strong><span>{show(list[0], { month: 'short' })}</span>
                        </button>
                      ))}
                    </div>
                    {times.length ? (
                      <div className="book-times">{times.map((t) => <button key={t} type="button" aria-pressed={chosen === t} onClick={() => { setTime(t); setError(''); }}>{show(t, { hour: 'numeric', minute: '2-digit' })}</button>)}</div>
                    ) : <p className="book-hint">{c.pickDay}</p>}
                  </>
                )}
              </fieldset>
              <fieldset>
                <legend>{c.you}</legend>
                <div className="book-fields">
                  <label htmlFor={`${id}-n`}>{c.name}<input id={`${id}-n`} required maxLength={100} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} /></label>
                  <label htmlFor={`${id}-e`}>{c.email}<input id={`${id}-e`} type="email" required maxLength={254} autoComplete="email" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} /></label>
                  <label htmlFor={`${id}-t`}>{c.topic}<small>{c.topicHint}</small><textarea id={`${id}-t`} required maxLength={1500} rows={4} value={topic} onChange={(e) => setTopic(e.target.value)} /></label>
                </div>
              </fieldset>
              <div className="book-go">
                <p>{chosen ? <strong>{full(chosen)}, {minutes} {c.min}, {c.perMin(offer.prices[minutes])}</strong> : c.pickDay}<br />{c.next}</p>
                {alert}
                <button type="submit" className="btn btn-ink btn-big" disabled={busy || !chosen}>{busy ? c.holding : c.hold}</button>
              </div>
            </>)}
          </form>
        )}
        <section className="book-refund" aria-labelledby={`${id}-refund`}>
          <h2 id={`${id}-refund`}>{c.refund[0]}</h2>
          <ul>{c.refund[1].map((r) => <li key={r}>{r}</li>)}</ul>
          <p>{c.refund[2]}</p>
        </section>
      </main>
      <Footer />
    </div>
  );
};
export default BookPage;

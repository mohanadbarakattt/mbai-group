import React, { useState } from 'react';

type Row = { id: number; starts: string; ends: string; price: number; name: string; email: string; topic: string; zone: string; status: string; proof_at: string | null };
const button = 'min-h-10 px-4 rounded-md border border-[#d6ddd6] bg-white text-sm hover:border-[#0f201c]';
const input = 'min-h-10 rounded-md border border-[#d6ddd6] bg-white px-3';
const when = (d: string, zone?: string) => { const o: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' }; try { return new Date(d).toLocaleString('en-GB', { ...o, timeZone: zone }); } catch { return ''; } };
const NAMES: Record<string, string> = { held: 'Waiting for proof', review: 'Proof sent, check your bank', confirmed: 'Confirmed', late: 'Paid late, time was taken', expired: 'Ran out', cancelled: 'Cancelled', blocked: 'Blocked by you' };

/** /admin/bookings: consultations and their proof of payment. */
const BookingsAdmin: React.FC = () => {
  const [password, setPassword] = useState(''), [rows, setRows] = useState<Row[] | null>(null), [ready, setReady] = useState(true), [error, setError] = useState('');
  const [from, setFrom] = useState(''), [to, setTo] = useState('');
  const ask = async (method: string, body?: object, path = '') => {
    setError('');
    try {
      const r = await fetch(`/api/bookings${path}`, { method, headers: { 'x-admin-password': password, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) });
      if (!r.ok) { setError((await r.json().catch(() => ({}))).error ?? 'That did not work.'); return null; }
      return r;
    } catch { setError('Could not connect.'); return null; }
  };
  const load = async () => { const r = await ask('GET'); if (r) { const d = await r.json(); setRows(d.bookings); setReady(d.ready); } };
  const change = async (method: string, body: object) => { if (await ask(method, body)) load(); };
  const proof = async (id: number) => {
    const tab = window.open('', '_blank'), r = await ask('GET', undefined, `?proof=${id}`);
    if (!r || !tab) { tab?.close(); return; }
    const url = URL.createObjectURL(await r.blob()); tab.location.href = url; window.setTimeout(() => URL.revokeObjectURL(url), 60000);
  };
  const mail = (b: Row) => `mailto:${b.email}?subject=${encodeURIComponent('Your consultation is confirmed')}&body=${encodeURIComponent(`Hi ${b.name},\n\nYour transfer arrived and your call is confirmed for ${when(b.starts, b.zone || undefined)}${b.zone ? ` (${b.zone.replace(/_/g, ' ')} time)` : ''}.\n\nJoin here: [add the meeting link]\n\nMohanad`)}`;
  return (
    <main className="min-h-screen bg-[#f5f7f2] text-[#0f201c] px-6 py-12">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Consultations</h1>
        {!rows ? (
          <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex flex-wrap gap-2 items-end">
            <label className="block"><span className="block mb-2">Admin password</span><input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className={input} /></label>
            <button type="submit" className={button}>Open</button>
          </form>
        ) : (
          <>
            {!ready && <p className="mb-4">Booking is closed for visitors until BANK_DETAILS is set in Vercel.</p>}
            <form onSubmit={(e) => { e.preventDefault(); change('POST', { starts: new Date(from).toISOString(), ends: new Date(to).toISOString() }); }} className="flex flex-wrap items-end gap-3 mb-8">
              <label className="block text-sm"><span className="block mb-1">Block time from</span><input type="datetime-local" required value={from} onChange={(e) => setFrom(e.target.value)} className={input} /></label>
              <label className="block text-sm"><span className="block mb-1">until</span><input type="datetime-local" required value={to} onChange={(e) => setTo(e.target.value)} className={input} /></label>
              <button type="submit" className={button}>Block</button>
              <button type="button" onClick={load} className={button}>Refresh</button>
            </form>
            {!rows.length && <p>Nothing booked yet.</p>}
            <ul className="list-none p-0 m-0 grid gap-3">
              {rows.map((b) => (
                <li key={b.id} className="rounded-lg border border-[#d6ddd6] bg-white p-5">
                  <div className="flex flex-wrap justify-between gap-2"><strong className="font-medium">{when(b.starts)} to {when(b.ends)}</strong><span className={b.status === 'review' || b.status === 'late' ? 'font-medium text-[#a33a20]' : ''}>{NAMES[b.status] ?? b.status}</span></div>
                  {b.status !== 'blocked' && b.email && <><p className="mt-2 mb-0">{b.name}, {b.email}. ${b.price}, reference MBAI-{b.id}</p><p className="mt-2 mb-0 whitespace-pre-wrap break-words text-[#4d5f59]">{b.topic}</p></>}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {b.proof_at && <button type="button" onClick={() => proof(b.id)} className={button}>See proof</button>}
                    {['held', 'review', 'late'].includes(b.status) && <button type="button" onClick={() => change('PATCH', { id: b.id, status: 'confirmed' })} className={button}>The money arrived, confirm</button>}
                    {b.status === 'confirmed' && <a href={mail(b)} className={`${button} inline-flex items-center no-underline text-inherit`}>Write the email</a>}
                    {['held', 'review', 'confirmed', 'late', 'blocked'].includes(b.status) && <button type="button" onClick={() => { if (b.status === 'blocked' || window.confirm('Cancel this booking and free the time?')) change('PATCH', { id: b.id, status: 'cancelled' }); }} className={button}>{b.status === 'blocked' ? 'Unblock' : 'Cancel'}</button>}
                    {['expired', 'cancelled'].includes(b.status) && <button type="button" onClick={() => { if (window.confirm('Delete this booking and its proof? This cannot be undone.')) change('DELETE', { id: b.id }); }} className={button}>Delete</button>}
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
        <p role="alert" className="mt-4 text-[#a33a20]">{error}</p>
      </div>
    </main>
  );
};
export default BookingsAdmin;

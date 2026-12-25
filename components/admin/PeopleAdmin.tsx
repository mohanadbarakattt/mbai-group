import React, { useState } from 'react';

type Person = { email: string; news: boolean; source: string; uses: number; joined_at: string; last_used: string | null };
const day = (d: string | null) => (d ? new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : 'Never');
const button = 'min-h-10 px-4 rounded-md border border-[#d6ddd6] bg-white text-sm hover:border-[#0f201c]';

/** /admin/people: who uses the open-source library. */
const PeopleAdmin: React.FC = () => {
  const [password, setPassword] = useState(''), [people, setPeople] = useState<Person[] | null>(null), [error, setError] = useState(''), [onlyNews, setOnlyNews] = useState(false);
  const ask = async (method: string, body?: object) => {
    setError('');
    try {
      const r = await fetch('/api/people', { method, headers: { 'x-admin-password': password, 'Content-Type': 'application/json' }, body: body && JSON.stringify(body) }), d = await r.json();
      if (!r.ok) { setError(d.error ?? 'That did not work.'); return null; }
      return d;
    } catch { setError('Could not connect.'); return null; }
  };
  const load = async () => { const d = await ask('GET'); if (d) setPeople(d.people); };
  const remove = async (email: string) => { if (window.confirm(`Delete ${email}? Their connector address stops working. This cannot be undone.`) && await ask('DELETE', { email })) load(); };
  const shown = (people ?? []).filter((p) => !onlyNews || p.news);
  const csv = () => {
    const rows = [['email', 'wants_news', 'came_from', 'uses', 'joined', 'last_used'], ...shown.map((p) => [p.email, p.news ? 'yes' : 'no', p.source, p.uses, p.joined_at, p.last_used ?? ''])];
    const cell = (v: unknown) => `"${String(v).replace(/^[=+\-@]/, "'$&").replace(/"/g, '""')}"`;
    const url = URL.createObjectURL(new Blob(['\ufeff' + rows.map((r) => r.map(cell).join(',')).join('\r\n')], { type: 'text/csv' })), a = document.createElement('a');
    a.href = url; a.download = 'library-people.csv'; a.click(); window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };
  return (
    <main className="min-h-screen bg-[#f5f7f2] text-[#0f201c] px-6 py-12">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-semibold mb-6">Library emails</h1>
        {!people ? (
          <form onSubmit={(e) => { e.preventDefault(); load(); }} className="flex flex-wrap gap-2 items-end">
            <label className="block"><span className="block mb-2">Admin password</span><input type="password" required autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} className="min-h-10 rounded-md border border-[#d6ddd6] bg-white px-3" /></label>
            <button type="submit" className={button}>Open</button>
          </form>
        ) : (
          <>
            <p className="mb-4">{people.length} people. {people.filter((p) => p.news).length} asked for news. Send news only to those.</p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button type="button" onClick={csv} className={button}>Download list</button>
              <button type="button" onClick={load} className={button}>Refresh</button>
              <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={onlyNews} onChange={(e) => setOnlyNews(e.target.checked)} className="size-4" /> Only people who want news</label>
            </div>
            <div className="overflow-x-auto rounded-lg border border-[#d6ddd6] bg-white">
              <table className="w-full text-left text-sm">
                <thead><tr>{['Email', 'News', 'Came from', 'Uses', 'Joined', 'Last used', ''].map((h) => <th key={h} className="p-3 font-medium border-b border-[#d6ddd6]">{h}</th>)}</tr></thead>
                <tbody>{shown.map((p) => (
                  <tr key={p.email} className="border-b border-[#eef1ec] last:border-0">
                    <td className="p-3">{p.email}</td><td className="p-3">{p.news ? 'Yes' : 'No'}</td><td className="p-3">{p.source}</td><td className="p-3">{p.uses}</td><td className="p-3 whitespace-nowrap">{day(p.joined_at)}</td><td className="p-3 whitespace-nowrap">{day(p.last_used)}</td>
                    <td className="p-3"><button type="button" onClick={() => remove(p.email)} className="underline underline-offset-4 text-[#a33a20]">Delete</button></td>
                  </tr>))}</tbody>
              </table>
              {!shown.length && <p className="p-6 m-0">Nobody yet.</p>}
            </div>
          </>
        )}
        <p role="alert" className="mt-4 text-[#a33a20]">{error}</p>
      </div>
    </main>
  );
};
export default PeopleAdmin;

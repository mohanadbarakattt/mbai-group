// People who use the library: one email, one personal key. The key goes in their connector address (/mcp/<key>).
// Without DATABASE_URL nothing is asked and everything is open, so a missing database never locks people out.
import { randomBytes } from 'node:crypto';
import { bodyOf, EMAIL, isAdmin, send, table, tooMany } from './server.js';

export const gated = () => !!process.env.DATABASE_URL;
export const isKey = (k) => /^[a-f0-9]{20}$/.test(k ?? '');
const query = table(`CREATE TABLE IF NOT EXISTS library_people (
  email TEXT PRIMARY KEY, key TEXT NOT NULL UNIQUE, news BOOLEAN NOT NULL DEFAULT false, source TEXT NOT NULL DEFAULT '',
  uses INTEGER NOT NULL DEFAULT 0, joined_at TIMESTAMPTZ NOT NULL DEFAULT now(), last_used TIMESTAMPTZ)`);

/** Counts one use. True if this key may open items. If the database is down, a well-formed key still works. */
export async function use(key) {
  if (!gated()) return true;
  if (!isKey(key)) return false;
  try { return (await query('UPDATE library_people SET uses = uses + 1, last_used = now() WHERE key = $1 RETURNING 1', [key])).length > 0; }
  catch (e) { console.error('library_people:', e.message); return true; }
}

/** POST /api/join { email, news, source } gives { key }. The answer is the same for a new and a known email. */
export async function join(req, res) {
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST'); return send(res, 405, { error: 'Use POST.' }); }
  if (!gated()) return send(res, 200, { open: true });
  if (tooMany(req, 10)) return send(res, 429, { error: 'Too many tries. Wait a minute, then try again.' });
  const b = bodyOf(req), email = String(b?.email ?? '').trim().toLowerCase();
  if (!EMAIL(email)) return send(res, 400, { error: 'Check the email address.' });
  if (b.website) return send(res, 200, { key: randomBytes(10).toString('hex') }); // a hidden field that only bots fill in
  try {
    const [row] = await query(`INSERT INTO library_people (email, key, news, source) VALUES ($1, $2, $3, $4)
      ON CONFLICT (email) DO UPDATE SET news = library_people.news OR excluded.news RETURNING key`, [email, randomBytes(10).toString('hex'), b.news === true, String(b.source ?? '').slice(0, 60)]);
    return send(res, 200, { key: row.key });
  } catch (e) { console.error('library_people:', e.message); return send(res, 500, { error: 'That did not save. Try again in a moment.' }); }
}

/** GET /api/people lists everyone, DELETE { email } removes one. Needs ADMIN_PASSWORD. */
export async function people(req, res) {
  if (!isAdmin(req, res)) return;
  if (!gated()) return send(res, 503, { error: 'No database is connected yet.' });
  try {
    if (req.method === 'DELETE') { await query('DELETE FROM library_people WHERE email = $1', [String(bodyOf(req)?.email ?? '')]); return send(res, 200, { ok: true }); }
    if (req.method !== 'GET') return send(res, 405, { error: 'Use GET or DELETE.' });
    return send(res, 200, { people: await query('SELECT email, news, source, uses, joined_at, last_used FROM library_people ORDER BY joined_at DESC') });
  } catch (e) { console.error('library_people:', e.message); return send(res, 500, { error: 'The database did not answer.' }); }
}

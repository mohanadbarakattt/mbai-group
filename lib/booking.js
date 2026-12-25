// Paid consultations: pick a time, send a wire transfer, attach the proof. Mohanad confirms when the money arrives.
// Opens only when DATABASE_URL and BANK_DETAILS are set in Vercel. BANK_DETAILS is plain text, one "Label: value" per line.
import { randomBytes } from 'node:crypto';
import { bodyOf, EMAIL, isAdmin, send, table, tooMany } from './server.js';

// ---- Change these to change the offer ----
export const PRICES = { 30: 350, 60: 500 };   // minutes: US dollars
const ZONE = 'Africa/Cairo';
const WEEKDAYS = [0, 1, 2, 3, 4];             // Sunday to Thursday
const OPEN = 12, CLOSE = 20;                  // hours in Cairo
const NOTICE_HOURS = 48, DAYS_AHEAD = 30, HOLD_HOURS = 24;
// ------------------------------------------

const HALF = 30 * 60000, MAX_PROOF = 4_000_000;
const TAKEN = "('held', 'review', 'confirmed', 'blocked')";
// The EXCLUDE rule makes the database itself refuse two bookings that overlap.
const query = table(`CREATE TABLE IF NOT EXISTS consultations (
  id SERIAL PRIMARY KEY, token TEXT NOT NULL UNIQUE, starts TIMESTAMPTZ NOT NULL, ends TIMESTAMPTZ NOT NULL, price INTEGER NOT NULL DEFAULT 0,
  name TEXT NOT NULL DEFAULT '', email TEXT NOT NULL DEFAULT '', topic TEXT NOT NULL DEFAULT '', zone TEXT NOT NULL DEFAULT '',
  status TEXT NOT NULL, held_until TIMESTAMPTZ, proof BYTEA, proof_type TEXT, proof_at TIMESTAMPTZ, created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  EXCLUDE USING gist (tstzrange(starts, ends) WITH &&) WHERE (status IN ${TAKEN}))`);
const release = () => query("UPDATE consultations SET status = 'expired' WHERE status = 'held' AND held_until < now()");
const open = () => !!(process.env.DATABASE_URL && process.env.BANK_DETAILS);
const overlap = (e) => e.code === '23P01';
const fail = (res, e) => { console.error('consultations:', e.message); return send(res, 500, { error: 'server' }); };

const parts = new Intl.DateTimeFormat('en-US', { timeZone: ZONE, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric' });
const inZone = (ms) => { const p = Object.fromEntries(parts.formatToParts(ms).map((x) => [x.type, +x.value])); return Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); };
/** The moment when clocks in Cairo show this time. Right on both sides of a clock change. */
const moment = (wall) => { const guess = wall - (inZone(wall) - wall); return wall - (inZone(guess) - guess); };

/** Every half hour that can be booked at all, in order, before looking at what is taken. */
export function halves(now = Date.now()) {
  const out = [], today = new Date(inZone(now));
  for (let d = 0; d <= DAYS_AHEAD; d++) {
    const day = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + d);
    if (!WEEKDAYS.includes(new Date(day).getUTCDay())) continue;
    for (let m = OPEN * 60; m < CLOSE * 60; m += 30) { const t = moment(day + m * 60000); if (t >= now + NOTICE_HOURS * 3600000) out.push(t); }
  }
  return out;
}
const known = (b) => ({ reference: `MBAI-${b.id}`, starts: b.starts, minutes: (b.ends - b.starts) / 60000, price: b.price, status: b.status, held_until: b.held_until, has_proof: !!b.proof_at });
const kindOf = (b) => (b.subarray(0, 5).toString('latin1') === '%PDF-' ? 'application/pdf' : b.subarray(0, 8).toString('hex') === '89504e470d0a1a0a' ? 'image/png'
  : b.subarray(0, 3).toString('hex') === 'ffd8ff' ? 'image/jpeg' : b.subarray(0, 4).toString('latin1') === 'RIFF' && b.subarray(8, 12).toString('latin1') === 'WEBP' ? 'image/webp' : null);

/** /api/book. GET: free times, or one booking with x-booking. POST: hold a time. PUT: attach the proof. */
export async function book(req, res) {
  if (!open()) return send(res, 200, { open: false, prices: PRICES });
  const token = String(req.headers['x-booking'] ?? '');
  try {
    if (req.method === 'GET' && !token) {
      await release();
      const busy = await query(`SELECT starts, ends FROM consultations WHERE status IN ${TAKEN} AND ends > now()`);
      const free = halves().filter((t) => !busy.some((b) => t < +b.ends && t + HALF > +b.starts));
      return send(res, 200, { open: true, prices: PRICES, free: free.map((t) => new Date(t).toISOString()) });
    }
    if (tooMany(req, 20)) return send(res, 429, { error: 'slow' });
    if (req.method === 'POST') {
      const b = bodyOf(req) ?? {}, minutes = Number(b.minutes), from = Date.parse(b.starts), all = halves();
      const text = (v, n) => String(v ?? '').trim().slice(0, n), name = text(b.name, 100), email = text(b.email, 300).toLowerCase(), topic = text(b.topic, 1500);
      if (!name || !topic || !EMAIL(email)) return send(res, 400, { error: 'details' });
      if (!Object.hasOwn(PRICES, minutes) || !all.includes(from) || (minutes === 60 && !all.includes(from + HALF))) return send(res, 400, { error: 'time' });
      await release();
      const [{ n }] = await query("SELECT count(*)::int AS n FROM consultations WHERE email = $1 AND status = 'held'", [email]);
      if (n >= 2) return send(res, 409, { error: 'many' });
      const [row] = await query(`INSERT INTO consultations (token, starts, ends, price, name, email, topic, zone, status, held_until)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'held', now() + interval '${HOLD_HOURS} hours') RETURNING *`,
      [randomBytes(16).toString('hex'), new Date(from), new Date(from + minutes * 60000), PRICES[minutes], name, email, topic, text(b.zone, 60)]);
      return send(res, 200, { token: row.token, booking: known(row), bank: process.env.BANK_DETAILS });
    }
    if (!/^[a-f0-9]{32}$/.test(token)) return send(res, 404, { error: 'missing' });
    if (req.method === 'PUT') {
      const file = req.body;
      if (!Buffer.isBuffer(file) || !file.length || file.length > MAX_PROOF || !kindOf(file)) return send(res, 400, { error: 'file' });
      const save = (status) => query(`UPDATE consultations SET proof = $2, proof_type = $3, proof_at = now(), status = $4 WHERE token = $1 AND status IN ('held', 'review', 'expired', 'late') RETURNING *`, [token, file, kindOf(file), status]);
      let rows; // someone who paid after the hold ran out keeps the proof, even if the time went to another person
      try { rows = await save('review'); } catch (e) { if (!overlap(e)) throw e; rows = await save('late'); }
      return rows.length ? send(res, 200, { booking: known(rows[0]) }) : send(res, 404, { error: 'missing' });
    }
    if (req.method !== 'GET') return send(res, 405, { error: 'method' });
    await release();
    const [row] = await query('SELECT id, starts, ends, price, status, held_until, proof_at FROM consultations WHERE token = $1', [token]);
    return row ? send(res, 200, { booking: known(row), bank: process.env.BANK_DETAILS }) : send(res, 404, { error: 'missing' });
  } catch (e) { return overlap(e) ? send(res, 409, { error: 'taken' }) : fail(res, e); }
}

/** /api/bookings, for the admin page. GET: the list, or one proof with ?proof=id. PATCH: confirm or cancel. POST: block a time. DELETE: remove. */
export async function bookings(req, res) {
  if (!isAdmin(req, res)) return;
  if (!process.env.DATABASE_URL) return send(res, 503, { error: 'No database is connected yet.' });
  const b = bodyOf(req) ?? {}, proof = Number(new URL(req.url, 'http://x').searchParams.get('proof'));
  try {
    if (req.method === 'GET' && proof) {
      const [row] = await query('SELECT proof, proof_type FROM consultations WHERE id = $1 AND proof IS NOT NULL', [proof]);
      if (!row) return send(res, 404, { error: 'No proof attached.' });
      res.statusCode = 200; res.setHeader('Content-Type', row.proof_type); res.setHeader('Cache-Control', 'no-store'); res.setHeader('X-Content-Type-Options', 'nosniff');
      return res.end(row.proof);
    }
    if (req.method === 'GET') {
      await release();
      return send(res, 200, { ready: open(), bookings: await query('SELECT id, starts, ends, price, name, email, topic, zone, status, held_until, proof_at, created_at FROM consultations ORDER BY starts DESC LIMIT 500') });
    }
    if (req.method === 'PATCH' && ['confirmed', 'cancelled'].includes(b.status)) { await query('UPDATE consultations SET status = $2 WHERE id = $1', [Number(b.id), b.status]); return send(res, 200, { ok: true }); }
    if (req.method === 'DELETE') { await query('DELETE FROM consultations WHERE id = $1', [Number(b.id)]); return send(res, 200, { ok: true }); }
    if (req.method === 'POST') {
      const from = Date.parse(b.starts), to = Date.parse(b.ends);
      if (!(to > from)) return send(res, 400, { error: 'The end must be after the start.' });
      await query("INSERT INTO consultations (token, starts, ends, status) VALUES ($1, $2, $3, 'blocked')", [randomBytes(16).toString('hex'), new Date(from), new Date(to)]);
      return send(res, 200, { ok: true });
    }
    return send(res, 405, { error: 'Not allowed.' });
  } catch (e) { return overlap(e) ? send(res, 409, { error: 'Another booking is already at that time.' }) : (console.error('consultations:', e.message), send(res, 500, { error: 'The database did not answer.' })); }
}

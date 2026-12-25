// Small parts shared by the server functions: the database, answers, limits and the admin password.
import { timingSafeEqual } from 'node:crypto';
import pg from 'pg';

let pool;
/** Makes sure a table exists, then runs queries on it. */
export function table(sql) {
  let ready;
  return async (text, values) => {
    if (!pool) { ready = undefined; pool = new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 3, connectionTimeoutMillis: 8000 }); pool.on('error', () => {}); }
    ready ??= pool.query(sql).catch((e) => { ready = undefined; throw e; });
    await ready;
    return (await pool.query(text, values)).rows;
  };
}
export const close = async () => { await pool?.end(); pool = undefined; };

export const EMAIL = (v) => v.length <= 254 && /^[\p{L}\p{N}_][^\s@,;"'<>]*@[^\s@,;"'<>.]+(\.[^\s@,;"'<>.]+)+$/u.test(v);
export const send = (res, status, data) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.setHeader('Cache-Control', 'no-store'); res.end(JSON.stringify(data)); };
export const bodyOf = (req) => { try { return req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body) ? req.body : null; } catch { return null; } };

const hits = new Map();
/** A light brake for each running copy of the function. Addresses are kept in memory for a minute only. */
export function tooMany(req, limit) {
  const who = String(req.headers['x-forwarded-for'] ?? req.socket?.remoteAddress ?? '').split(',')[0].trim(), now = Date.now();
  if (hits.size > 5000) hits.clear();
  const h = hits.get(who); if (!h || now - h.from > 60000) { hits.set(who, { from: now, n: 1 }); return false; }
  return ++h.n > limit;
}
/** True for the right x-admin-password. Otherwise it has already answered. */
export function isAdmin(req, res) {
  if (!process.env.ADMIN_PASSWORD) { send(res, 503, { error: 'Set ADMIN_PASSWORD in Vercel to open this page.' }); return false; }
  if (tooMany(req, 30)) { send(res, 429, { error: 'Too many tries. Wait a minute.' }); return false; }
  const a = Buffer.from(String(req.headers['x-admin-password'] ?? '')), b = Buffer.from(process.env.ADMIN_PASSWORD);
  if (a.length === b.length && timingSafeEqual(a, b)) return true;
  send(res, 401, { error: 'Wrong password.' }); return false;
}

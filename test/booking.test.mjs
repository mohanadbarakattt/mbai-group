// Paid consultations. Needs a database you can write to, never the live one:
// TEST_DATABASE_URL=postgres://... node --test test/booking.test.mjs
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { halves } from '../lib/booking.js';

const db = process.env.TEST_DATABASE_URL, skip = !db && 'needs TEST_DATABASE_URL';
let base, server, close, n = 0, free;
const call = (path, method = 'GET', body, headers = {}) => fetch(base + path, { method, headers: { 'x-forwarded-for': `10.1.0.${++n}`, 'Content-Type': Buffer.isBuffer(body) ? 'application/octet-stream' : 'application/json', ...headers }, body: Buffer.isBuffer(body) ? body : body && JSON.stringify(body) });
const hold = (starts, minutes = 30, more = {}) => call('/api/book', 'POST', { starts, minutes, name: 'Test', email: `t${n}@example.com`, topic: 'A site', zone: 'Asia/Dubai', ...more });
const admin = (method, body, path = '/api/bookings', password = 'test-only') => call(path, method, body, { 'x-admin-password': password });
const times = async () => (await (await call('/api/book')).json()).free;
const PNG = Buffer.from('89504e470d0a1a0a0000', 'hex');
const HOUR = 3600000, next = (iso) => new Date(Date.parse(iso) + HOUR / 2).toISOString();
before(async () => {
  if (skip) return;
  process.env.DATABASE_URL = db; process.env.ADMIN_PASSWORD = 'test-only'; process.env.BANK_DETAILS = 'Bank: Test Bank\nIBAN: TEST-ONLY';
  ({ close } = await import('../lib/server.js'));
  const pg = (await import('pg')).default, c = new pg.Client(db); await c.connect(); await c.query('DROP TABLE IF EXISTS consultations'); await c.end();
  server = await (await import('../scripts/serve-mcp.mjs')).start(0); base = `http://127.0.0.1:${server.address().port}`;
  free = await times();
});
after(async () => { server?.closeAllConnections(); server?.close(); await close?.(); });

test('times follow Cairo clocks, in summer and winter, with two days of notice', () => {
  const clock = (t) => new Date(t).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', weekday: 'short', hour: '2-digit', minute: '2-digit' });
  for (const now of ['2026-04-10T09:00:00Z', '2026-10-15T21:30:00Z', '2027-01-04T09:00:00Z']) {
    const all = halves(Date.parse(now)); assert.ok(all.length > 250 && all[0] >= Date.parse(now) + 48 * HOUR);
    for (const t of all) assert.match(clock(t), /^(Sun|Mon|Tue|Wed|Thu),? (1[2-9]):(00|30)$/);
  }
});
test('holding a time takes it off the list, and nobody else can take it', { skip }, async () => {
  const r = await (await hold(free[0], 60)).json();
  assert.ok(r.token && r.booking.price === 500 && r.booking.minutes === 60 && r.booking.status === 'held' && /IBAN/.test(r.bank));
  const now = await times(); assert.ok(!now.includes(free[0]) && !now.includes(free[1]) && now.includes(free[2]));
  assert.equal((await hold(free[1])).status, 409);
  const both = await Promise.all([hold(free[4]), hold(free[4]), hold(free[4])]);
  assert.deepEqual(both.map((x) => x.status).sort(), [200, 409, 409]);
});
test('wrong times and details are refused, and the price is never taken from the visitor', { skip }, async () => {
  for (const [t, m] of [['2020-01-01T10:00:00Z', 30], [free[6], 45], ['nope', 30], [new Date(Date.parse(free[6]) + 60000).toISOString(), 30], [free[6], 'constructor']]) assert.equal((await hold(t, m)).status, 400, `${t} ${m}`);
  const last = free.find((t) => !free.includes(next(t))); assert.equal((await hold(last, 60)).status, 400, 'an hour may not run past closing');
  assert.equal((await hold(free[6], 30, { email: 'nope' })).status, 400); assert.equal((await hold(free[6], 30, { name: ' ' })).status, 400);
  assert.equal((await (await hold(free[6], 30, { price: 1 })).json()).booking.price, 350);
  await hold(free[8], 30, { email: 'x@example.com' }); await hold(free[9], 30, { email: 'x@example.com' }); assert.equal((await hold(free[10], 30, { email: 'x@example.com' })).status, 409);
});
test('proof: only real pictures and PDFs, and only with the private link', { skip }, async () => {
  const { token, booking } = await (await hold(free[12])).json(), h = { 'x-booking': token };
  assert.equal((await call('/api/book', 'PUT', Buffer.from('<script>'), h)).status, 400);
  assert.equal((await call('/api/book', 'PUT', Buffer.concat([PNG, Buffer.alloc(4_000_001)]), h)).status, 400);
  assert.equal((await call('/api/book', 'PUT', PNG, { 'x-booking': 'f'.repeat(32) })).status, 404);
  assert.equal((await (await call('/api/book', 'PUT', PNG, h)).json()).booking.status, 'review');
  const id = +booking.reference.slice(5);
  assert.equal((await admin('GET', undefined, `/api/bookings?proof=${id}`, 'wrong')).status, 401);
  const file = await admin('GET', undefined, `/api/bookings?proof=${id}`); assert.equal(file.headers.get('content-type'), 'image/png'); assert.deepEqual(Buffer.from(await file.arrayBuffer()), PNG);
  await admin('PATCH', { id, status: 'confirmed' });
  assert.equal((await (await call('/api/book', 'GET', undefined, h)).json()).booking.status, 'confirmed');
  assert.equal((await call('/api/book', 'PUT', PNG, h)).status, 404, 'a confirmed booking is settled');
  const list = await (await admin('GET')).json(); assert.ok(list.bookings.every((b) => !b.token && !b.proof));
});
test('a hold that runs out frees the time, and late proof is still kept', { skip }, async () => {
  const { token, booking } = await (await hold(free[14])).json(), h = { 'x-booking': token };
  const pg = (await import('pg')).default, c = new pg.Client(db); await c.connect(); await c.query("UPDATE consultations SET held_until = now() - interval '1 minute' WHERE token = $1", [token]); await c.end();
  assert.ok((await times()).includes(free[14]));
  assert.equal((await hold(free[14])).status, 200);
  assert.equal((await (await call('/api/book', 'PUT', PNG, h)).json()).booking.status, 'late');
  assert.equal((await admin('PATCH', { id: +booking.reference.slice(5), status: 'confirmed' })).status, 409);
});
test('blocked time cannot be booked, and cancelling frees it', { skip }, async () => {
  assert.equal((await admin('POST', { starts: free[20], ends: next(free[21]) })).status, 200);
  assert.equal((await hold(free[21])).status, 409);
  const { bookings } = await (await admin('GET')).json(), { id } = bookings.find((b) => b.status === 'blocked');
  await admin('PATCH', { id, status: 'cancelled' }); assert.equal((await hold(free[21])).status, 200);
});
test('without bank details the page stays closed', { skip }, async () => {
  const keep = process.env.BANK_DETAILS; delete process.env.BANK_DETAILS;
  assert.equal((await (await hold(free[30])).json()).open, false); process.env.BANK_DETAILS = keep;
});

// The email step. Needs a database you can write to, never the live one:
// TEST_DATABASE_URL=postgres://... node --test test/people.test.mjs
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';

const db = process.env.TEST_DATABASE_URL, skip = !db && 'needs TEST_DATABASE_URL';
let base, server, close, n = 0;
const ip = () => ({ 'x-forwarded-for': `10.0.0.${++n}` });
const join = (body, headers = ip()) => fetch(`${base}/api/join`, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });
const admin = (password, method = 'GET', body) => fetch(`${base}/api/people`, { method, headers: { 'x-admin-password': password, 'Content-Type': 'application/json', ...ip() }, body: body && JSON.stringify(body) });
const connect = async (path) => { const c = new Client({ name: 'test', version: '1' }); await c.connect(new StreamableHTTPClientTransport(new URL(`${base}${path}`))); return c; };
before(async () => {
  if (skip) return;
  process.env.DATABASE_URL = db; process.env.ADMIN_PASSWORD = 'test-only';
  ({ close } = await import('../lib/server.js'));
  const pg = (await import('pg')).default, c = new pg.Client(db); await c.connect(); await c.query('DROP TABLE IF EXISTS library_people'); await c.end();
  server = await (await import('../scripts/serve-mcp.mjs')).start(0); base = `http://127.0.0.1:${server.address().port}`;
});
after(async () => { server?.closeAllConnections(); server?.close(); await close?.(); });

test('the plain address can search and list, but not open anything', { skip }, async () => {
  const c = await connect('/mcp');
  assert.match(c.getInstructions(), /only search and list/);
  assert.ok((await c.callTool({ name: 'search', arguments: { query: 'plan a website' } })).structuredContent.results.length);
  for (const [name, args] of [['fetch', { id: 'kit-website' }], ['check_contrast', { text: '#000', background: '#fff' }], ['beat_cuts', { bpm: 120, seconds: 4 }], ['make_subtitles', { text: 'Hi', seconds: 1 }]]) {
    const r = await c.callTool({ name, arguments: args }); assert.ok(r.isError && /open-source#connect/.test(r.content[0].text), name);
  }
  assert.ok(!/Fetch the part/.test((await c.readResource({ uri: 'mbai://library/kit-website' })).contents[0].text));
  assert.match((await c.getPrompt({ name: 'kit-website', arguments: {} })).messages[0].content.text, /open-source#connect/);
  await c.close();
});
test('an email gives a key that opens everything, and uses are counted', { skip }, async () => {
  const { key } = await (await join({ email: ' Test.One@Example.com ', source: 'connector' })).json();
  assert.match(key, /^[a-f0-9]{20}$/);
  for (const path of [`/mcp/${key}`, `/api/mcp?key=${key}`]) { const c = await connect(path); const r = await c.callTool({ name: 'fetch', arguments: { id: 'kit-website' } }); assert.ok(!r.isError && r.structuredContent.text.length > 100); assert.doesNotMatch(c.getInstructions(), /only search/); await c.close(); }
  assert.equal((await (await join({ email: 'test.one@example.com', news: true })).json()).key, key, 'same person, same key');
  await join({ email: 'test.one@example.com', news: false });
  const me = (await (await admin('test-only')).json()).people.find((p) => p.email === 'test.one@example.com');
  assert.ok(me.uses === 2 && me.news === true && me.source === 'connector' && me.last_used && !me.key);
});
test('a made-up key opens nothing', { skip }, async () => {
  const c = await connect('/mcp/0123456789abcdef0123'); assert.ok((await c.callTool({ name: 'fetch', arguments: { id: 'kit-website' } })).isError); await c.close();
});
test('bad emails, bots and floods', { skip }, async () => {
  for (const email of ['', 'nope', 'a@b', '=cmd@x.com', 'a b@x.com', `${'a'.repeat(250)}@x.com`, null]) assert.equal((await join({ email })).status, 400, String(email));
  await join({ email: 'bot@example.com', website: 'spam' });
  assert.ok(!(await (await admin('test-only')).json()).people.some((p) => p.email === 'bot@example.com'));
  const same = ip(); let last; for (let i = 0; i < 11; i++) last = await join({ email: 'nope' }, same); assert.equal(last.status, 429);
  assert.equal((await fetch(`${base}/api/join`)).status, 405);
});
test('only the password opens the list, and a deleted person is gone', { skip }, async () => {
  assert.equal((await admin('wrong')).status, 401);
  const { key } = await (await join({ email: 'gone@example.com' })).json();
  assert.equal((await admin('wrong', 'DELETE', { email: 'gone@example.com' })).status, 401);
  assert.equal((await admin('test-only', 'DELETE', { email: 'gone@example.com' })).status, 200);
  const c = await connect(`/mcp/${key}`); assert.ok((await c.callTool({ name: 'fetch', arguments: { id: 'kit-website' } })).isError); await c.close();
});

// node --test test/mcp.test.mjs           test on this computer
// MCP_URL=https://mbai-group.com/mcp/<your key> node --test test/mcp.test.mjs    test the live one
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StreamableHTTPClientTransport } from '@modelcontextprotocol/sdk/client/streamableHttp.js';
import { start } from '../scripts/serve-mcp.mjs';

let url = process.env.MCP_URL, local, client;
const call = async (name, args = {}) => client.callTool({ name, arguments: args });
const post = (body, headers = {}) => fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream', ...headers }, body });
before(async () => {
  if (!url) { local = await start(0); url = `http://127.0.0.1:${local.address().port}/mcp`; }
  client = new Client({ name: 'test', version: '1' });
  await client.connect(new StreamableHTTPClientTransport(new URL(url)));
});
after(async () => { await client?.close(); local?.closeAllConnections(); local?.close(); });

test('introduces itself, and every tool is marked read only', async () => {
  assert.match(client.getInstructions(), /ask the person before you send/);
  const { tools } = await client.listTools();
  assert.deepEqual(tools.map((t) => t.name).sort(), ['beat_cuts', 'check_contrast', 'fetch', 'list_library', 'make_subtitles', 'search']);
  for (const t of tools) assert.ok(t.annotations.readOnlyHint && !t.annotations.destructiveHint && t.outputSchema, t.name);
});
test('search and fetch have the shape ChatGPT asks for', async () => {
  const s = await call('search', { query: 'cut photos to music' });
  assert.equal(s.structuredContent.results[0].id, 'video-engine/beat-montage');
  assert.deepEqual(JSON.parse(s.content[0].text), s.structuredContent);
  for (const r of s.structuredContent.results) assert.ok(r.id && r.title && /^https:/.test(r.url));
  const f = (await call('fetch', { id: s.structuredContent.results[0].id })).structuredContent;
  assert.ok(f.text.includes('engine.py montage') && f.title && f.url && !f.text.includes('CLAUDE_PLUGIN_ROOT'));
});
test('every item can be fetched, and every id a kit names exists', async () => {
  const { items } = (await call('list_library')).structuredContent;
  assert.ok(items.length > 50);
  const ids = new Set(items.map((i) => i.id));
  const all = await Promise.all(items.map((i) => call('fetch', { id: i.id })));
  for (const r of all) { assert.ok(!r.isError && r.structuredContent.text.length > 100); if (r.structuredContent.metadata.type === 'kit') for (const [, id] of r.structuredContent.text.matchAll(/^- `([^`]+)`/gm)) assert.ok(ids.has(id), id); }
});
test('a wrong id is explained, and nothing found is an empty list', async () => {
  const r = await call('fetch', { id: 'website/plan' });
  assert.ok(r.isError && r.content[0].text.includes('website/plan-site'));
  assert.deepEqual((await call('search', { query: 'quantum cake recipe' })).structuredContent.results, []);
});
test('resources and prompts work', async () => {
  const { resources } = await client.listResources();
  const one = resources.find((r) => r.uri.endsWith('website/plan-site'));
  assert.ok((await client.readResource({ uri: one.uri })).contents[0].text.includes('# Plan the site'));
  assert.ok((await client.listPrompts()).prompts.length >= 8);
  assert.match((await client.getPrompt({ name: 'kit-website', arguments: { details: 'a bakery site' } })).messages[0].content.text, /The job: a bakery site/);
});
test('contrast', async () => {
  const c = async (text, background) => (await call('check_contrast', { text, background })).structuredContent;
  assert.equal((await c('#000', '#ffffff')).ratio, 21);
  assert.deepEqual(await c('#777777', '#FFFFFF'), { ratio: 4.47, normal_text_aa: false, large_text_aa: true, normal_text_aaa: false });
  assert.ok((await call('check_contrast', { text: 'red', background: '#fff' })).isError);
});
test('beat cuts', async () => {
  assert.deepEqual((await call('beat_cuts', { bpm: 120, seconds: 4 })).structuredContent, { seconds_between_cuts: 1, cuts: [1, 2, 3] });
});
test('subtitles keep every word, in order, in the time given', async () => {
  const { srt } = (await call('make_subtitles', { text: 'Hello there my friend. How are you doing today, really? مرحبا بكم في الفيديو.', seconds: 9.5 })).structuredContent;
  assert.equal(srt.split('\n').filter((l) => l && !/^\d+$|-->/.test(l)).join(' '), 'Hello there my friend. How are you doing today, really? مرحبا بكم في الفيديو.');
  assert.ok(srt.startsWith('1\n00:00:00,000 --> ') && srt.trimEnd().includes('--> 00:00:09,500'));
});
test('bad requests get a clear answer', async () => {
  assert.equal((await post('{nope')).status, 400);
  assert.equal((await fetch(url, { headers: { Accept: 'text/event-stream' } })).status, 405);
  const page = await fetch(url, { headers: { Accept: 'text/html' }, redirect: 'manual' });
  assert.ok(page.status === 302 && page.headers.get('location').endsWith('/open-source#connect'));
  const pre = await fetch(url, { method: 'OPTIONS' });
  assert.ok(pre.status === 204 && pre.headers.get('access-control-allow-origin') === '*');
});
// Claude asks these addresses whether a sign-in is needed. A web page in reply makes it refuse the connector.
test('the site says plainly that there is no sign-in', { skip: !process.env.MCP_URL && 'needs the live site' }, async () => {
  const paths = ['/.well-known/oauth-protected-resource', '/.well-known/oauth-protected-resource/mcp', '/.well-known/oauth-authorization-server', '/.well-known/oauth-authorization-server/mcp', '/.well-known/openid-configuration', '/mcp/.well-known/openid-configuration', '/.well-known/oauth-protected-resource/mcp/0123456789abcdef0123', '/register'];
  for (const p of paths) assert.equal((await fetch(new URL(p, url))).status, 404, p);
});
test('the address also works with a slash at the end', { skip: !process.env.MCP_URL && 'needs the live site' }, async () => {
  const r = await fetch(`${url}/`, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/event-stream' }, body: '{"jsonrpc":"2.0","id":1,"method":"ping"}' });
  assert.equal(r.status, 200);
});

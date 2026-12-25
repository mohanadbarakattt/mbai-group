// The AI connector at https://mbai-group.com/mcp: a public, read-only MCP server over the library in library.js.
// Anyone can search and list. Opening an item or using a tool needs a personal address, /mcp/<key>, which people get by
// giving their email once on the site (lib/people.js). It counts uses for each key and never stores what is asked.
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js';
import { z } from 'zod';
import library from './library.js';
import { gated, isKey, use } from './people.js';

const TYPES = ['kit', 'skill', 'role', 'prompt', 'stack', 'asset', 'guide'];
const byId = new Map(library.map((i) => [i.id, i]));
const brief = (i) => ({ id: i.id, title: i.title, url: i.url, type: i.type, summary: i.summary });

// ---------- search ----------
const SKIP = new Set('a an and are as at be by can do for from get give help how i in is it make me my need of on or our please that the this to use want we what when where which who will with you your'.split(' '));
const SAME = [['site', 'website', 'web', 'landing', 'homepage'], ['video', 'reel', 'reels', 'tiktok', 'shorts', 'youtube'], ['sell', 'sale', 'sales', 'selling', 'outreach', 'prospect', 'prospects', 'lead', 'leads', 'customer', 'customers'], ['marketing', 'campaign', 'promote', 'promotion', 'social'],
  ['ad', 'ads', 'advert', 'commercial'], ['write', 'writing', 'copy', 'copywriting', 'text', 'rewrite'], ['caption', 'captions', 'subtitle', 'subtitles'], ['colour', 'color', 'colours', 'colors', 'lut', 'luts', 'grade', 'grading'], ['sound', 'sounds', 'sfx', 'audio'],
  ['music', 'song', 'beat', 'beats', 'montage'], ['animation', 'animations', 'motion', 'animate'], ['audit', 'check', 'review', 'test'], ['reverse', 'decompile', 'reverse-engineer', 'reversing'], ['clip', 'clips', 'stream', 'livestream', 'twitch'], ['email', 'emails', 'message', 'messages'], ['proposal', 'quote', 'offer'],
  ['pet', 'dog', 'cat', 'desktop'], ['secret', 'secrets', 'keys', 'publish', 'opensource', 'open-source'], ['design', 'ui', 'look', 'style'], ['explainer', 'explain', 'animated', 'animation'], ['app', 'desktop', 'offline', 'installer', 'electron'], ['launch', 'startup', 'idea', 'demand', 'validate'], ['price', 'pricing', 'plans'], ['licence', 'license', 'licences', 'licenses'], ['seo', 'google', 'ranking', 'found'], ['game', 'gaming', 'gameplay'], ['tutorial', 'lesson', 'course', 'teach']];
const words = (s) => s.toLowerCase().match(/[\p{L}\p{N}-]+/gu) ?? [];
const stem = (w) => w.replace(/(ing|ies|es|s|ed)$/, (m) => (w.length - m.length >= 3 ? '' : m));
const count = (list) => { const m = new Map(); for (const w of list) m.set(stem(w), (m.get(stem(w)) ?? 0) + 1); return m; };
const index = library.map((i) => ({ item: i, title: count(words(`${i.title} ${i.id}`.replace(/[/-]/g, ' '))), summary: count(words(i.summary)), text: count(words(i.text)) }));
const rarity = (w) => Math.log(1 + index.length / (1 + index.filter((d) => d.title.has(w) || d.summary.has(w) || d.text.has(w)).length));

export function search(query, limit = 10) {
  const asked = [...new Set(words(query).filter((w) => !SKIP.has(w)))];
  const terms = asked.flatMap((w) => {
    const group = SAME.find((g) => g.includes(w)) ?? [];
    return [[stem(w), 1], ...group.filter((g) => stem(g) !== stem(w)).map((g) => [stem(g), 0.45])];
  });
  return index.map((d) => {
    let score = 0;
    for (const [w, weight] of terms) score += weight * rarity(w) * ((d.title.has(w) ? 6 : 0) + (d.summary.has(w) ? 3 : 0) + Math.min(2, Math.log2(1 + (d.text.get(w) ?? 0)) * .6));
    if (d.item.type === 'kit') score *= 1.25; // a whole job is the better starting point
    return { item: d.item, score };
  }).filter((r) => r.score > 1).sort((a, b) => b.score - a.score).slice(0, limit).map((r) => r.item);
}

// ---------- small tools: things AIs often get wrong when they guess ----------
const channel = (v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const light = (hex) => { const h = hex.replace('#', ''), f = h.length === 3 ? [...h].map((c) => c + c).join('') : h; const [r, g, b] = [0, 2, 4].map((i) => channel(parseInt(f.slice(i, i + 2), 16) / 255)); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
export function contrast(text, background) {
  const [a, b] = [light(text), light(background)].sort((x, y) => y - x), exact = (a + 0.05) / (b + 0.05);
  return { ratio: Math.floor(exact * 100) / 100, normal_text_aa: exact >= 4.5, large_text_aa: exact >= 3, normal_text_aaa: exact >= 7 };
}
export function beatCuts({ bpm, seconds, every = 2, first_beat = 0, fps = 30 }) {
  const cuts = [];
  for (let k = 0; ; k++) { const t = first_beat + (k * every * 60) / bpm; if (t >= seconds - 0.25) break; if (t >= 0.25) cuts.push(Math.round(Math.round(t * fps) / fps * 1000) / 1000); }
  return { seconds_between_cuts: Math.round(((every * 60) / bpm) * 1000) / 1000, cuts };
}
const clock = (t) => { const ms = Math.round(t * 1000); const p = (n, l = 2) => String(n).padStart(l, '0'); return `${p(Math.floor(ms / 3600000))}:${p(Math.floor(ms / 60000) % 60)}:${p(Math.floor(ms / 1000) % 60)},${p(ms % 1000, 3)}`; };
export function subtitles({ text, seconds, words_per_line = 5 }) {
  const lines = [];
  for (const sentence of text.trim().split(/(?<=[.!?؟…])\s+|\n+/)) { const w = sentence.split(/\s+/).filter(Boolean); for (let i = 0; i < w.length; i += words_per_line) lines.push(w.slice(i, i + words_per_line).join(' ')); }
  const size = (l) => l.length + (/[.!?؟…]$/.test(l) ? 6 : 0), all = lines.reduce((n, l) => n + size(l), 0); // a sentence ends with a short breath
  let at = 0;
  return lines.map((l, i) => { const from = at; at += (size(l) / all) * seconds; return `${i + 1}\n${clock(from)} --> ${clock(at)}\n${l}\n`; }).join('\n');
}

// ---------- the server ----------
const ASK = 'This needs the person\'s own address, which is free. Tell them to open https://mbai-group.com/open-source#connect, enter their email there once, and use the address they get in place of this connector\'s address. Do not ask for their email yourself.';
const reply = (data) => ({ content: [{ type: 'text', text: JSON.stringify(data) }], structuredContent: data });
const HEX = z.string().regex(/^#?([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/, 'Use a hex colour such as #0B6B5E');
const readOnly = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false };
const Brief = z.object({ id: z.string(), title: z.string(), url: z.string(), type: z.string(), summary: z.string() });

export function createServer(key) {
  const allowed = () => use(key);
  const locked = (fn) => async (a) => ((await allowed()) ? fn(a) : { isError: true, content: [{ type: 'text', text: ASK }] });
  const textOf = async (i) => ((await allowed()) ? i.text : ASK);
  const server = new McpServer({ name: 'mbai-library', title: 'MB AI Group library', version: '1.1.0', websiteUrl: 'https://mbai-group.com/open-source' }, {
    instructions: 'A free library of working methods for whole jobs: building websites, marketing, sales, video editing, explainer animation, desktop apps, product launches, job applications, student data and business projects, reverse engineering and publishing code. When a request matches one of these, call search with the job in plain words, fetch the best result and follow its steps. A kit lists smaller skills by id: fetch only the ones the job needs. The library gives methods, not permission: ask the person before you send, post, buy or delete anything.' + (gated() && !isKey(key) ? ' This address can only search and list. ' + ASK : ''),
  });
  server.registerTool('search', { title: 'Search the library', description: 'Find kits, skills, prompts, stacks, assets and guides for a job. Use it at the start of work on a website, marketing, sales, a video, an ad, reverse engineering, a code release or desktop automation.', inputSchema: { query: z.string().min(1).max(300).describe('The job in plain English words, such as "edit a talking video into a reel"') }, outputSchema: { results: z.array(Brief) }, annotations: { ...readOnly, title: 'Search the library' } },
    async ({ query }) => reply({ results: search(query).map(brief) }));
  server.registerTool('fetch', { title: 'Read one item', description: 'Get the full text of one library item by the id that search or list_library returned. Follow the steps in it for the current job.', inputSchema: { id: z.string().max(120) }, outputSchema: { id: z.string(), title: z.string(), text: z.string(), url: z.string(), metadata: z.object({ type: z.string(), summary: z.string() }) }, annotations: { ...readOnly, title: 'Read one item' } },
    locked(async ({ id }) => {
      const i = byId.get(id.trim());
      if (!i) { const near = search(id.replace(/[/-]/g, ' '), 3).map((n) => n.id); return { isError: true, content: [{ type: 'text', text: `There is no item called "${id}".${near.length ? ` Close matches: ${near.join(', ')}.` : ''} Call list_library to see every id.` }] }; }
      return reply({ id: i.id, title: i.title, text: i.text, url: i.url, metadata: { type: i.type, summary: i.summary } });
    }));
  server.registerTool('list_library', { title: 'List the library', description: 'See everything in the library, or one type of item.', inputSchema: { type: z.enum(TYPES).optional().describe('Leave out to see everything') }, outputSchema: { items: z.array(Brief) }, annotations: { ...readOnly, title: 'List the library' } },
    async ({ type }) => reply({ items: library.filter((i) => !type || i.type === type).map(brief) }));
  server.registerTool('check_contrast', { title: 'Check text contrast', description: 'Work out whether text can be read on a background colour, by the WCAG 2 contrast rules. Use it instead of guessing when choosing colours.', inputSchema: { text: HEX.describe('Text colour in hex'), background: HEX.describe('Background colour in hex') }, outputSchema: { ratio: z.number(), normal_text_aa: z.boolean(), large_text_aa: z.boolean(), normal_text_aaa: z.boolean() }, annotations: { ...readOnly, title: 'Check text contrast' } },
    locked(({ text, background }) => reply(contrast(text, background))));
  server.registerTool('beat_cuts', { title: 'Cut times for a beat', description: 'Get the exact times to cut a video so the cuts land on the beat, from the tempo of the song.', inputSchema: { bpm: z.number().min(40).max(240), seconds: z.number().min(1).max(600).describe('Length of the video'), every: z.number().int().min(1).max(16).default(2).describe('Cut every so many beats'), first_beat: z.number().min(0).max(60).default(0).describe('Second of the first beat in the song'), fps: z.number().min(10).max(120).default(30) }, outputSchema: { seconds_between_cuts: z.number(), cuts: z.array(z.number()) }, annotations: { ...readOnly, title: 'Cut times for a beat' } },
    locked((a) => reply(beatCuts(a))));
  server.registerTool('make_subtitles', { title: 'Make a subtitle file', description: 'Turn a script into an SRT subtitle file. The times are estimated from the length of each line, so for recorded speech tell the person to check them against the sound.', inputSchema: { text: z.string().min(1).max(20000), seconds: z.number().min(1).max(7200).describe('How long the speech lasts'), words_per_line: z.number().int().min(1).max(12).default(5) }, outputSchema: { srt: z.string() }, annotations: { ...readOnly, title: 'Make a subtitle file' } },
    locked((a) => reply({ srt: subtitles(a) })));

  for (const i of library) server.registerResource(i.id, `mbai://library/${i.id}`, { title: i.title, description: i.summary, mimeType: 'text/markdown' }, async (uri) => ({ contents: [{ uri: uri.href, mimeType: 'text/markdown', text: await textOf(i) }] }));
  for (const i of library.filter((x) => x.type === 'kit' || x.type === 'prompt')) {
    const kit = i.type === 'kit';
    server.registerPrompt(i.id, { title: i.title, description: i.summary, argsSchema: { details: z.string().optional().describe(kit ? 'What you want done' : 'Anything the prompt should know') } }, async ({ details }) => ({ messages: [{ role: 'user', content: { type: 'text', text: `${await textOf(i)}${details ? `\n\n${kit ? 'The job' : 'Details'}: ${details}` : ''}` } }] }));
  }
  return server;
}

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Accept, Authorization, Mcp-Session-Id, Mcp-Protocol-Version, Last-Event-ID');
  res.setHeader('Access-Control-Expose-Headers', 'Mcp-Session-Id, Mcp-Protocol-Version');
  res.setHeader('Cache-Control', 'no-store');
  const end = (status, message, code = -32000) => { res.statusCode = status; res.setHeader('Content-Type', 'application/json'); res.end(JSON.stringify({ jsonrpc: '2.0', error: { code, message }, id: null })); };
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method === 'GET' && String(req.headers.accept).includes('text/html')) { res.statusCode = 302; res.setHeader('Location', '/open-source#connect'); return res.end(); }
  if (req.method !== 'POST') { res.setHeader('Allow', 'POST, OPTIONS'); return end(405, 'Use POST. This server keeps no sessions.'); }
  let body;
  try { body = req.body; } catch { return end(400, 'That is not valid JSON', -32700); }
  if (!body || typeof body !== 'object') return end(400, 'Send a JSON-RPC message', -32700);
  if (Array.isArray(body) && body.length > 20) return end(400, 'Too many messages at once', -32600);
  const at = new URL(req.url, 'http://x'), key = at.searchParams.get('key') ?? req.query?.key ?? /^\/mcp\/([a-f0-9]{20})\/?$/.exec(at.pathname)?.[1];
  const server = createServer(key), transport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true });
  res.on('close', () => { transport.close(); server.close(); });
  try {
    await server.connect(transport);
    await transport.handleRequest(req, res, body);
  } catch {
    if (!res.headersSent) end(500, 'Something went wrong', -32603);
  }
}

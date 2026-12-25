// Runs the AI connector and the other server functions on this computer, the way Vercel does: node scripts/serve-mcp.mjs [port]
import { createServer } from 'node:http';
import mcp from '../lib/mcp.js';
import { join, people } from '../lib/people.js';
import { book, bookings } from '../lib/booking.js';

const API = { '/api/join': join, '/api/people': people, '/api/book': book, '/api/bookings': bookings };
export const start = (port) => new Promise((ready) => {
  const s = createServer(async (req, res) => {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks), file = req.headers['content-type'] === 'application/octet-stream';
    Object.defineProperty(req, 'body', { get: () => (file ? raw : raw.length ? JSON.parse(raw) : undefined) }); // like Vercel, bad JSON throws here
    await (API[req.url.split('?')[0]] ?? mcp)(req, res);
  }).listen(port, '127.0.0.1', () => ready(s));
});
if (process.argv[1]?.endsWith('serve-mcp.mjs')) { const port = Number(process.argv[2]) || 8787; await start(port); console.log(`http://127.0.0.1:${port}/mcp`); }

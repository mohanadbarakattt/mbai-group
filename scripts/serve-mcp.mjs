// Runs the AI connector on this computer, the way Vercel does: node scripts/serve-mcp.mjs [port]
import { createServer } from 'node:http';
import handler from '../lib/mcp.js';

export const start = (port) => new Promise((ready) => {
  const s = createServer(async (req, res) => {
    let raw = '';
    for await (const c of req) raw += c;
    Object.defineProperty(req, 'body', { get: () => (raw ? JSON.parse(raw) : undefined) }); // like Vercel, bad JSON throws here
    await handler(req, res);
  }).listen(port, '127.0.0.1', () => ready(s));
});
if (process.argv[1]?.endsWith('serve-mcp.mjs')) { const port = Number(process.argv[2]) || 8787; await start(port); console.log(`http://127.0.0.1:${port}/mcp`); }

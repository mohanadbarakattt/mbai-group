// Draws the films in films.html to public/films: node scripts/films/render.mjs [name ...]
// Needs FFmpeg, Chrome or Edge, and playwright-core (npm i --no-save playwright-core). Each film gets an MP4 and a still poster.
// Add --sheet to only make a contact sheet per film in scripts/films/.out, to check the drawing first.
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright-core';

const POSTER = { book: 7.9, process: 7.8, connect: 7.6 }; // the second that shows the story best
const here = dirname(fileURLToPath(import.meta.url)), out = join(here, '../../public/films'), tmp = join(here, '.out');
const args = process.argv.slice(2), sheet = args.includes('--sheet'), names = args.filter((a) => !a.startsWith('--'));
mkdirSync(out, { recursive: true }); mkdirSync(tmp, { recursive: true });
const browser = await chromium.launch({ channel: process.platform === 'win32' ? 'msedge' : 'chrome' });

async function encode(page, times, fps, options, file) {
  const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', String(fps), '-i', '-', ...options, file], { stdio: ['pipe', 'inherit', 'inherit'] }), done = once(ff, 'close');
  for (const t of times) {
    const jpg = await page.evaluate((x) => { film.draw(x); return document.querySelector('canvas').toDataURL('image/jpeg', .96).split(',')[1]; }, t);
    if (!ff.stdin.write(Buffer.from(jpg, 'base64'))) await once(ff.stdin, 'drain');
  }
  ff.stdin.end(); const [code] = await done; if (code) throw new Error(`FFmpeg failed on ${file}`);
}
await Promise.all((names.length ? names : Object.keys(POSTER)).map(async (name) => {
  const page = await browser.newPage(); page.on('pageerror', (e) => { console.error(name, e.message); process.exitCode = 1; });
  await page.goto(`${pathToFileURL(join(here, 'films.html')).href}?film=${name}`);
  const { fps, seconds } = await page.evaluate(() => ({ fps: film.fps, seconds: film.seconds }));
  if (sheet) return encode(page, Array.from({ length: 20 }, (_, i) => (i + .5) * seconds / 20), 1, ['-vf', 'scale=480:-1,tile=4x5', '-frames:v', '1'], join(tmp, `${name}.jpg`));
  await encode(page, Array.from({ length: Math.round(seconds * fps) }, (_, i) => i / fps), fps, ['-vf', 'scale=out_range=tv,format=yuv420p', '-c:v', 'libx264', '-crf', '25', '-preset', 'slow', '-movflags', '+faststart'], join(out, `${name}.mp4`));
  await encode(page, [POSTER[name]], 1, ['-frames:v', '1', '-c:v', 'libwebp', '-quality', '84'], join(out, `${name}.webp`));
}));
await browser.close();

// Renders every thumbnail in thumbs.html and toolkit.html with headless Chrome/Edge, then encodes WebP with ffmpeg.
// Usage: node scripts/thumbnails/render.mjs [id ...]
import { execFile, execFileSync } from 'node:child_process';
import { promisify } from 'node:util';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '../..');
const outDir = join(root, 'public', 'thumbnails', 'cards');
const tmp = join(tmpdir(), 'mbai-thumbnails'); // outside the project, or the dev server trips over the browser's files
mkdirSync(outDir, { recursive: true }); mkdirSync(tmp, { recursive: true });

const WIDE = ['autoleads', 'tut', 'ibni', 'virlo', 'be3ly'];
const ALL = [...WIDE, 'autoclipper', 'claudehq', 'grokhq', 'apexone'];
// Ids drawn in toolkit.html. Repos keep the full 1200x600; the rest are shown small, so they are saved at 720x360.
const REPOS = ['videoengine', 'aikits', 'petcreator', 'lashcartel', 'mbaigroup'];
const TOOLKIT = [...REPOS, ...JSON.parse(readFileSync(join(root, 'components/data/toolkit.json'), 'utf8')).map((e) => e.id).filter((id) => id !== 'kit-video-engine')];
const ids = process.argv.slice(2).length ? process.argv.slice(2) : [...ALL, ...TOOLKIT];

const browsers = [
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome', '/usr/bin/chromium',
];
const browser = browsers.find(existsSync);
if (!browser) throw new Error('No Chrome/Edge found');

const run = promisify(execFile);
const render = async (id) => {
  const [w, h] = WIDE.includes(id) ? [1600, 900] : [1200, 600];
  const page = TOOLKIT.includes(id) ? 'toolkit.html' : 'thumbs.html', small = TOOLKIT.includes(id) && !REPOS.includes(id);
  const png = join(tmp, `${id}.png`);
  await run(browser, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
    `--user-data-dir=${join(tmp, `chrome-${id}`)}`, `--window-size=${w},${h}`, '--virtual-time-budget=15000', `--screenshot=${png}`, `${pathToFileURL(join(here, page)).href}?id=${id}`]);
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', png, ...(small ? ['-vf', 'scale=720:-2:flags=lanczos'] : []), '-c:v', 'libwebp', '-quality', '86', join(outDir, `${id}.webp`)]);
  console.log('rendered', id);
};
// Three at a time: quick, without filling the memory with browsers.
const queue = [...ids];
await Promise.all([1, 2, 3].map(async () => { while (queue.length) await render(queue.shift()); }));
rmSync(tmp, { recursive: true, force: true, maxRetries: 5, retryDelay: 300 });

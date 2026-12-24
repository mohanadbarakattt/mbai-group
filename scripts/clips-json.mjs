// Rebuilds public/clips.json from components/data/clips.ts.
// Usage: node scripts/clips-json.mjs   (run after every change to the clip list)
import { readFileSync, writeFileSync } from 'node:fs';
import { transformSync } from 'esbuild';

const root = new URL('..', import.meta.url);
const src = readFileSync(new URL('components/data/clips.ts', root), 'utf8');
const { code } = transformSync(src, { loader: 'ts', format: 'esm' });
const { CLIPS, AUTOCLIPPER_REPO } = await import(`data:text/javascript;base64,${Buffer.from(code).toString('base64')}`);

const site = 'https://mbai-group.com';
const out = {
  name: 'AutoClipper clip portfolio',
  owner: 'MB AI Group (Mohanad Barakat)',
  page: `${site}/clips`,
  tool: {
    name: 'AutoClipper',
    repo: AUTOCLIPPER_REPO,
    summary: 'Self-hosted, $0/month stream clipper: finds chat-spike moments on Twitch, Kick and YouTube and renders captioned 9:16 Shorts, Reels and TikToks.',
  },
  contact: 'mohanad.barakat@mbai-group.com',
  updated: CLIPS.map((c) => c.added).sort().at(-1),
  clips: CLIPS.map((c) => ({
    id: c.id,
    title: c.title,
    streamer: c.streamer,
    game: c.game,
    score: c.score ?? null,
    duration_sec: c.durationSec,
    caption: c.caption,
    tags: c.tags,
    page_url: `${site}/clips#${c.id}`,
    video_url: site + c.video,
    poster_url: site + c.poster,
  })),
};
writeFileSync(new URL('public/clips.json', root), JSON.stringify(out, null, 2) + '\n');
console.log(`clips.json: ${out.clips.length} clips, updated ${out.updated}`);

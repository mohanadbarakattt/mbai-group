// Builds lib/library.js, everything the AI connector (/mcp) can give out.
//   node scripts/library.mjs          rebuild it
//   node scripts/library.mjs --check  fail if it is out of date
// Sources: components/data/toolkit.json, and files read from PUBLIC GitHub repos, so nothing private can get in.
// Push the repos first, then run this, then publish the site.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (p) => fileURLToPath(new URL(p, import.meta.url));
const OWNER = 'mohanadbarakattt';
const SITE = 'https://mbai-group.com';
const get = async (url) => {
  const r = await fetch(url, { headers: { 'User-Agent': 'library-builder' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return (await r.text()).replace(/\r\n/g, '\n').trim();
};
const raw = (repo, path) => `https://raw.githubusercontent.com/${OWNER}/${repo}/HEAD/${path}`;
const blob = (repo, path) => `https://github.com/${OWNER}/${repo}/blob/HEAD/${path}`;
const tree = async (repo) => JSON.parse(await get(`https://api.github.com/repos/${OWNER}/${repo}/git/trees/HEAD?recursive=1`)).tree.map((t) => t.path);

const items = [];
const add = (item) => {
  if (items.some((i) => i.id === item.id)) throw new Error(`Two items are called ${item.id}`);
  items.push(item);
};
const front = (text) => {
  const m = /^---\n([\s\S]*?)\n---\n+([\s\S]*)$/.exec(text);
  const f = (k) => new RegExp(`^${k}: (.+)$`, 'm').exec(m[1])?.[1] ?? '';
  return { name: f('name'), when: f('description'), body: m[2] };
};
const heading = (body, fallback) => /^# (.+)$/m.exec(body)?.[1] ?? fallback;

const toolkit = JSON.parse(readFileSync(at('../components/data/toolkit.json'), 'utf8'));
const [kitFiles, engineFiles] = await Promise.all([tree('ai-kits'), tree('video-engine')]);

// Skills and roles, straight from the repos
const parts = [
  ...kitFiles.filter((p) => /^kits\/[^/]+\/(skills\/[^/]+\/SKILL|agents\/[^/]+)\.md$/.test(p)).map((p) => ({ repo: 'ai-kits', path: p, kit: p.split('/')[1] })),
  ...engineFiles.filter((p) => /^skills\/[^/]+\/SKILL\.md$/.test(p)).map((p) => ({ repo: 'video-engine', path: p, kit: 'video-engine' })),
];
// A skill's own reference files come with it: an AI on the other end cannot open them one by one.
const texts = await Promise.all(parts.map(async (p) => {
  const extra = (p.repo === 'ai-kits' ? kitFiles : engineFiles).filter((f) => p.path.endsWith('SKILL.md') && f.startsWith(p.path.replace('SKILL.md', 'references/')) && f.endsWith('.md'));
  const all = await Promise.all([p.path, ...extra].map((f) => get(raw(p.repo, f))));
  return all.map((t, i) => (i ? `## From \`references/${extra[i - 1].split('/').pop()}\`\n\n${t.replace(/^(#+) /gm, '#$1 ')}` : t)).join('\n\n');
}));
const members = {};
parts.forEach((p, i) => {
  const { name, when, body } = front(texts[i]);
  const role = p.path.includes('/agents/');
  const id = `${p.kit}/${name}`;
  (members[p.kit] ??= []).push({ id, when, role });
  add({ id, type: role ? 'role' : 'skill', title: heading(body, name.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase())), summary: when, url: blob(p.repo, p.path), text: body.replaceAll('${CLAUDE_PLUGIN_ROOT}/', '') });
});

// Kits, prompts, stacks, assets and single skills from the site
for (const e of toolkit) {
  const url = `${SITE}/open-source#${e.id}`;
  const list = (e.items ?? []).map(([n, w]) => `- **${n}**: ${w}`).join('\n');
  if (e.type === 'kit') {
    const kit = e.id.replace(/^kit-/, '');
    if (!members[kit]) throw new Error(`No files found for ${e.id}`);
    const rows = members[kit].map((m) => `- \`${m.id}\`${m.role ? ' (role)' : ''}: ${m.when}`).join('\n');
    add({ id: e.id, type: 'kit', title: e.title, summary: e.text, url, text: `# ${e.title}\n\n${e.text}\n\nFetch the part you need by its id and follow it. Fetch only what the job needs. If you cannot start helpers, take each role yourself, one after another.\n\n${rows}${kit === 'video-engine' ? '\n\nThe skills call `engine.py`, which runs on the person\'s own computer with Python and FFmpeg. The edit file format is in `video-engine/edit-file`. If you cannot run commands, plan the edit and write the edit file for them.' : ''}\n\nIn Claude Code it can also be installed:\n\n\`\`\`\n${e.install}\n\`\`\`` });
  } else if (e.type === 'asset') {
    const dir = e.link.href.split('/tree/main/')[1];
    const files = engineFiles.filter((p) => p.startsWith(`${dir}/`));
    const why = Object.fromEntries(e.items.flatMap(([names, w]) => names.split(', ').map((n) => [n, w]))), name = (p) => p.split('/').pop().split('.')[0]; // one row can describe several files
    const odd = [...files.map(name).filter((n) => !why[n]), ...Object.keys(why).filter((n) => !files.some((p) => name(p) === n))];
    if (odd.length) throw new Error(`${e.id}: the files and the list differ on ${odd.join(', ')}`);
    add({ id: e.id, type: 'asset', title: e.title, summary: e.text, url, text: `# ${e.title}\n\n${e.text} Licences: ${blob('video-engine', 'assets/CREDITS.md')}\n\n${files.map((p) => `- **${name(p)}**: ${why[name(p)]}. ${raw('video-engine', p)}`).join('\n')}` });
  } else if (!members['video-engine'].some((m) => m.id === `video-engine/${e.id}`)) {
    add({ id: e.id, type: e.type, title: e.title, summary: e.text, url, text: e.body ? (e.type === 'skill' ? front(e.body).body : e.body) : `# ${e.title}\n\n${e.text}\n\n${list}` });
  }
}

// Knowledge: how each tool works, and who is behind it
const docs = [
  ['video-engine/edit-file', 'video-engine', 'EDIT-FILE.md', 'Video engine: the edit file format', 'Every key of the JSON file that describes a video: clips, captions, looks, effects, transitions and sounds.'],
  ['about-video-engine', 'video-engine', 'README.md', 'Video Engine guide', 'What the video engine does, how to install it and its limits.'],
  ['about-ai-pet-creator', 'ai-pet-creator', 'README.md', 'AI Pet Creator guide', 'Make your own AI desktop pet for Windows: install, use, privacy and how to extend it.'],
  ['about-autoclipper', 'autoclipper', 'README.md', 'AutoClipper guide', 'Self-hosted tool that turns Twitch, Kick and YouTube streams into captioned vertical clips.'],
  ['about-claude-hq', 'claude-hq', 'README.md', 'Claude HQ guide', 'Usage dashboard and session search for Claude Code.'],
  ['about-grok-hq', 'grok-hq', 'README.md', 'Grok HQ guide', 'Usage dashboard and session search for Grok.'],
];
const bodies = await Promise.all(docs.map((d) => get(raw(d[1], d[2]))));
docs.forEach(([id, repo, path, title, summary], i) => add({ id, type: 'guide', title, summary, url: blob(repo, path), text: bodies[i] }));
add({ id: 'about-mbai-group', type: 'guide', title: 'About MB AI Group', summary: 'The studio behind this library: its products, services and how to contact it.', url: SITE, text: readFileSync(at('../public/llms.txt'), 'utf8').replace(/\r\n/g, '\n').replace(/\]\((\/[^)]*)\)/g, `](${SITE}$1)`).trim() });

const secret = /\b(sk|ghp|gho|github_pat|xox[abp])[-_][A-Za-z0-9_-]{16,}|\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY|C:\\Users\\(?!you|name|<)/;
for (const i of items) {
  if (!i.title || !i.summary || !i.text || !/^https:\/\//.test(i.url)) throw new Error(`${i.id} is incomplete`);
  if (secret.test(i.text)) throw new Error(`${i.id} looks like it contains something private: ${secret.exec(i.text)[0]}`);
}
const out = `// Made by scripts/library.mjs. Do not edit by hand.\nexport default ${JSON.stringify(items, null, 1)};\n`, file = at('../lib/library.js');
if (process.argv.includes('--check')) {
  if (readFileSync(file, 'utf8').replace(/\r\n/g, '\n') !== out) { console.error('lib/library.js is out of date: run node scripts/library.mjs'); process.exit(1); }
} else writeFileSync(file, out);
const n = {}; items.forEach((i) => { n[i.type] = (n[i.type] ?? 0) + 1; });
console.log(`${items.length} items`, n, `${Math.round(out.length / 1024)} KB`);

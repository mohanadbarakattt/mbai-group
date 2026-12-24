// Adds to, and checks, the kits, skills, prompts, stacks and assets shown on /open-source.
//   node scripts/toolkit.mjs check               validate every entry
//   node scripts/toolkit.mjs add entry.json      add one entry (same id = replace it)
// An entry: { id, type: kit|skill|prompt|stack|asset, title, text, project, body | items: [[name, why]], install?, link?: { href, label }, thumbnail? }
// Each entry needs a thumbnail: draw its id in scripts/thumbnails/toolkit.html and render it first.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const file = fileURLToPath(new URL('../components/data/toolkit.json', import.meta.url));
const PRIVATE = [
  [/\b(sk|pk|rk|whsec|ghp|gho|github_pat|xox[abp]|polar_oat|re)[-_][A-Za-z0-9_-]{12,}/, 'an API key or token'],
  [/\bAKIA[0-9A-Z]{16}\b|\bAIza[0-9A-Za-z_-]{30,}/, 'a cloud key'],
  [/-----BEGIN [A-Z ]*PRIVATE KEY/, 'a private key'],
  [/\b(password|secret|token|api[_-]?key)\s*[:=]\s*["']?[^\s"'\[<]{6,}/i, 'a password or secret'],
  [/[\w.+-]+@[\w-]+\.[a-z]{2,}/i, 'an email address'],
  [/[A-Z]:[\\/]+Users[\\/]|\/(home|Users)\/[a-z]|\/c\/Users\//i, 'a personal folder path'],
  [/\+\d{1,3}[\s-]?\d{6,}/, 'a phone number'],
];

function problems(e) {
  const out = [];
  const str = (v) => typeof v === 'string' && v.trim();
  for (const k of ['id', 'title', 'text', 'project', 'added']) if (!str(e[k])) out.push(`missing ${k}`);
  if (!/^[a-z0-9-]+$/.test(e.id || '')) out.push('id must be lowercase words joined by dashes');
  if (!['kit', 'skill', 'prompt', 'stack', 'asset'].includes(e.type)) out.push('type must be kit, skill, prompt, stack or asset');
  if (['stack', 'kit', 'asset'].includes(e.type) ? !(Array.isArray(e.items) && e.items.length && e.items.every((i) => i.length === 2 && i.every(str))) : !str(e.body)) out.push('missing content');
  if (e.type === 'skill' && !/^---\nname: .+\ndescription: .+\n---\n/.test(e.body || '')) out.push('a skill must start with name and description');
  if (e.link && !(/^(https:\/\/|\/)/.test(e.link.href) && str(e.link.label))) out.push('bad link');
  if (!existsSync(fileURLToPath(new URL(`../public${e.thumbnail || `/thumbnails/cards/${e.id}.webp`}`, import.meta.url)))) out.push(`no thumbnail: draw "${e.id}" in scripts/thumbnails/toolkit.html, then run node scripts/thumbnails/render.mjs ${e.id}`);
  const all = JSON.stringify(e).replace(/\\\\/g, '\\');
  for (const [re, what] of PRIVATE) if (re.test(all)) out.push(`looks like it contains ${what}`);
  return out;
}

const [cmd, path] = process.argv.slice(2);
let list = JSON.parse(readFileSync(file, 'utf8'));
if (cmd === 'add' && path) {
  const entry = { ...JSON.parse(readFileSync(path, 'utf8')) };
  entry.added ||= new Date().toISOString().slice(0, 10);
  list = [entry, ...list.filter((e) => e.id !== entry.id)];
} else if (cmd !== 'check') {
  console.error('Usage: node scripts/toolkit.mjs check | add <entry.json>');
  process.exit(2);
}
const bad = list.flatMap((e) => problems(e).map((p) => `${e.id || '(no id)'}: ${p}`));
if (new Set(list.map((e) => e.id)).size !== list.length) bad.push('two entries share an id');
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
if (cmd === 'add') writeFileSync(file, JSON.stringify(list, null, 2) + '\n');
console.log(`${list.length} entries OK`);

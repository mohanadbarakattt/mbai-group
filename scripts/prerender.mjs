// Writes a real HTML page for every address, so search engines, AI assistants and link previews can read the site
// without running JavaScript. Also writes the sitemap and the "not found" page. Runs after `vite build`.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const root = join(dirname(fileURLToPath(import.meta.url)), '..'), SITE = 'https://mbai-group.com';
const i = process.argv.indexOf('--out'), out = resolve(root, i > 0 ? process.argv[i + 1] : 'dist'), tmp = join(root, 'node_modules/.prerender');
/** Each page and the files its text lives in, to date it by its last real change. */
const PAGES = {
  '/': ['App.tsx', 'i18n/home.ts', 'components/home'], '/ar': ['App.tsx', 'i18n/home.ts', 'i18n/ar.ts'], '/book': ['pages/BookPage.tsx', 'i18n/book.ts'], '/ar/book': ['pages/BookPage.tsx', 'i18n/book.ts'],
  '/about': ['components/AboutPage.tsx', 'components/Experience.tsx'], '/open-source': ['pages/OpenSourcePage.tsx', 'components/data/toolkit.json', 'components/data/repos.ts'], '/virlo': ['pages/ventures/VirloPage.tsx'], '/ibni': ['pages/ventures/IbniPage.tsx'],
  '/tut': ['pages/ventures/TutPage.tsx'], '/be3ly': ['pages/ventures/Be3lyPage.tsx'], '/autoleads': ['autoleads'], '/3araby': ['3araby'], '/clips': ['pages/ClipsPage.tsx', 'public/clips.json'], '/brand': ['pages/BrandPage.tsx'],
  '/privacy': ['components/legal/PrivacyPolicy.tsx'], '/terms': ['components/legal/TermsOfService.tsx'],
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const url = (p) => SITE + p;
// Vercel fetches only the latest commits. A date that cannot be known is left out, never guessed.
const git = (...a) => { try { return execFileSync('git', a, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim(); } catch { return ''; } };
const whole = git('rev-parse', '--is-shallow-repository') === 'false';
const changed = (files) => (whole ? git('log', '-1', '--format=%cs', '--', ...files) : '');

await build({ root, logLevel: 'error', build: { ssr: 'entry-server.tsx', outDir: tmp, emptyOutDir: true, copyPublicDir: false }, ssr: { noExternal: true } });
const { render } = await import(pathToFileURL(join(tmp, 'entry-server.js')));
const shell = readFileSync(join(out, 'index.html'), 'utf8');

const langs = (en) => [['en', en], ['ar', en === '/' ? '/ar' : `/ar${en}`], ['x-default', en]];
function fill({ html, seo }, path) {
  const ar = path === '/ar' || path.startsWith('/ar/'), image = seo.image?.startsWith('/') ? url(seo.image) : seo.image;
  const head = [
    `<title>${esc(seo.title)}</title>`, `<meta name="description" content="${esc(seo.description)}" />`,
    `<meta name="robots" content="${seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large'}" />`,
    !seo.noindex && `<link rel="canonical" href="${url(seo.path)}" />`,
    ...(seo.translated ? langs(seo.translated).map(([l, p]) => `<link rel="alternate" hreflang="${l}" href="${url(p)}" />`) : []),
    ...Object.entries({ 'og:title': seo.title, 'og:description': seo.description, 'og:url': url(seo.path), 'og:type': seo.type, 'og:image': image, 'og:site_name': 'MB AI Group', 'og:locale': ar ? 'ar_EG' : 'en_US' }).map(([k, v]) => `<meta property="${k}" content="${esc(v)}" />`),
    ...Object.entries({ 'twitter:card': 'summary_large_image', 'twitter:title': seo.title, 'twitter:description': seo.description, 'twitter:image': image }).map(([k, v]) => `<meta name="${k}" content="${esc(v)}" />`),
    seo.jsonLd && `<script type="application/ld+json" data-seo-route-jsonld="true">${JSON.stringify(seo.jsonLd).replace(/</g, '\\u003c')}</script>`,
  ].filter(Boolean).join('\n    ');
  return shell.replace(/<!--page-->[\s\S]*?<!--\/page-->/, () => head).replace('<html lang="en"', ar ? '<html lang="ar" dir="rtl"' : '<html lang="en" dir="ltr"').replace('<div id="root"></div>', () => `<div id="root">${html}</div>`);
}
const save = (file, text) => { mkdirSync(dirname(join(out, file)), { recursive: true }); writeFileSync(join(out, file), text); };

if (!shell.includes('<!--page-->') || !shell.includes('<div id="root"></div>')) throw new Error('index.html lost its page markers');
const map = [];
for (const [path, files] of Object.entries(PAGES)) {
  const r = await render(path), words = r.html.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  if (!r.seo || r.seo.path !== path) throw new Error(`${path}: has no title and address of its own`);
  if (words < 60 || !/<h1/.test(r.html)) throw new Error(`${path}: only ${words} words, or no main heading`);
  save(path === '/' ? 'index.html' : `${path.slice(1)}/index.html`, fill(r, path));
  if (!r.seo.noindex) map.push(`  <url>\n    <loc>${url(path)}</loc>${changed(files) && `\n    <lastmod>${changed(files)}</lastmod>`}${(r.seo.translated ? langs(r.seo.translated) : []).map(([l, p]) => `\n    <xhtml:link rel="alternate" hreflang="${l}" href="${url(p)}" />`).join('')}\n  </url>`);
  console.log(path.padEnd(14), String(words).padStart(5), 'words ', r.seo.title);
}
save('404.html', fill(await render('/404'), '/404'));
save('app.html', shell.replace(/<!--page-->[\s\S]*?<!--\/page-->/, '<title>MB AI Group</title>\n    <meta name="robots" content="noindex, nofollow" />'));
save('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${map.join('\n')}\n</urlset>\n`);
rmSync(tmp, { recursive: true, force: true });
if (!existsSync(join(out, 'ar/index.html'))) process.exit(1);
process.exit(0);

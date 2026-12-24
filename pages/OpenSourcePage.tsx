import React, { useEffect } from 'react';
import { Link } from 'wouter';
import { ArrowLeft, ArrowUpRight, Github, Scale } from 'lucide-react';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import Seo from '../components/Seo';
import Connect from '../components/toolkit/Connect';
import Toolkit from '../components/toolkit/Toolkit';
import { GITHUB_PROFILE, OPEN_SOURCE, PUBLIC_CODE, type Repo } from '../components/data/repos';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Open-source projects by Mohanad Barakat',
  itemListElement: [...OPEN_SOURCE, ...PUBLIC_CODE].map((r, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: { '@type': 'SoftwareSourceCode', name: r.name, description: r.text, codeRepository: r.repo },
  })),
};

const RepoCard: React.FC<{ repo: Repo }> = ({ repo: r }) => {
  const internal = r.link?.href.startsWith('/');
  const linkClass = 'inline-flex items-center gap-1 text-[#2c3f39] hover:text-[#0f201c] no-underline transition-colors';
  return (
    <article className="glass-card rounded-2xl p-6 flex flex-col min-w-0">
      {r.thumbnail && (
        <img src={r.thumbnail} alt="" loading="lazy" decoding="async" width={1200} height={600} className="w-full aspect-[2/1] object-cover rounded-lg border border-[#d6ddd6] mb-5" />
      )}
      <div className="flex items-start justify-between gap-3 mb-2">
        <h3 className="text-xl font-semibold">{r.name}</h3>
        {r.license && (
          <span className="shrink-0 mt-1 inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-0.5 rounded-full border border-[#0b6b5e]/40 text-[#0b6b5e]">
            <Scale size={11} aria-hidden /> {r.license}
          </span>
        )}
      </div>
      <p className="text-[#4d5f59] text-sm leading-relaxed mb-4">{r.text}</p>
      <ul className="flex flex-wrap gap-2 mb-5 list-none p-0">
        {r.tags.map((t) => (
          <li key={t} className="text-[11px] px-2 py-1 rounded bg-[#f5f7f2] text-[#4d5f59] border border-[#d6ddd6]">{t}</li>
        ))}
      </ul>
      {r.install && (
        <code className="block text-xs font-mono text-[#2c3f39] bg-[#f5f7f2] border border-[#d6ddd6] rounded-lg px-3 py-2.5 mb-5 break-all">{r.install}</code>
      )}
      <div className="mt-auto flex flex-wrap gap-4 text-sm font-medium">
        <a href={r.repo} target="_blank" rel="noopener noreferrer" aria-label={`${r.name} on GitHub`} className="inline-flex items-center gap-1.5 text-[#0b6b5e] no-underline hover:underline"><Github size={14} aria-hidden /> View code</a>
        {r.link && (r.link.href.startsWith('#')
          ? <a href={r.link.href} className={linkClass}>{r.link.label}</a>
          : internal
          ? <Link href={r.link.href} className={linkClass}>{r.link.label} <ArrowUpRight size={14} aria-hidden /></Link>
          : <a href={r.link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>{r.link.label} <ArrowUpRight size={14} aria-hidden /></a>)}
      </div>
    </article>
  );
};

const OpenSourcePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    if (window.location.hash === '#connect') requestAnimationFrame(() => document.getElementById('connect')?.scrollIntoView());
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-[#0f201c] overflow-x-hidden">
      <Seo
        title="Open-Source Projects · MB AI Group"
        description="Free, open-source AI tools: make your own AI desktop pet, edit videos with AI, clip streams, and connect Claude, ChatGPT or Grok to ready-made kits, skills and prompts."
        path="/open-source"
        jsonLd={jsonLd}
      />
      <Navigation />
      <main className="pt-36 pb-24 px-6">
        <div className="max-w-7xl mx-auto">
          <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-[#4d5f59] hover:text-[#0f201c] no-underline mb-8">
            <ArrowLeft size={16} /> Back to MB AI Group
          </Link>
          <h1 className="text-3xl md:text-5xl font-semibold mb-4 leading-tight">Open-source projects</h1>
          <p className="text-[#4d5f59] max-w-2xl mb-8">
            Free AI tools you can make your own, and the kits, skills, prompts and assets behind them.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-16">
            <a href="#connect" className="btn-primary inline-flex items-center px-5 py-2.5 rounded-md text-sm no-underline">Connect it to your AI</a>
            <a href={GITHUB_PROFILE} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-medium text-[#0b6b5e] underline underline-offset-4 py-2">
              <Github size={16} aria-hidden /> Follow on GitHub
            </a>
          </div>

          <section aria-labelledby="oss-tools" className="mb-16">
            <h2 id="oss-tools" className="text-2xl font-semibold mb-2">Free to use and change</h2>
            <p className="text-[#4d5f59] text-sm mb-6 max-w-2xl">Released under the MIT licence.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {OPEN_SOURCE.map((r) => <RepoCard key={r.name} repo={r} />)}
            </div>
          </section>

          <Connect />

          <Toolkit />

          <section aria-labelledby="oss-code">
            <h2 id="oss-code" className="text-2xl font-semibold mb-2">Code you can read</h2>
            <p className="text-[#4d5f59] text-sm mb-6 max-w-2xl">Shipped products and client work with public code. These have no open-source licence, so ask before reusing them.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {PUBLIC_CODE.map((r) => <RepoCard key={r.name} repo={r} />)}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default OpenSourcePage;

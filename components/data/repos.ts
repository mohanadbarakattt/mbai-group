// Public repositories shown on /open-source. Descriptions come from each repo's
// README. Only list repos an anonymous visitor can open, and only set `license`
// when the repo has a LICENSE file: public code without one is not open source.

export type Repo = {
  name: string;
  repo: string;
  text: string;
  tags: string[];
  license?: string;
  thumbnail?: string;
  install?: string;
  link?: { href: string; label: string };
};

export const GITHUB_PROFILE = 'https://github.com/mohanadbarakattt';

export const OPEN_SOURCE: Repo[] = [
  {
    name: 'AutoClipper',
    repo: `${GITHUB_PROFILE}/autoclipper`,
    text: 'A self-hosted, $0/month stream clipper. It watches Twitch, Kick and YouTube, finds the moments chat went crazy for, and renders captioned 9:16 Shorts, Reels and TikToks on a posting schedule.',
    tags: ['Python', 'FFmpeg', 'Gemini'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/autoclipper.webp',
    install: 'git clone https://github.com/mohanadbarakattt/autoclipper',
    link: { href: '/clips', label: 'Watch its clips' },
  },
  {
    name: 'Raad & Spiky',
    repo: `${GITHUB_PROFILE}/raad-and-spiky`,
    text: 'Two dogs that live on your Windows desktop and work as AI agents. They answer questions, look at your screen when you ask and do tasks, and they check with you before anything risky. Runs on your own Claude Code login.',
    tags: ['Electron', 'Claude Agent SDK', 'Windows'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/raadspiky.webp',
    install: 'git clone https://github.com/mohanadbarakattt/raad-and-spiky',
  },
  {
    name: 'Claude HQ',
    repo: `${GITHUB_PROFILE}/claude-hq`,
    text: 'Mission control for Claude Code: a live usage dashboard for rate-limit windows, search across every past session, briefings for new sessions, and a cheap-model agent trio. Python standard library only, no telemetry.',
    tags: ['Python', 'Claude Code', 'CLI'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/claudehq.webp',
    install: 'git clone https://github.com/mohanadbarakattt/claude-hq',
  },
  {
    name: 'Grok HQ',
    repo: `${GITHUB_PROFILE}/grok-hq`,
    text: 'The Grok / xAI counterpart to Claude HQ: a Python CLI and local dashboard for usage logs, session search, digests and briefings. Your data stays on your machine.',
    tags: ['Python', 'Grok', 'CLI'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/grokhq.webp',
    install: 'git clone https://github.com/mohanadbarakattt/grok-hq',
  },
];

export const PUBLIC_CODE: Repo[] = [
  {
    name: 'ApexOne Knowledge Assistant',
    repo: `${GITHUB_PROFILE}/apexone-knowledge-assistant`,
    text: 'A CPU-only employee knowledge assistant built for a hiring assessment. It checks permission before it searches, verifies every claim and citation, and declines when it cannot support an answer.',
    tags: ['Python', 'RAG', 'Evals'],
  },
  {
    name: 'AutoLeadss',
    repo: `${GITHUB_PROFILE}/autoleadss`,
    text: 'Membership systems for repeat-service businesses: bilingual storefront, online packages, customer QR passes, a staff scanner and an owner dashboard.',
    tags: ['React', 'TypeScript', 'Memberships'],
    link: { href: 'https://autoleadss.com', label: 'Live site' },
  },
  {
    name: 'Lash Cartel Store',
    repo: `${GITHUB_PROFILE}/lashcartel-store`,
    text: 'The online store AutoLeadss built for Lash Cartel Cosmetics, with Stripe checkout.',
    tags: ['HTML', 'Stripe', 'Client work'],
    link: { href: 'https://www.lashcartelcosmetics.com', label: 'Live site' },
  },
  {
    name: 'MB AI Group',
    repo: `${GITHUB_PROFILE}/mbai-group`,
    text: 'The code for this website, including the interactive demos and the clip portfolio.',
    tags: ['React', 'Vite', 'TypeScript'],
  },
];

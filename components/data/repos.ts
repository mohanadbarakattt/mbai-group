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
    name: 'AI Pet Creator',
    repo: `${GITHUB_PROFILE}/ai-pet-creator`,
    text: 'Make your own AI pet for your Windows desktop. Choose the animal, look, name and personality when you install it. It answers questions, sees your screen when you ask and does tasks, and it checks with you before anything risky. Runs on your own Claude Code login.',
    tags: ['Electron', 'Claude Agent SDK', 'Windows'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/petcreator.webp',
    install: 'git clone https://github.com/mohanadbarakattt/ai-pet-creator',
  },
  {
    name: 'Video Engine',
    repo: `${GITHUB_PROFILE}/video-engine`,
    text: 'Let an AI edit your videos by changing one file. It cuts pauses, cuts to the beat, and adds captions, colour looks, transitions, sound effects and music, all on your own computer.',
    tags: ['Python', 'FFmpeg', 'AI skills'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/videoengine.webp',
    install: 'git clone https://github.com/mohanadbarakattt/video-engine',
    link: { href: '#kit-video-engine', label: 'What it can do' },
  },
  {
    name: 'AI Kits',
    repo: `${GITHUB_PROFILE}/ai-kits`,
    text: 'Kits that teach an AI a whole job: building a website, running marketing, finding customers or working out how something was made. For Claude Code, or as one file for ChatGPT, Gemini and others.',
    tags: ['Claude Code', 'ChatGPT', 'Gemini'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/aikits.webp',
    install: '/plugin marketplace add mohanadbarakattt/ai-kits',
    link: { href: '#toolkit', label: 'See each kit' },
  },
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
    thumbnail: '/thumbnails/cards/apexone.webp',
  },
  {
    name: 'AutoLeadss',
    repo: `${GITHUB_PROFILE}/autoleadss`,
    text: 'Membership systems for repeat-service businesses: bilingual storefront, online packages, customer QR passes, a staff scanner and an owner dashboard.',
    tags: ['React', 'TypeScript', 'Memberships'],
    thumbnail: '/thumbnails/cards/autoleads.webp',
    link: { href: 'https://autoleadss.com', label: 'Live site' },
  },
  {
    name: 'Lash Cartel Store',
    repo: `${GITHUB_PROFILE}/lashcartel-store`,
    text: 'The online store AutoLeadss built for Lash Cartel Cosmetics, with Stripe checkout.',
    tags: ['HTML', 'Stripe', 'Client work'],
    thumbnail: '/thumbnails/cards/lashcartel.webp',
    link: { href: 'https://www.lashcartelcosmetics.com', label: 'Live site' },
  },
  {
    name: 'MB AI Group',
    repo: `${GITHUB_PROFILE}/mbai-group`,
    text: 'The code for this website, including the interactive demos and the clip portfolio.',
    tags: ['React', 'Vite', 'TypeScript'],
    thumbnail: '/thumbnails/cards/mbaigroup.webp',
  },
];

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
    text: 'A desktop pet you design yourself. It answers questions, sees your screen when you ask and asks before anything risky.',
    tags: ['Electron', 'Claude Agent SDK', 'Windows'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/petcreator.webp',
    install: 'git clone https://github.com/mohanadbarakattt/ai-pet-creator',
  },
  {
    name: 'Video Engine',
    repo: `${GITHUB_PROFILE}/video-engine`,
    text: 'An AI cuts your video, adds captions, music, looks and sounds. All on your own computer.',
    tags: ['Python', 'FFmpeg', 'AI skills'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/videoengine.webp',
    install: 'git clone https://github.com/mohanadbarakattt/video-engine',
    link: { href: '#kit-video-engine', label: 'What it can do' },
  },
  {
    name: 'AI Kits',
    repo: `${GITHUB_PROFILE}/ai-kits`,
    text: 'Teach an AI a whole job: a website, marketing, sales or video. For Claude Code, ChatGPT and Gemini.',
    tags: ['Claude Code', 'ChatGPT', 'Gemini'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/aikits.webp',
    install: '/plugin marketplace add mohanadbarakattt/ai-kits',
    link: { href: '#toolkit', label: 'See each kit' },
  },
  {
    name: 'SEO and GEO skill',
    repo: `${GITHUB_PROFILE}/seo-geo-skill`,
    text: 'Finds what people search for, and what hides your site from Google and AI answers. No account or key needed.',
    tags: ['AI skill', 'Python', 'SEO'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/kit-seo.webp',
    install: 'npx skills add mohanadbarakattt/seo-geo-skill',
    link: { href: '#kit-seo', label: 'What it can do' },
  },
  {
    name: 'AutoClipper',
    repo: `${GITHUB_PROFILE}/autoclipper`,
    text: 'Watches Twitch, Kick and YouTube, finds the best moments and makes captioned vertical clips. Free to run.',
    tags: ['Python', 'FFmpeg', 'Gemini'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/autoclipper.webp',
    install: 'git clone https://github.com/mohanadbarakattt/autoclipper',
    link: { href: '/clips', label: 'Watch its clips' },
  },
  {
    name: 'Claude HQ',
    repo: `${GITHUB_PROFILE}/claude-hq`,
    text: 'See your Claude Code limits, search every past session and brief new ones. No tracking.',
    tags: ['Python', 'Claude Code', 'CLI'],
    license: 'MIT',
    thumbnail: '/thumbnails/cards/claudehq.webp',
    install: 'git clone https://github.com/mohanadbarakattt/claude-hq',
  },
  {
    name: 'Grok HQ',
    repo: `${GITHUB_PROFILE}/grok-hq`,
    text: 'The same for Grok: usage, search and briefings. Your data stays with you.',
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
    text: 'Answers staff questions from company files, checks who may see what, and says so when it does not know.',
    tags: ['Python', 'RAG', 'Evals'],
    thumbnail: '/thumbnails/cards/apexone.webp',
  },
  {
    name: 'AutoLeadss',
    repo: `${GITHUB_PROFILE}/autoleadss`,
    text: 'Bilingual shop, packages, QR passes and a dashboard for businesses with repeat customers.',
    tags: ['React', 'TypeScript', 'Memberships'],
    thumbnail: '/thumbnails/cards/autoleads.webp',
    link: { href: 'https://autoleadss.com', label: 'Live site' },
  },
  {
    name: 'Lash Cartel Store',
    repo: `${GITHUB_PROFILE}/lashcartel-store`,
    text: 'An online cosmetics store with Stripe checkout.',
    tags: ['HTML', 'Stripe', 'Client work'],
    thumbnail: '/thumbnails/cards/lashcartel.webp',
    link: { href: 'https://www.lashcartelcosmetics.com', label: 'Live site' },
  },
  {
    name: 'MB AI Group',
    repo: `${GITHUB_PROFILE}/mbai-group`,
    text: 'The code for this website.',
    tags: ['React', 'Vite', 'TypeScript'],
    thumbnail: '/thumbnails/cards/mbaigroup.webp',
  },
];

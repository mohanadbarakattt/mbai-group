// Clips rendered end-to-end by AutoClipper (github.com/mohanadbarakattt/autoclipper)
// from public livestreams. Source files live in Google Drive (My Drive/AutoClipper);
// the copies in /public/clips are 720p web re-encodes of those files.
//
// Titles, captions and scores are copied from each clip's caption .txt file that
// AutoClipper writes next to the video. After editing this list run
// `node scripts/clips-json.mjs`: it rebuilds /public/clips.json, the machine-readable
// version other agents (e.g. Grok Bot) link to.

export type Clip = {
  id: string;
  title: string;
  streamer: string;
  caption: string;
  tags: string[];
  /** AutoClipper's own viral score (0–10). Missing when no score was written with the clip. */
  score?: number;
  durationSec: number;
  video: string;
  poster: string;
  game: string;
  /** Day the clip was added to this site (YYYY-MM-DD). */
  added: string;
};

export const CLIPS: Clip[] = [
  {
    id: 'clip-10',
    title: 'Jynxzi gets instantly destroyed by a train in GTA 6',
    streamer: 'jynxzi',
    caption: 'Jynxzi jinxed himself so fast it had to be scripted. Classic streamer moment right here.',
    tags: ['#gta6', '#jynxzi', '#gaming', '#funny', '#streamermoments'],
    score: 9.2,
    durationSec: 29,
    video: '/clips/clip-10.mp4',
    poster: '/clips/clip-10.jpg',
    game: 'GTA 6',
    added: '2026-12-24',
  },
  {
    id: 'clip-7',
    title: 'GTA 6 | زاك يمدح سيارته وينصدم',
    streamer: 'zackponch',
    caption: 'ما لحق يتهنى بالسيارة بعد ما مدحها! وش رأيكم في حوادث قراند 6؟',
    tags: ['#GTA6', '#زاك'],
    score: 8.5,
    durationSec: 26,
    video: '/clips/clip-7.mp4',
    poster: '/clips/clip-7.jpg',
    game: 'GTA 6',
    added: '2026-12-05',
  },
  {
    id: 'clip-8',
    title: 'GTA 6 | زاك يستأجر سيارة وحراس الأمن يطردونه!',
    streamer: 'zackponch',
    caption: 'دفع إيجار السيارة وفي النهاية نزلوه بالقوة! هل صار لك هذا الموقف قبل؟',
    tags: ['#GTA6', '#زاك'],
    score: 8.5,
    durationSec: 58,
    video: '/clips/clip-8.mp4',
    poster: '/clips/clip-8.jpg',
    game: 'GTA 6',
    added: '2026-12-05',
  },
  {
    id: 'clip-1',
    title: "Kai Cenat's insane skyscraper parachute jump in GTA!",
    streamer: 'kaicenatlive',
    caption: 'Kai Cenat had the most cinematic reaction while parachuting over the city. You have to see how this ends!',
    tags: ['#kaicenat', '#gta6', '#gtav', '#gaming', '#streamermoments'],
    score: 8.5,
    durationSec: 26,
    video: '/clips/clip-1.mp4',
    poster: '/clips/clip-1.jpg',
    game: 'GTA 6',
    added: '2026-11-22',
  },
  {
    id: 'clip-3',
    title: 'Adin Ross panics trying to land a crop-duster in GTA!',
    streamer: 'adinross',
    caption: 'Adin Ross nearly loses his mind trying to land this plane. The ending is priceless!',
    tags: ['#gta6', '#adinross', '#gtavclips', '#gaming', '#funny'],
    score: 8.5,
    durationSec: 27,
    video: '/clips/clip-3.mp4',
    poster: '/clips/clip-3.jpg',
    game: 'GTA 6',
    added: '2026-11-22',
  },
  {
    id: 'clip-4',
    title: 'Adin Ross insults NPC wife and immediately regrets it',
    streamer: 'adinross',
    caption: 'Adin Ross could not handle how the NPC reacted to his insult. Pure chaos on stream!',
    tags: ['#gta6', '#adinross', '#gamingmoments', '#funny'],
    score: 8.5,
    durationSec: 18,
    video: '/clips/clip-4.mp4',
    poster: '/clips/clip-4.jpg',
    game: 'GTA 6',
    added: '2026-11-22',
  },
  {
    id: 'clip-11',
    title: 'Jynxzi panics during insane GTA police chase',
    streamer: 'jynxzi',
    caption: 'Jynxzi completely loses his mind trying to escape a brutal police blockade. Pure chaos!',
    tags: ['#gta', '#jynxzi', '#gaming', '#funny', '#gta6'],
    score: 8.5,
    durationSec: 18,
    video: '/clips/clip-11.mp4',
    poster: '/clips/clip-11.jpg',
    game: 'GTA 6',
    added: '2026-12-24',
  },
  {
    id: 'clip-14',
    title: 'DDG pulls off the craziest rooftop parkour jump in GTA 6!',
    streamer: 'ddg',
    caption: 'DDG barely clears this insane high-rise balcony gap in GTA 6 and the new phone UI is so clean.',
    tags: ['#gta6', '#gta6gameplay', '#ddg', '#parkour', '#gaming'],
    score: 8.5,
    durationSec: 29,
    video: '/clips/clip-14.mp4',
    poster: '/clips/clip-14.jpg',
    game: 'GTA 6',
    added: '2026-12-24',
  },
  {
    id: 'clip-9',
    title: 'GTA V RP | زاك يتفاجأ بهدية كبيرة من الفاميلي',
    streamer: 'zackponch',
    caption: 'تفاجأ بهدية تعبوا عليها لأيام! وش رأيك بوقفة الشباب مع بعض؟',
    tags: ['#قراند', '#GTA', '#زاك'],
    score: 8,
    durationSec: 55,
    video: '/clips/clip-9.mp4',
    poster: '/clips/clip-9.jpg',
    game: 'GTA V RP',
    added: '2026-12-05',
  },
  {
    id: 'clip-5',
    title: 'Adin Ross loses his mind during chaotic GTA driving session',
    streamer: 'adinross',
    caption: 'Watching Adin Ross try to drive in GTA is pure chaos. Bro could not catch a break.',
    tags: ['#gta6', '#adinross', '#gtavclips', '#funny', '#gaming'],
    score: 7.5,
    durationSec: 18,
    video: '/clips/clip-5.mp4',
    poster: '/clips/clip-5.jpg',
    game: 'GTA 6',
    added: '2026-11-22',
  },
  {
    id: 'clip-6',
    title: 'GTA 6 streamer beats up tow truck driver, then steals the truck',
    streamer: 'adinross',
    caption: 'Adin Ross picks a fight with a tow truck worker over nothing, knocks him out, and just drives off in the truck. Pure GTA 6 chaos.',
    tags: ['#gta6', '#adinross', '#gta6gameplay', '#gaming', '#funnymoments'],
    score: 7.5,
    durationSec: 20,
    video: '/clips/clip-6.mp4',
    poster: '/clips/clip-6.jpg',
    game: 'GTA 6',
    added: '2026-11-22',
  },
  {
    id: 'clip-17',
    title: 'GTA 6 Streamer Flips Car on Highway, Escapes, Then Hijacks a Cop SUV',
    streamer: 'kaicenatlive',
    caption: 'Kai Cenat rolls his car off a highway bridge, walks away from the wreck, and steals a police SUV mid-shootout. GTA 6 chaos is unmatched.',
    tags: ['#gta6', '#kaicenat', '#gaming', '#twitchclips', '#gtavi'],
    score: 7.5,
    durationSec: 36,
    video: '/clips/clip-17.mp4',
    poster: '/clips/clip-17.jpg',
    game: 'GTA 6',
    added: '2026-12-24',
  },
  {
    id: 'clip-19',
    title: 'GTA 6 Streamer Gets Attacked by Seagulls, Runs Into an Alligator',
    streamer: 'ddg',
    caption: 'ddg got jumped by GTA 6 seagulls, screamed, and sprinted straight into the water... right into an alligator. Nowhere was safe.',
    tags: ['#GTA6', '#GTAVI', '#ddg', '#streamerreactions', '#gamingfunny'],
    score: 7,
    durationSec: 29,
    video: '/clips/clip-19.mp4',
    poster: '/clips/clip-19.jpg',
    game: 'GTA 6',
    added: '2026-12-24',
  },
];

export const AUTOCLIPPER_REPO = 'https://github.com/mohanadbarakattt/autoclipper';

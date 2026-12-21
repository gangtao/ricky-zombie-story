// Timeline for "The Great Vent Escape" — season 13 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 127;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Great Vent Escape';
export const SUBTITLE = 'Locked in a Cage';
export const CHAPTERS = [
  [22.0, 'CHAPTER 1', 'Locked Up'],
  [51.6, 'CHAPTER 2', 'Into the Vents'],
  [65.8, 'CHAPTER 3', 'Fireballs and the Melt Ray'],
  [97.6, 'CHAPTER 4', 'The Way Out'],
];
export const T = { title: [3.8, 7.8],
  sneak: 14.4, cage: 17.3, land: 17.9, ride: 19.0, lift: 19.6, gone: 22.0,
  drop: 22.0, drop1: 22.5, off: 22.8, wake: 25.5, stand: 27.0, huddle: 32.4, team: 33.4,
  squeeze: 35.4, out: 36.4, post: 37.8, grab: 38.3, back: 38.6, atDoor: 39.9, click: 40.5, open: 41.3, queued: 43.8,
  spot: 43.4, opmGo: 43.8, poke: 45.0, pop: 45.3, boost: 46.4, opmJump: 50.6,
  crawl: 51.6, crawlEnd: 56.4, peek: 56.6, guards: 58.0, look: 63.0, lookEnd: 64.7,
  plan: 66.6, throws: [72.2, 73.0], booms: [73.8, 74.6], run: 75.8,
  creep: 79.4, blocked: 81.4, rayOut: 85.8, zaps: [88.25, 92.7, 93.9], melts: [88.7, 93.0, 94.2], clear: 95.8,
  dash: 96.8, kick: 101.3, exit: 101.6, portal: 104.9, portalBig: 105.8, through: 106.4,
  back2: 108.6, minIn: 108.8, huh: 112.6, home: 114.0, done: 116.6, end: 121.4 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.4 }, { id: 'v03', t: 14.0 },
  { id: 'v04', t: 23.2 }, { id: 'v05', t: 30.0 }, { id: 'v06', t: 35.2 }, { id: 'v07', t: 40.4 }, { id: 'v08', t: 46.0 },
  { id: 'v09', t: 52.2 }, { id: 'v10', t: 56.4 }, { id: 'v11', t: 62.0 },
  { id: 'v12', t: 66.2 }, { id: 'v13', t: 70.2 }, { id: 'v14', t: 75.8 }, { id: 'v15', t: 79.4 }, { id: 'v16', t: 84.4 }, { id: 'v17', t: 88.2 }, { id: 'v18', t: 92.6 },
  { id: 'v19', t: 98.2 }, { id: 'v20', t: 104.4 }, { id: 'v21', t: 108.8 }, { id: 'v22', t: 114.2 },
];

export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 14.0, 'sleep'], [14.0, 17.1, 'sneak'], [17.1, 19.4, 'cage'], [19.4, 22.0, 'lift'],
  [22.0, 29.6, 'wake'], [29.6, 35.0, 'team'], [35.0, 40.2, 'key'], [40.2, 46.0, 'door'], [46.0, 51.6, 'boost'],
  [51.6, 56.2, 'crawl'], [56.2, 62.0, 'peek'], [62.0, 66.0, 'tense'],
  [66.0, 70.0, 'plan'], [70.0, 75.6, 'fire'], [75.6, 79.2, 'guardsrun'], [79.2, 84.2, 'blocked'], [84.2, 88.0, 'ray'], [88.0, 97.6, 'melt'],
  [97.6, 101.2, 'go'], [101.2, 104.4, 'jump'], [104.4, 108.6, 'portal'], [108.6, 114.0, 'empty'], [114.0, T.end, 'home'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

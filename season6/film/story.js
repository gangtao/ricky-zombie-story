// Timeline for "Don't Splash!" — season 6 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 124;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = "Don't Splash!";
export const SUBTITLE = 'The Parkour Race & the Hacker Ban';
export const CHAPTERS = [
  [8.0, 'CHAPTER 1', 'The Parkour Race'],
  [37.0, 'CHAPTER 2', "Don't Splash: Level 1"],
  [63.4, 'CHAPTER 3', "Level 2: Iron Man's Hacker Powers"],
  [86.8, 'CHAPTER 4', 'Mr. Moo Moo & the Ban'],
  [105.0, 'CHAPTER 5', 'The Finish Line'],
];
export const T = { title: [3.8, 7.6],
  race: 14.5, buy: 14.0, board: 16.0, rise: 17.6, fly: 19.3, land: 22.6, pause: 23.4, web: 27.0, fling: 28.0, flung: 29.4, resume: 29.0, fall: [32.5, 33.0],
  l1: 37.0, wave0: 42.6, tele: 47.6, cross: 50.2, waves: [52.0, 55.0, 60.6], slip: 57.7, splashIn: 58.3, help: 58.8, pull: 59.7, pulled: 60.5,
  l2: 63.4, hop2: 69.0, code: 73.6, liftoff: 75.0, zip: 81.8, zipEnd: 84.8, mooIn: 88.6,
  scan: 92.0, q: 95.2, clear: 96.6, bang: 97.4, ban: 100.0, gone: 101.2,
  line: 105.4, cross2: 107.4, relax: 110.6, end: 118.0 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.4 }, { id: 'v03', t: 13.4 }, { id: 'v04', t: 19.3 }, { id: 'v05', t: 23.6 }, { id: 'v06', t: 26.8 }, { id: 'v07', t: 32.4 },
  { id: 'v08', t: 37.4 }, { id: 'v09', t: 41.6 }, { id: 'v10', t: 47.2 }, { id: 'v11', t: 50.0 }, { id: 'v12', t: 53.8 }, { id: 'v13', t: 57.5 },
  { id: 'v14', t: 63.8 }, { id: 'v15', t: 68.7 }, { id: 'v16', t: 73.4 }, { id: 'v17', t: 78.0 }, { id: 'v18', t: 81.5 },
  { id: 'v19', t: 87.2 }, { id: 'v20', t: 91.7 }, { id: 'v21', t: 95.2 }, { id: 'v22', t: 99.7 },
  { id: 'v23', t: 105.4 }, { id: 'v24', t: 110.5 }, { id: 'v25', t: 116.4 },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 13.3, 'start'], [13.3, 19.2, 'carpet'], [19.2, 23.5, 'soar'], [23.5, 26.7, 'unfair'], [26.7, 29.8, 'web'], [29.8, 32.3, 'hop'], [32.3, 37.0, 'fall'],
  [37.0, 41.5, 'pool'], [41.5, 47.1, 'wave'], [47.1, 49.9, 'tele'], [49.9, 53.7, 'cross'], [53.7, 57.4, 'first'], [57.4, 62.9, 'help'],
  [62.9, 68.6, 'l2'], [68.6, 73.3, 'edge'], [73.3, 77.9, 'code'], [77.9, 81.4, 'slow'], [81.4, 86.6, 'zip'],
  [86.6, 91.6, 'moo'], [91.6, 95.1, 'scan'], [95.1, 99.6, 'who'], [99.6, 104.8, 'ban'],
  [104.8, 110.4, 'together'], [110.4, T.end, 'relax'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

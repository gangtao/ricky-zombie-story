// Timeline for "The Portal Adventure" — season 12 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 136;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Portal Adventure';
export const SUBTITLE = 'Speed Run for Pets';
export const CHAPTERS = [
  [18.6, 'CHAPTER 1', 'Through the Portal'],
  [46.8, 'CHAPTER 2', 'Blocky Trouble'],
  [69.0, 'CHAPTER 3', 'Speed Run for Pets'],
  [93.4, 'CHAPTER 4', 'The Big Race'],
];
export const T = { title: [3.8, 7.6], idea: 12.6,
  shield: 21.0, stretch: 22.4, shoes: 24.0, wiggle: 25.6,
  portal: 28.6, portalBig: 30.2, count: [31.6, 32.2, 32.8], jump: 33.1,
  tunnel: 33.8, land: 40.2, landEnd: 42.0,
  bots: 48.0, botsStop: 51.2, hits: [54.2, 56.2, 57.8, 59.8],
  list: 62.4, found: 67.2, listEnd: 69.0,
  pets: 71.0, run: 73.0, ownersGrind: 77.4, speed: 80.0, tele: 81.8,
  ups: [85.0, 85.8, 86.6, 87.4], maxed: 90.4,
  rivals: 94.4, ready: 97.9, set: 98.7, go: 99.4, tele1: 100.6, finish: 103.4, win: 107.2,
  home: 111.4, ball: 118.4, sky: 123.8, end: 129.6 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.2 },
  { id: 'v03', t: 19.0 }, { id: 'v04', t: 27.6 }, { id: 'v05', t: 31.4 }, { id: 'v06', t: 34.4 }, { id: 'v07', t: 39.8 },
  { id: 'v08', t: 47.2 }, { id: 'v09', t: 53.0 }, { id: 'v10', t: 62.0 }, { id: 'v11', t: 65.6 },
  { id: 'v12', t: 69.6 }, { id: 'v13', t: 77.2 }, { id: 'v14', t: 83.4 }, { id: 'v15', t: 88.8 },
  { id: 'v16', t: 94.0 }, { id: 'v17', t: 97.8 }, { id: 'v18', t: 100.2 }, { id: 'v19', t: 106.2 },
  { id: 'v20', t: 112.0 }, { id: 'v21', t: 117.8 }, { id: 'v22', t: 123.8 },
];

export const SHOTS = [
  [0, 8.2, 'open'], [8.2, 18.6, 'idea'],
  [18.6, 27.4, 'gear'], [27.4, 31.2, 'portal'], [31.2, 33.8, 'jump'], [33.8, 39.6, 'tunnel'], [39.6, 46.8, 'land'],
  [46.8, 52.8, 'bots'], [52.8, 61.6, 'fight'], [61.6, 69.0, 'games'],
  [69.0, 76.9, 'pets'], [76.9, 83.1, 'owners'], [83.1, 88.5, 'levelup'], [88.5, 93.4, 'powerful'],
  [93.4, 97.4, 'rivals'], [97.4, 100.0, 'ready'], [100.0, 103.8, 'race'], [103.8, 106.0, 'finish'], [106.0, 111.4, 'won'],
  [111.4, 117.6, 'chill'], [117.6, 123.6, 'catch'], [123.6, T.end, 'sky'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

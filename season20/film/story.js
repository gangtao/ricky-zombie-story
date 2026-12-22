// Timeline for "Dark Fusion" — season 20 of a story by Ricky, age 8.
export const DUR = 132;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'Dark Fusion';
export const SUBTITLE = 'The Three Mayors Save the Galaxy';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'The Three Mayors'],
  [40.2, 'CHAPTER 2', 'Snaky vs. Two Hulkbusters'],
  [57.6, 'CHAPTER 3', 'Beams and Dark Fusion'],
  [89.6, 'CHAPTER 4', 'The Final Mayor Hammer'],
];
export const T = { title: [3.8, 7.6],
  alarm: 20.4, landA: 24.4, landB: 25.7, come: 33.8,
  bite: [42.2, 43.9], fast: [45.4, 50.6], swings: [46.4, 47.7, 49.0], march: [51.4, 55.2], slam: 55.9,
  fire: 58.8, back: 60.4, clash: 63.2, burst: 67.5,
  dark: 68.4, spin: 70.4, fuse: 72.6, crack: [79.2, 82.4],
  raise: 90.4, merge: 92.6, giant: 93.2, wrap: [95.6, 97.8], leap: 100.0, hit: 104.3,
  close: [108.0, 110.6], drop: 105.2, ban: 113.6, gone: 114.3, cheer: 116.4, end: 124.4 };
export const VO = [
  { id: 'v01', t: 0.6 },
  { id: 'v02', t: 9.0 },
  { id: 'v03', t: 14.8 },
  { id: 'v04', t: 20.6 },
  { id: 'v05', t: 28.2 },
  { id: 'v06', t: 33.9 },
  { id: 'v07', t: 40.7 },
  { id: 'v08', t: 45.7 },
  { id: 'v09', t: 50.8 },
  { id: 'v10', t: 58.0 },
  { id: 'v11', t: 63.0 },
  { id: 'v12', t: 68.2 },
  { id: 'v13', t: 73.0 },
  { id: 'v14', t: 78.2 },
  { id: 'v15', t: 84.9 },
  { id: 'v16', t: 90.0 },
  { id: 'v17', t: 95.2 },
  { id: 'v18', t: 99.9 },
  { id: 'v19', t: 104.1 },
  { id: 'v20', t: 107.4 },
  { id: 'v21', t: 112.4 },
  { id: 'v22', t: 116.6 },
];
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 14.6, 'deck'], [14.6, 20.4, 'three'], [20.4, 23.4, 'alarm'], [23.4, 28.0, 'land'],
  [28.0, 33.6, 'plan'], [33.6, 40.2, 'come'],
  [40.2, 45.2, 'snaky'], [45.2, 50.6, 'fast'], [50.6, 57.6, 'armor'],
  [57.6, 63.0, 'beams'], [63.0, 68.0, 'clash'], [68.0, 72.6, 'dark'], [72.6, 78.0, 'giant'], [78.0, 84.6, 'crack'], [84.6, 89.6, 'hold'],
  [89.6, 95.0, 'join'], [95.0, 99.6, 'wrap'], [99.6, 103.7, 'leap'], [103.7, 107.2, 'hit'],
  [107.2, 112.2, 'close'], [112.2, 116.4, 'ban'], [116.4, T.end, 'peace'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

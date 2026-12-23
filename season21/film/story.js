// Timeline for "The Great Server Tour" — season 21 of a story by Ricky, age 8.
export const DUR = 128;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Great Server Tour';
export const SUBTITLE = 'The Kindest Mayor';
export const CHAPTERS = [
  [15.6, 'CHAPTER 1', 'The Miner Server'],
  [31.2, 'CHAPTER 2', 'The Pet Server'],
  [44.0, 'CHAPTER 3', 'The Cool Server'],
  [72.0, 'CHAPTER 4', 'The Kindest Mayor'],
  [96.6, 'CHAPTER 5', 'The Normal Server'],
];
export const PLACES = [[0, 'day'], [15.6, 'mine'], [31.2, 'pets'], [44.0, 'cool'], [72.0, 'night'], [96.6, 'normal'], [109.8, 'night']];
export const T = { title: [3.8, 7.6], portal: 10.8, go: [12.6, 14.9],
  hop: [28.6, 30.8], pet: 38.6, leaveP: 43.0, car: [51.4, 54.6], glasses: 55.9, spot: 59.6, raise: 63.0, bonk: 65.0, gone: 65.9, cheer1: 68.0,
  fire: 79.3, scarf: 81.8, others: 85.6, mine: 87.6, kind: 93.8, wave: 106.2, goN: [107.6, 109.5], back: [110.0, 111.4], fin: 114.4, end: 121.0 };
export const VO = [
  { id: 'v01', t: 0.6 },
  { id: 'v02', t: 9.0 },
  { id: 'v03', t: 16.2 },
  { id: 'v04', t: 21.2 },
  { id: 'v05', t: 26.5 },
  { id: 'v06', t: 31.8 },
  { id: 'v07', t: 37.1 },
  { id: 'v08', t: 44.6 },
  { id: 'v09', t: 51.3 },
  { id: 'v10', t: 58.7 },
  { id: 'v11', t: 62.7 },
  { id: 'v12', t: 68.0 },
  { id: 'v13', t: 72.6 },
  { id: 'v14', t: 77.8 },
  { id: 'v15', t: 84.8 },
  { id: 'v16', t: 90.1 },
  { id: 'v17', t: 97.1 },
  { id: 'v18', t: 105.0 },
  { id: 'v19', t: 110.3 },
  { id: 'v20', t: 114.6 },
];
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 12.2, 'start'], [12.2, 15.6, 'portal'],
  [15.6, 21.0, 'mineA'], [21.0, 26.2, 'mineB'], [26.2, 31.2, 'mineC'], [31.2, 36.8, 'petA'], [36.8, 44.0, 'petB'],
  [44.0, 51.0, 'coolA'], [51.0, 58.2, 'coolB'], [58.2, 62.4, 'hide'], [62.4, 67.8, 'ban'], [67.8, 72.0, 'coolC'],
  [72.0, 77.6, 'snow'], [77.6, 84.6, 'fire'], [84.6, 90.0, 'prize'], [90.0, 96.6, 'kind'],
  [96.6, 104.8, 'normA'], [104.8, 109.8, 'normB'], [109.8, 114.2, 'home'], [114.2, T.end, 'fin'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const placeAt = t => PLACES.filter(p => t >= p[0]).pop()[1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

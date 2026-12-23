// Timeline for "The Double Ban Hammer" — season 22 of a story by Ricky, age 8.
export const DUR = 120;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Double Ban Hammer';
export const SUBTITLE = "The Mayor's Birthday";
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'The Tiny Server'],
  [26.4, 'CHAPTER 2', 'Defend the Server!'],
  [48.4, 'CHAPTER 3', 'The Final Threat'],
  [74.6, 'CHAPTER 4', 'The Ultimate Victory Party'],
];
export const PLACES = [[0, 'day'], [26.4, 'storm'], [72.4, 'day'], [74.6, 'night']];
export const T = { title: [3.8, 7.6], names: [15.9, 17.0, 18.0], bday: 23.2, alarm: 26.8, chill: 32.6,
  hack: 36.0, hbonk: [38.1, 38.8, 39.4], bots: 40.8, bbonk: [43.2, 43.8, 44.4, 45.3, 45.9], win: 46.6,
  cap: 49.6, shield: [54.8, 58.4], bounce: [55.4, 56.0, 56.6, 57.2, 57.8], pick: [60.1, 62.3], throwT: 67.0, hit: 68.2, ban: 70.9, cheer: 72.4,
  cake: 88.3, blow: 91.8, fuse: 94.4, boom: 96.75, movie: 99.6, fin: 106.6, end: 113.5 };
export const VO = [
  { id: 'v01', t: 0.6 },
  { id: 'v02', t: 9.0 },
  { id: 'v03', t: 15.4 },
  { id: 'v04', t: 21.2 },
  { id: 'v05', t: 27.2 },
  { id: 'v06', t: 32.0 },
  { id: 'v07', t: 36.6 },
  { id: 'v08', t: 41.0 },
  { id: 'v09', t: 49.4 },
  { id: 'v10', t: 54.2 },
  { id: 'v11', t: 58.8 },
  { id: 'v12', t: 63.9 },
  { id: 'v13', t: 68.9 },
  { id: 'v14', t: 75.6 },
  { id: 'v15', t: 81.2 },
  { id: 'v16', t: 88.0 },
  { id: 'v17', t: 93.4 },
  { id: 'v18', t: 99.2 },
  { id: 'v19', t: 107.0 },
];
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 15.0, 'tiny'], [15.0, 20.9, 'three'], [20.9, 26.4, 'bday'],
  [26.4, 31.7, 'alarm'], [31.7, 35.8, 'chill'], [35.8, 40.6, 'hackers'], [40.6, 44.9, 'robots'], [44.9, 48.4, 'spin'],
  [48.4, 54.0, 'cap'], [54.0, 58.6, 'shield'], [58.6, 63.6, 'pick'], [63.6, 67.0, 'aim'], [67.0, 70.6, 'hit'], [70.6, 72.4, 'banned'], [72.4, 74.6, 'saved'],
  [74.6, 80.9, 'party'], [80.9, 84.1, 'hot'], [84.1, 87.7, 'cold'], [87.7, 93.0, 'cake'], [93.0, 98.6, 'cannon'],
  [98.6, 103.0, 'movA'], [103.0, 106.6, 'movB'], [106.6, T.end, 'fin'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const placeAt = t => PLACES.filter(p => t >= p[0]).pop()[1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

// Timeline for "The Server Challenge" — season 16 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 164;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Server Challenge';
export const SUBTITLE = 'And the Three Mayor Tower';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', "Mayor Ricky's Challenge"],
  [56.6, 'CHAPTER 2', 'Round One'],
  [121.2, 'CHAPTER 3', 'Everyone at Once'],
  [139.2, 'CHAPTER 4', 'The Three Mayor Tower'],
];
// matches: L/R team, open = box opens, out = losers fly off, home = winners hop back in the box.
// R0 = a team that comes out of the right box first and is banned (the hackers).
// all = the big final: four teams, two from each box.
export const MATCHES = [
  { L: 'imb', R: null, open: 31.4, openR: 999, out: 999, home: 999 },
  { L: 'central', R: 'hero', open: 57.0, openR: 57.4, out: 66.6, home: 69.4 },
  { L: 'villager', R: 'dragon', R0: 'hack', open: 72.2, openR0: 72.6, openR: 86.2, out: 90.8, home: 93.0 },
  { L: 'robot', R: 'water', open: 95.6, openR: 96.0, out: 101.0, home: 103.6 },
  { L: 'fusion', R: 'creation', open: 106.0, openR: 106.4, out: 116.4, home: 118.6 },
  { all: ['central', 'water', 'dragon', 'fusion'], open: 121.6, openR: 121.6, out: 131.0, home: 999 },
];
export const WIN = { 'central|hero': 'central', 'villager|dragon': 'dragon', 'robot|water': 'water', 'fusion|creation': 'fusion', final: 'central' };
export const T = { title: [3.8, 7.6],
  relax: 9.0, banner: 15.4, wave: 20.0, boxes: [27.2, 28.0],
  raise1: 36.4, ban1: 38.4,
  sadEnd: 50.6, joinIn: 51.2,
  m1: { shoot: 62.2, kick: 63.0, shoot2: 63.8, swordAt: 64.4, shoot3: 65.2 },
  reveal: 78.4, raise2: 82.4, ban2: 83.4,
  m2: { fire: 88.0, fire2: 88.8, fork: 89.4, fire3: 90.0 },
  m3: { splash: [98.4, 98.9, 99.4, 99.9], fizz: 100.2 },
  fuse: 112.6, fuseRun: 115.0,
  brawl: 126.0, beam: 131.4, won: 131.4,
  up: 134.4, upEnd: 135.6, hat: 136.6,
  build: [139.8, 143.8], meet: 144.2, plan: 145.0, cont: 155.4,
  end: 158.0 };
// brackets: [show from, to, results known]
export const BRACKET = [[53.8, 56.4, 0], [69.6, 71.8, 1], [93.2, 95.2, 2], [103.8, 105.8, 3], [118.8, 121.0, 4], [131.8, 133.9, 5]];

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 9.0 }, { id: 'v03', t: 15.4 }, { id: 'v04', t: 19.8 }, { id: 'v05', t: 26.0 },
  { id: 'v06', t: 31.6 }, { id: 'v07', t: 36.0 }, { id: 'v08', t: 42.4 }, { id: 'v09', t: 48.6 },
  { id: 'v10', t: 57.2 }, { id: 'v11', t: 62.0 },
  { id: 'v12', t: 72.4 }, { id: 'v13', t: 76.6 }, { id: 'v14', t: 82.4 }, { id: 'v15', t: 86.4 },
  { id: 'v16', t: 95.8 },
  { id: 'v17', t: 106.2 }, { id: 'v18', t: 111.2 },
  { id: 'v19', t: 121.8 }, { id: 'v20', t: 126.0 }, { id: 'v21', t: 134.0 },
  { id: 'v22', t: 139.6 }, { id: 'v23', t: 144.4 }, { id: 'v24', t: 150.8 },
];

export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 15.2, 'balcony'], [15.2, 19.6, 'banner'], [19.6, 26.0, 'arena'], [26.0, 31.0, 'boxes'],
  [31.0, 35.8, 'imb'], [35.8, 38.2, 'hammerUp'], [38.2, 42.2, 'banImb'],
  [42.2, 48.4, 'sad'], [48.4, 53.6, 'join'], [53.6, 56.6, 'ringHigh'],
  [56.6, 61.8, 'm1wide'], [61.8, 64.2, 'm1a'], [64.2, 66.6, 'm1b'], [66.6, 69.6, 'm1c'], [69.6, 72.0, 'ringHigh'],
  [72.0, 76.4, 'm2wide'], [76.4, 82.2, 'hack'], [82.2, 86.0, 'banHack'], [86.0, 88.6, 'm2wide'], [88.6, 93.2, 'm2fire'], [93.2, 95.4, 'ringHigh'],
  [95.4, 98.2, 'm3wide'], [98.2, 101.0, 'splash'], [101.0, 103.8, 'fizz'], [103.8, 106.0, 'ringHigh'],
  [106.0, 111.0, 'm4wide'], [111.0, 115.0, 'fuse'], [115.0, 118.8, 'fuseRun'], [118.8, 121.2, 'ringHigh'],
  [121.2, 125.8, 'finalWide'], [125.8, 128.6, 'brawlA'], [128.6, 131.2, 'brawlB'], [131.2, 134.2, 'cheer'],
  [134.2, 139.2, 'threeMayors'],
  [139.2, 144.2, 'build'], [144.2, 150.6, 'plan'], [150.6, T.end, 'towerEnd'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

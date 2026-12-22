// Timeline for "The Great Cage Escape" — season 15 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 114;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Great Cage Escape';
export const SUBTITLE = 'Kidnapped by Batman and Iron Man';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'Kidnapped Again'],
  [34.4, 'CHAPTER 2', 'Through the Walls'],
  [57.0, 'CHAPTER 3', 'Caught!'],
  [84.8, 'CHAPTER 4', 'Home to the Nether Fortress'],
];
export const T = { title: [3.8, 7.6],
  power: 9.6, powerEnd: 12.2, toBed: 12.4, inBed: 14.0,
  sneak: 15.4, drop: 17.0, lift: 20.2, flyOff: 21.2, gone: 24.2,
  fac: 24.4, wake: 25.6, stand: 26.6, tryP: 28.2, proof: 29.6, look: 31.4,
  idea: 36.4, walk: 39.6, walkEnd: 42.0, coil: 43.6, push: 46.0, crack: 47.0,
  frees: [49.6, 50.4, 51.2, 52.0], climb: 52.8, climbK: .55,
  crawl: 57.4, clang: 60.6, fall: 61.2, landed: 62.2,
  villains: 62.6, villainsIn: 64.6, hammer: 66.0, bonks: [67.4, 68.6],
  robots: 71.4, robotsIn: 73.4, proofBonk: 73.6,
  fight: [75.0, 75.6, 76.2, 76.8, 77.4], rayUp: 78.2, ray: 79.3, rayEnd: 82.4, melt: 79.8, meltEnd: 82.4, cheer: 82.8,
  home: 84.8, bag: 90.0, fortress: 95.6, yawn: 99.0,
  banned: 101.0, end: 107.4 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 9.0 }, { id: 'v03', t: 15.2 }, { id: 'v04', t: 19.0 },
  { id: 'v05', t: 25.0 }, { id: 'v06', t: 31.4 },
  { id: 'v07', t: 34.8 }, { id: 'v08', t: 39.2 }, { id: 'v09', t: 43.2 }, { id: 'v10', t: 49.2 }, { id: 'v11', t: 52.6 },
  { id: 'v12', t: 57.4 }, { id: 'v13', t: 62.6 }, { id: 'v14', t: 65.8 }, { id: 'v15', t: 71.4 }, { id: 'v16', t: 74.8 }, { id: 'v17', t: 79.4 },
  { id: 'v18', t: 85.2 }, { id: 'v19', t: 90.0 }, { id: 'v20', t: 95.6 }, { id: 'v21', t: 101.2 },
];

export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 12.4, 'power'], [12.4, 15.2, 'beds'], [15.2, 19.0, 'sneak'], [19.0, 24.4, 'lift'],
  [24.4, 28.0, 'wake'], [28.0, 31.4, 'tryP'], [31.4, 34.4, 'cages'],
  [34.4, 39.2, 'idea'], [39.2, 42.8, 'walk'], [42.8, 49.0, 'squeeze'], [49.0, 52.6, 'frees'], [52.6, 57.0, 'climb'],
  [57.0, 60.4, 'crawl'], [60.4, 62.4, 'clang'], [62.4, 65.6, 'villains'], [65.6, 71.2, 'bonk'], [71.2, 74.6, 'robots'],
  [74.6, 78.0, 'fight'], [78.0, 83.0, 'ray'], [83.0, 84.8, 'cheer'],
  [84.8, 89.8, 'homeWide'], [89.8, 95.4, 'bag'], [95.4, 100.8, 'fortress'], [100.8, T.end, 'banned'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

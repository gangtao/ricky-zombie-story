// Timeline for "Iron Man's Revenge" — season 11 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 166;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = "Iron Man's Revenge";
export const SUBTITLE = 'The Hulkbuster Battle';
export const CHAPTERS = [
  [17.1, 'CHAPTER 1', 'The Fake Iron Man'],
  [46.7, 'CHAPTER 2', 'The Hulkbuster Army'],
  [82.6, 'CHAPTER 3', 'Ban Failed!'],
  [105.1, 'CHAPTER 4', 'The Super Beam'],
];
export const T = { title: [3.8, 7.6],
  ironIn: 12.4, ironLand: 14.2,
  swing: 17.8, swingEnd: 19.0, web: 19.6, wrap: 20.2, crash: 22.4,
  gokuUp: 25.8, blast: 27.6, blastEnd: 28.8, getUp: 31.4,
  opmIn: 35.2, opmLand: 36.2, punch: 39.6, minionStamp: 42.4,
  hulkIn: 48.4, hulkLand: 49.6, minIn: 50.6,
  snakyGo: 56.4, wrapH: 58.2, stun: 60.6, stunEnd: 62.6,
  kicks: [64.2, 65.0, 65.8, 66.6], ban1: 69.0, zap: 70.8, block: 73.4, lastPunch: 78.4,
  attack: 83.6, attackEnd: 86.6, fireBack: 89.2, snakyHit: 90.0, snakyBack: 91.6, snakyHit2: 92.2,
  banTry: 95.4, banFail: 97.4, hurt: 101.4,
  gather: 106.0, mega: 110.6, megaEnd: 119.4, melt: 114.8, meltEnd: 117.6, breakdown: 119.4,
  powerUp: 124.6, powered: 126.2, beamDark: 130.2, beamDarkEnd: 135.2, tooStrong: 133.4,
  meltSnaky: 136.6, snakyWrap: 140.4, wrapped: 141.6, loop: 144.2, shut: 147.8,
  unwrap: 152.6, cheer: 154.2, end: 160.4 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.2 },
  { id: 'v03', t: 17.5 }, { id: 'v04', t: 22.2 }, { id: 'v05', t: 25.5 }, { id: 'v06', t: 31.2 }, { id: 'v07', t: 34.5 }, { id: 'v08', t: 38.7 },
  { id: 'v09', t: 47.1 }, { id: 'v10', t: 55.8 }, { id: 'v11', t: 62.7 }, { id: 'v12', t: 68.2 }, { id: 'v13', t: 76.1 },
  { id: 'v14', t: 83.0 }, { id: 'v15', t: 88.7 }, { id: 'v16', t: 94.5 }, { id: 'v17', t: 101.0 },
  { id: 'v18', t: 105.5 }, { id: 'v19', t: 114.7 }, { id: 'v20', t: 118.2 }, { id: 'v21', t: 123.6 }, { id: 'v22', t: 129.8 }, { id: 'v23', t: 136.0 }, { id: 'v24', t: 143.9 }, { id: 'v25', t: 151.6 },
];

export const SHOTS = [
  [0, 8.2, 'open'], [8.2, 17.1, 'arrive'],
  [17.1, 22.2, 'web'], [22.2, 25.5, 'crash'], [25.5, 31.2, 'goku'], [31.2, 34.5, 'getup'], [34.5, 38.7, 'opm'], [38.7, 46.7, 'punch'],
  [46.7, 55.8, 'hulk'], [55.8, 62.7, 'snakyWrap'], [62.7, 68.2, 'kicks'], [68.2, 76.1, 'zap'], [76.1, 82.6, 'lastPunch'],
  [82.6, 88.7, 'attack'], [88.7, 94.5, 'fireBack'], [94.5, 101.0, 'banFail'], [101.0, 105.1, 'hurt'],
  [105.1, 114.7, 'superBeam'], [114.7, 118.2, 'melt'], [118.2, 123.6, 'breakdown'], [123.6, 129.8, 'powerUp'], [129.8, 136.0, 'beamDark'],
  [136.0, 143.9, 'snakyMelt'], [143.9, 151.6, 'loop'], [151.6, T.end, 'cheer'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

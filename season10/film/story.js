// Timeline for "The Nether Invasion" — season 10 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 137;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Nether Invasion';
export const SUBTITLE = 'Three Days to Invade';
export const CHAPTERS = [
  [20.4, 'CHAPTER 1', 'The Invasion Dance'],
  [35.0, 'CHAPTER 2', 'Day One: Pick a Target'],
  [67.2, 'CHAPTER 3', 'Day Two: The Plan'],
  [89.8, 'CHAPTER 4', 'Day Three: Invasion!'],
];
export const T = { title: [3.8, 7.6],
  crowd: 8.2, packed: 10.2, idea: 12.8, merge: 15.6,
  dance: 20.4, danceGo: 23.0, suspect: 25.0, badGuy: 26.6, ban: 30.9, banGo: 32.0,
  day1: 35.0, steve: 37.8, card1: 38.4, tooStrong: 44.4, miners: 48.0, card2: 48.6, tooSmall: 53.6, card3: 56.2, perfect: 59.2, gon: 63.4,
  nether: 67.2, bigPad: 71.0, tower: 75.6, fb: [76.0, 76.9, 77.8], farm: 79.2, grab: 84.6,
  inv: 89.8, build: 90.6, built: 93.4, aim: 94.2, fire: 96.8, towerBoom: 97.6,
  join: 98.4, joins: [99.9, 100.7, 101.8, 102.9], crowdIn: 98.6,
  mansion: 104.6, hits: [105.9, 106.6, 107.3, 108.0],
  fort: 109.4, gonRun: 113.6, kick: 114.6,
  goku: 116.8, gokuLand: 118.8, gokuPose: 121.0,
  gate: 124.6, gateOpen: 125.6, cont: 128.4, end: 131.0 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.2 }, { id: 'v03', t: 12.8 },
  { id: 'v04', t: 20.6 }, { id: 'v05', t: 25.0 }, { id: 'v06', t: 29.4 },
  { id: 'v07', t: 35.4 }, { id: 'v08', t: 37.8 }, { id: 'v09', t: 42.8 }, { id: 'v10', t: 48.0 }, { id: 'v11', t: 55.0 }, { id: 'v12', t: 61.0 },
  { id: 'v13', t: 67.6 }, { id: 'v14', t: 75.6 }, { id: 'v15', t: 79.2 }, { id: 'v16', t: 84.6 },
  { id: 'v17', t: 90.2 }, { id: 'v18', t: 94.2 }, { id: 'v19', t: 98.4 }, { id: 'v20', t: 104.6 }, { id: 'v21', t: 109.4 }, { id: 'v22', t: 113.6 },
  { id: 'v23', t: 116.8 }, { id: 'v24', t: 121.0 }, { id: 'v25', t: 124.6 },
];

export const SHOTS = [
  [0, 8.2, 'open'], [8.2, 12.8, 'crowd'], [12.8, 20.4, 'idea'],
  [20.4, 25.0, 'dance'], [25.0, 29.4, 'suspect'], [29.4, 35.0, 'ban'],
  [35.0, 37.8, 'day1'], [37.8, 48.0, 'steve'], [48.0, 55.0, 'miners'], [55.0, 61.0, 'pick'], [61.0, 67.2, 'gon'],
  [67.2, 75.6, 'netherOpen'], [75.6, 79.2, 'tower'], [79.2, 84.6, 'farm'], [84.6, 89.8, 'grab'],
  [89.8, 94.2, 'build'], [94.2, 98.4, 'aim'], [98.4, 104.6, 'join'], [104.6, 109.4, 'mansion'],
  [109.4, 113.6, 'fortGate'], [113.6, 116.8, 'gonKick'], [116.8, 121.0, 'gokuArrive'], [121.0, 124.6, 'goku'], [124.6, T.end, 'gateOpen'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

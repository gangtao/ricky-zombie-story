// Timeline for "The Mayor's Tournament" — season 14 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 158;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = "The Mayor's Tournament";
export const SUBTITLE = 'Who Will Win the Mayor\u2019s Power?';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', "The Mayor's Call"],
  [41.6, 'CHAPTER 2', 'Round One'],
  [100.8, 'CHAPTER 3', 'The Next Round'],
  [121.0, 'CHAPTER 4', 'The Final'],
];
// matches: L/R team, open = boxes open, fight start, out = losers fly off, home = winners hop back in the box
export const MATCHES = [
  { L: 'ricky', R: 'central', open: 30.4, openR: 43.0, out: 59.2, home: 63.4 },
  { L: 'imb', R: 'miner', open: 64.4, openR: 64.9, out: 70.6, home: 76.4 },
  { L: 'nether', R: 'nature', open: 77.8, openR: 78.2, out: 86.4, home: 88.6 },
  { L: 'pro', R: 'noob', open: 89.4, openR: 89.8, out: 96.6, home: 100.2 },
  { L: 'ricky', R: 'nether', open: 101.6, openR: 102.0, out: 111.4, home: 115.2 },
  { L: 'imb', R: 'pro', open: 115.8, openR: 116.0, out: 117.8, home: 120.6 },
  { L: 'ricky', R: 'imb', open: 121.8, openR: 122.2, out: 134.6, home: 999 },
];
export const T = { title: [3.8, 7.6],
  mayorIn: 12.6, boxes: [24.6, 25.4],
  owners: [32.8, 33.7, 34.6], friends: [37.5, 38.2, 39.0, 40.0],
  // match 1
  flex: 47.0, owners3: 50.4,
  m1: { block: 53.2, kick: 54.4, fire: 55.6, punch: 56.9, zip: 58.2 },
  // match 2
  whoop: 69.0, hbeam: 69.8, hbeamEnd: 71.6, king: 73.6,
  // match 3
  heat: 82.4, burn: 85.0,
  // match 4
  dirt: [93.4, 94.0, 94.6, 95.2], push: 96.0,
  // semi 1
  s1: { punch: 106.0, fire: 107.0, zip: 108.0, block: 109.2, all: 110.2 },
  // semi 2
  smash2: 117.0,
  // final
  swing: 128.0, block: 129.3, swingEnd: 130.4, all: 132.2, allEnd: 135.4, batOff: 134.0, breakup: 134.8, ironOut: 135.6,
  won: 137.4, beam: 139.6, beamEnd: 142.6, rise: 140.0, risen: 143.0, hat: 143.6, twoOwners: 147.4,
  end: 151.6 };
// brackets: [show from, to, results known]
export const BRACKET = [[61.0, 63.4, 1], [74.4, 76.4, 2], [86.8, 88.6, 3], [97.6, 100.4, 4], [113.0, 115.2, 5], [118.6, 120.8, 6], [137.6, 139.4, 7]];

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 9.0 }, { id: 'v03', t: 12.8 }, { id: 'v04', t: 19.4 }, { id: 'v05', t: 23.2 },
  { id: 'v06', t: 29.8 }, { id: 'v07', t: 36.2 },
  { id: 'v08', t: 42.2 }, { id: 'v09', t: 46.2 }, { id: 'v10', t: 52.8 }, { id: 'v11', t: 59.6 },
  { id: 'v12', t: 64.0 }, { id: 'v13', t: 68.8 },
  { id: 'v14', t: 77.4 }, { id: 'v15', t: 81.2 },
  { id: 'v16', t: 89.2 }, { id: 'v17', t: 93.0 },
  { id: 'v18', t: 101.4 }, { id: 'v19', t: 105.4 }, { id: 'v20', t: 112.6 }, { id: 'v21', t: 115.4 },
  { id: 'v22', t: 121.6 }, { id: 'v23', t: 126.6 }, { id: 'v24', t: 131.6 }, { id: 'v25', t: 135.8 },
  { id: 'v26', t: 139.2 }, { id: 'v27', t: 143.2 }, { id: 'v28', t: 150.4 },
];

export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 12.6, 'arena'], [12.6, 19.2, 'mayor'], [19.2, 23.2, 'mayorUp'], [23.2, 29.6, 'boxes'],
  [29.6, 36.0, 'rickyTeam'], [36.0, 41.6, 'friends'],
  [41.6, 46.0, 'm1wide'], [46.0, 52.6, 'central'], [52.6, 55.4, 'm1a'], [55.4, 58.0, 'm1b'], [58.0, 61.0, 'm1c'], [61.0, 64.0, 'ringHigh'],
  [64.0, 68.6, 'm2wide'], [68.6, 72.8, 'hbeam'], [72.8, 77.2, 'king'],
  [77.2, 81.0, 'm3wide'], [81.0, 84.8, 'heat'], [84.8, 89.0, 'burn'],
  [89.0, 92.8, 'm4wide'], [92.8, 96.0, 'dirt'], [96.0, 100.8, 'push'],
  [100.8, 105.4, 's1wide'], [105.4, 108.6, 's1a'], [108.6, 112.4, 's1b'], [112.4, 115.4, 'ringHigh'], [115.4, 121.0, 's2'],
  [121.0, 126.4, 'finalWide'], [126.4, 131.4, 'smash'], [131.4, 134.4, 'allF'], [134.4, 137.2, 'breakup'], [137.2, 139.4, 'cheer'],
  [139.4, 143.2, 'prize'], [143.2, 147.2, 'newMayor'], [147.2, 150.4, 'owners'], [150.4, T.end, 'finalWideEnd'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

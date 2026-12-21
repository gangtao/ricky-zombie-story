// Timeline for "The Big Meltdown" — season 14 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 136;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Big Meltdown';
export const SUBTITLE = 'The Weapon Vault';
export const CHAPTERS = [
  [16.4, 'CHAPTER 1', 'One Giant Server'],
  [44.0, 'CHAPTER 2', 'The Weapon Vault'],
  [67.6, 'CHAPTER 3', 'The Hulkbuster Is Back'],
  [98.0, 'CHAPTER 4', 'Completely Melted!'],
];
export const T = { title: [3.8, 7.6],
  merge: 9.6, merged: 13.6,
  names: [18.4, 19.1, 19.6, 20.3, 21.0, 22.1, 22.9, 23.8],
  look: 26.4, streak: 27.4,
  toEdge: 31.2, bridge: 32.4, bridgeEnd: 35.4, cross: 35.4, crossD: 6.8,
  push: 49.6, open: 50.8, opened: 52.6, wow: 52.8,
  gets: [54.7, 55.1, 57.4, 59.6], getRay: 63.0, rayUp: 63.6,
  stomps: [68.9, 69.9, 70.8], hulkIn: 70.0, hulkLand: 71.4, turn: 68.6,
  swing: 78.9, block: 79.8, swingEnd: 81.0,
  shots: [84.0, 84.6, 85.3, 85.9], hit: .7,
  dash: 89.2, punch: 90.0, slide: 90.0, slideEnd: 91.2, stand: 94.0, roar: 94.6, thick: 95.6,
  line: 98.4, idea: 99.4,
  fire: 103.4, fireEnd: 106.4, beam: 106.0, beamEnd: 112.6,
  heat: [108.4, 111.6], melt: 112.4, meltEnd: 115.8, melted: 115.8,
  pop: 118.0, fly: 118.8, gone: 121.6,
  cheer: 122.6, nap: 124.4, napped: 126.0, cool: 120,
  end: 132.0 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.0 },
  { id: 'v03', t: 17.0 }, { id: 'v04', t: 25.6 }, { id: 'v05', t: 31.0 },
  { id: 'v06', t: 44.6 }, { id: 'v07', t: 49.0 }, { id: 'v08', t: 54.0 }, { id: 'v09', t: 62.0 },
  { id: 'v10', t: 68.2 }, { id: 'v11', t: 72.4 }, { id: 'v12', t: 78.2 }, { id: 'v13', t: 83.6 }, { id: 'v14', t: 88.8 }, { id: 'v15', t: 93.6 },
  { id: 'v16', t: 98.6 }, { id: 'v17', t: 103.2 }, { id: 'v18', t: 108.2 }, { id: 'v19', t: 112.4 }, { id: 'v20', t: 117.4 }, { id: 'v21', t: 122.4 }, { id: 'v22', t: 127.6 },
];

export const SHOTS = [
  [0, 8.0, 'open'], [8.0, 16.4, 'recap'],
  [16.4, 25.6, 'lineup'], [25.6, 31.0, 'ricky'], [31.0, 35.6, 'bridge'], [35.6, 44.0, 'cross'],
  [44.0, 49.0, 'door'], [49.0, 54.0, 'push'], [54.0, 62.0, 'rack'], [62.0, 67.6, 'mega'],
  [67.6, 72.4, 'shake'], [72.4, 78.2, 'hulk'], [78.2, 83.6, 'block'], [83.6, 88.8, 'blasters'], [88.8, 93.6, 'punch'], [93.6, 98.0, 'still'],
  [98.0, 103.2, 'idea'], [103.2, 106.0, 'fireAll'], [106.0, 108.2, 'beam'], [108.2, 112.4, 'glow'], [112.4, 117.4, 'melt'], [117.4, 122.4, 'popout'],
  [122.4, 127.6, 'cheer'], [127.6, T.end, 'final'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

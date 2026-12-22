// Timeline for "The Pet Party" — season 18 of a story by Ricky, age 8.
export const DUR = 183;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Pet Party';
export const SUBTITLE = 'Who Is the Strongest Pet?';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'The Pet Party'],
  [57.0, 'CHAPTER 2', 'The Bad Pet'],
  [101.0, 'CHAPTER 3', 'Pet Games'],
  [124.4, 'CHAPTER 4', 'The Super Combo'],
];
export const T = { title: [3.8, 7.6],
  idea: 13.0, portal: 14.8, arrive: [15.4, 19.0], challenge: 21.0, cards: [23.2, 24.2, 25.2], prize: 26.8,
  enter: 29.2, donut: 32.0, money: 34.8, fly: [39.6, 44.8], land: 46.2, claws: [47.6, 48.1, 48.6], rip: 49.0, win: 52.6,
  crash: 59.0, toTable: 64.4, chomps: [65.8, 66.5, 67.2, 67.9],
  deck: 69.2, charge: 72.6, hits: [76.6, 77.4, 78.2, 79.2], heal: 81.0,
  remember: 84.8, idea2: 88.0, toast: [88.4, 91.0], fire: [92.2, 95.2], slice: 97.2,
  bw: [101.0, 108.6], bedHit: 105.8,
  vine: [108.6, 114.6], found: 111.2, give: 112.8,
  race: [114.6, 124.4], go: 118.0, step: 119.2,
  attack: 124.8, retreat: 133.4, climb: 139.0, climbed: 142.0,
  launch: 144.6, fire2: [145.6, 147.8], leap: 148.6, pounce: [149.3, 150.5], runAway: 152.6,
  cheer: 157.0, home: 160.0, night: 164.0, beds: 168.2, end: 176.0 };
export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 9.0 }, { id: 'v03', t: 15.4 }, { id: 'v04', t: 21.2 }, { id: 'v05', t: 29.6 }, { id: 'v06', t: 39.2 },
  { id: 'v07', t: 45.8 }, { id: 'v08', t: 52.4 }, { id: 'v09', t: 57.8 }, { id: 'v10', t: 64.4 }, { id: 'v11', t: 69.6 }, { id: 'v12', t: 76.4 },
  { id: 'v13', t: 81.4 }, { id: 'v14', t: 85.2 }, { id: 'v15', t: 91.8 }, { id: 'v16', t: 101.6 }, { id: 'v17', t: 109.0 }, { id: 'v18', t: 114.9 },
  { id: 'v19', t: 125.2 }, { id: 'v20', t: 133.6 }, { id: 'v21', t: 139.3 }, { id: 'v22', t: 145.0 }, { id: 'v23', t: 153.0 }, { id: 'v24', t: 157.4 },
  { id: 'v25', t: 164.6 }, { id: 'v26', t: 168.2 },
];
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 14.8, 'invite'], [14.8, 21.0, 'arrive'], [21.0, 29.0, 'challenge'],
  [29.0, 34.4, 'donuts'], [34.4, 39.2, 'money'], [39.2, 45.4, 'fly'], [45.4, 52.0, 'bag'], [52.0, 57.0, 'win'],
  [57.0, 61.4, 'crash'], [61.4, 64.2, 'badface'], [64.2, 69.2, 'steak'], [69.2, 72.6, 'plan'], [72.6, 76.2, 'charge'], [76.2, 81.0, 'beat'],
  [81.0, 84.8, 'heal'], [84.8, 88.2, 'think'], [88.2, 91.8, 'toastIn'], [91.8, 95.8, 'fire'], [95.8, 101.0, 'slice'],
  [101.0, 108.6, 'bw'], [108.6, 114.6, 'vine'], [114.6, 118.8, 'race1'], [118.8, 124.4, 'race2'],
  [124.4, 128.8, 'attack'], [128.8, 133.2, 'faces'], [133.2, 139.0, 'retreat'], [139.0, 144.4, 'combo'], [144.4, 148.2, 'fire2'], [148.2, 152.4, 'pounce'],
  [152.4, 157.0, 'run'], [157.0, 160.0, 'cheer'], [160.0, 164.0, 'bye'], [164.0, 168.0, 'sleepy'], [168.0, T.end, 'beds'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

// Timeline for "Iron Man's Invasion and the Big Party" — season 17 of a story by Ricky, age 8.
export const DUR = 184;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = "Iron Man's Invasion";
export const SUBTITLE = 'And the Big Party';
export const CHAPTERS = [
  [8.4, 'CHAPTER 1', 'Iron Man Is Back'],
  [40.6, 'CHAPTER 2', 'Whole Chaos'],
  [80.0, 'CHAPTER 3', 'The Big Party'],
  [129.6, 'CHAPTER 4', 'The Heroes Come Back'],
];
export const T = { title: [3.8, 7.6],
  flyIn: 9.0, drop: [10.6, 13.2],
  run: [15.0, 17.6], door: 17.6, deck: 18.4,
  portal: 26.4, arrive: [27.0, 32.2],
  ku: [33.0, 37.2], kuIron: 33.6, kuJoin: 38.0,
  kick: 43.6, blast: 45.6, fuse: 49.0, dragon: 51.4, toast: 54.6, bomb: 57.2, slowEnd: 61.2,
  chaos: [59.6, 61.0], double: 61.8, bonks: [63.2, 63.9, 64.6],
  down: [67.8, 70.6], flyAway: 70.6,
  kind: 76.4,
  party: 80.0, tub: 81.6, flip: 89.2, jv: 94.4,
  ship: [99.6, 107.2], meet: 100.4, crewWin: 102.4, imp: 104.0,
  bw: [107.2, 113.4], bedHit: 110.4,
  keep: [113.4, 122.4], lv: [114.4, 120.4],
  trap: 125.4,
  spider: 130.6, attack: 135.0, swipe: 141.0, kick2: 141.9, webs: [143.0, 143.8],
  powers: 147.6, mayors: 149.6, zap: 151.6,
  runAway: 155.6, ironGag: 158.6, ironTrap: 160.4,
  leave: [164.6, 168.6], grow: [170.8, 175.6],
  end: 178.4 };
export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 9.0 }, { id: 'v03', t: 14.5 }, { id: 'v04', t: 21.5 }, { id: 'v05', t: 26.4 }, { id: 'v06', t: 33.0 }, { id: 'v07', t: 41.8 }, { id: 'v08', t: 47.8 }, { id: 'v09', t: 53.5 }, { id: 'v10', t: 59.5 }, { id: 'v11', t: 67.6 }, { id: 'v12', t: 73.8 }, { id: 'v13', t: 81.3 }, { id: 'v14', t: 87.5 }, { id: 'v15', t: 94.2 }, { id: 'v16', t: 99.8 }, { id: 'v17', t: 107.4 }, { id: 'v18', t: 113.6 }, { id: 'v19', t: 122.7 }, { id: 'v20', t: 130.7 }, { id: 'v21', t: 134.8 }, { id: 'v22', t: 139.6 }, { id: 'v23', t: 147.3 }, { id: 'v24', t: 155.5 }, { id: 'v25', t: 164.3 }, { id: 'v26', t: 170.4 },
];
export const SHOTS = [
  [0, 8.4, 'open'], [8.4, 14.4, 'invade'], [14.4, 18.2, 'run'], [18.2, 26.2, 'deck'], [26.2, 33.0, 'call'],
  [33.0, 37.2, 'ku'], [37.2, 40.6, 'join'],
  [40.6, 43.0, 'face'], [43.0, 47.6, 'b1'], [47.6, 53.2, 'b2'], [53.2, 56.6, 'toast'], [56.6, 59.6, 'bomb'],
  [59.6, 61.6, 'b1'], [61.6, 63.0, 'double'], [63.0, 67.4, 'bonks'], [67.4, 73.6, 'down'], [73.6, 80.0, 'kind'],
  [80.0, 87.4, 'tub'], [87.4, 93.8, 'flip'], [93.8, 99.6, 'jv'],
  [99.6, 104.0, 'ship'], [104.0, 107.2, 'imp'], [107.2, 113.4, 'bw'], [113.4, 122.4, 'keep'], [122.4, 129.6, 'trap'],
  [129.6, 134.6, 'spider'], [134.6, 139.4, 'attack'], [139.4, 147.0, 'swipe'], [147.0, 151.2, 'powers'], [151.2, 155.4, 'zap'],
  [155.4, 158.4, 'runAway'], [158.4, 164.0, 'ironGag'], [164.0, 170.2, 'leave'], [170.2, T.end, 'grow'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];
export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

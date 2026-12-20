// Timeline for "The Hero and the Impostor" — season 8 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 150;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Hero and the Impostor';
export const SUBTITLE = 'A Spaceship Mystery';
export const CHAPTERS = [
  [22.8, 'CHAPTER 1', 'Random Roles'],
  [37.6, 'CHAPTER 2', 'The Red Clue'],
  [74.6, 'CHAPTER 3', 'The Skin Clue'],
  [102.6, 'CHAPTER 4', 'The Masked Impostor'],
];
export const T = { title: [3.8, 7.6],
  aim: 9.0, shot: 11.6, hit: 11.9, win: 12.6, portal: 15.6, dive: 18.0, flash: 20.6, ship: 21.2,
  roles: 23.4, hero: 29.6, heroEnd: 31.4, heroIcons: 31.8,
  clue1: 39.4, reds: 42.8, walk: 46.6, found: 48.6, report: 51.4, button: 52.2, meet: 53.2, say: 55.2, secret: 58.6,
  vote1: 63.0, ownerVote: 65.8, voteEnd1: 67.8, eject1: 68.0, notImp1: 69.4, ghost1: 72.2,
  task: 74.8, police: 79.0, revive1: 80.6, saved1: 81.8, clue2: 86.4, masks: 90.8, masksOff: 93.0,
  vote2: 94.0, spVotes: 95.0, voteEnd2: 98.3, eject2: 98.4, notImp2: 99.8, ghost2: 102.4,
  mayor: 102.6, revive2: 104.8, saved2: 105.8, clue3: 109.6, two: 112.8,
  vote3: 116.4, ironVotes: 117.2, voteEnd3: 120.7, tally: 121.0, eject3: 126.4, no: 128.9, wasImp: 129.4,
  imp: 130.4, win2: 131.8, portal2: 134.6, dive2: 137.0, flash2: 139.4, home: 139.7, end: 144.6 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.4 }, { id: 'v03', t: 15.8 },
  { id: 'v04', t: 23.2 }, { id: 'v05', t: 28.6 }, { id: 'v06', t: 31.6 },
  { id: 'v07', t: 38.0 }, { id: 'v08', t: 42.0 }, { id: 'v09', t: 46.8 }, { id: 'v10', t: 50.8 }, { id: 'v11', t: 54.6 }, { id: 'v12', t: 62.8 }, { id: 'v13', t: 68.0 }, { id: 'v14', t: 72.4 },
  { id: 'v15', t: 75.2 }, { id: 'v16', t: 79.0 }, { id: 'v17', t: 83.7 }, { id: 'v18', t: 90.0 }, { id: 'v19', t: 93.2 }, { id: 'v20', t: 98.6 },
  { id: 'v21', t: 103.0 }, { id: 'v22', t: 107.6 }, { id: 'v23', t: 112.9 }, { id: 'v24', t: 116.4 }, { id: 'v25', t: 120.9 }, { id: 'v26', t: 126.6 }, { id: 'v27', t: 128.9 }, { id: 'v28', t: 130.4 },
  { id: 'v29', t: 134.8 }, { id: 'v30', t: 141.8 },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 12, 'snipe'], [12, 15.6, 'hit'], [15.6, 20.8, 'portal'],
  [20.8, 28.4, 'ship'], [28.4, 37.6, 'hero'],
  [37.6, 42, 'clue1'], [42, 46.6, 'reds'], [46.6, 50.6, 'find'], [50.6, 54.4, 'report'], [54.4, 62.6, 'meeting'], [62.6, 68, 'vote1'], [68, 72.3, 'eject1'], [72.3, 74.6, 'ghost1'],
  [74.6, 78.8, 'task'], [78.8, 83.6, 'police'], [83.6, 89.8, 'clue2'], [89.8, 93.1, 'masks'], [93.1, 98.4, 'vote2'], [98.4, 102.5, 'eject2'],
  [102.5, 107.4, 'mayor'], [107.4, 112.8, 'clue3'], [112.8, 116.3, 'two'], [116.3, 120.8, 'vote3'], [120.8, 126.4, 'seasons'], [126.4, 130.3, 'eject3'], [130.3, 134.6, 'win'],
  [134.6, 139.7, 'home'], [139.7, T.end, 'blocky'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];

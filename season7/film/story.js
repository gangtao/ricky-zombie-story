// Timeline for "The Cosmic Drift" — season 7 of a story by Ricky, age 8. Animation steps at 12 fps (stop-motion "on twos").
export const DUR = 170;
export const ANIM_FPS = 12;
export const q = t => Math.floor(t * ANIM_FPS + 1e-6) / ANIM_FPS;
export const qc = t => Math.ceil(t * ANIM_FPS - 1e-6) / ANIM_FPS;

export const TITLE = 'The Cosmic Drift';
export const SUBTITLE = 'The Great Hacker Hunt';
export const CHAPTERS = [
  [8.0, 'CHAPTER 1', 'A Signal from the Nebula'],
  [42.5, 'CHAPTER 2', 'Admin Powers'],
  [59.3, 'CHAPTER 3', 'The Hacker Hunt'],
  [91.3, 'CHAPTER 4', 'The Backrooms'],
  [110.9, 'CHAPTER 5', 'The Blocky World'],
];
export const T = { title: [3.8, 7.6],
  crackle: 19.2, radio: 21.4, radioEnd: 28.0, rings: 28.8, glitch: 33.4, run: 38.6, leap: 39.4, flash: 41.9,
  land: 42.6, surge: 44.4, crowns: 47.4, kicks: [52.0, 53.3, 54.6], lastBan: 57.0, lastGone: 58.2,
  pool: 59.3, scanP: 60.6, waveUp: 64.4, scanW: 66.0, waveHack: 68.4, waveBan: 69.4, waveGone: 70.4,
  rivals: 71.2, fizz: [74.4, 75.4], scanG: 77.0, gBan: [78.6, 79.6], ironIn: 82.0, scanI: 85.2, ironOk: 86.6, kick: 88.6,
  back: 91.3, monster: 98.4, scanM: 102.4, reveal: 103.0, mBan: 104.4, mGone: 105.3, wakeFlash: 106.4, sitUp: 107.4,
  blocky: 110.9, glitch2: 116.0, altf4: 121.4, alexGone: 122.3, ctrlw: 125.0, spiderGone: 125.9, esc: [129.6, 130.4, 131.2], restGone: 131.8, shatter: 131.4,
  back2: 134.6, zoom: 138.4, stop: 142.6, scanB: 143.6, bossHack: 144.4, beams: 147.6, bossGone: 149.0,
  cheer: 149.4, peek: 153.4, portal: 155.0, dive: 157.0, end: 164.0 };

export const VO = [
  { id: 'v01', t: 0.6 }, { id: 'v02', t: 8.4 }, { id: 'v03', t: 16.3 }, { id: 'v04', t: 21.7 }, { id: 'v05', t: 28.4 }, { id: 'v06', t: 33.2 }, { id: 'v07', t: 37.5 },
  { id: 'v08', t: 42.9 }, { id: 'v09', t: 46.7 }, { id: 'v10', t: 51.1 }, { id: 'v11', t: 56.3 },
  { id: 'v12', t: 59.7 }, { id: 'v13', t: 64.2 }, { id: 'v14', t: 68.3 }, { id: 'v15', t: 71.5 }, { id: 'v16', t: 76.8 }, { id: 'v17', t: 81.4 }, { id: 'v18', t: 84.7 },
  { id: 'v19', t: 91.7 }, { id: 'v20', t: 97.9 }, { id: 'v21', t: 102.3 }, { id: 'v22', t: 105.7 },
  { id: 'v23', t: 111.3 }, { id: 'v24', t: 115.9 }, { id: 'v25', t: 120.0 }, { id: 'v26', t: 123.7 }, { id: 'v27', t: 128.5 }, { id: 'v28', t: 134.6 }, { id: 'v29', t: 138.2 },
  { id: 'v30', t: 143.4 }, { id: 'v31', t: 147.0 }, { id: 'v32', t: 151.3 }, { id: 'v33', t: 155.0 }, { id: 'v34', t: 159.6 },
];

export const SHOTS = [
  [0, 8, 'open'], [8, 16.2, 'drift'], [16.2, 21.5, 'cockpit'], [21.5, 28.2, 'radio'], [28.2, 33.1, 'fleet'], [33.1, 37.4, 'glitch'], [37.4, 42.4, 'jump'],
  [42.4, 46.6, 'surge'], [46.6, 51.0, 'crowns'], [51.0, 56.2, 'kick'], [56.2, 59.3, 'lastban'],
  [59.3, 64.1, 'pool'], [64.1, 68.2, 'wave'], [68.2, 71.2, 'wavehack'], [71.2, 76.7, 'rivals'], [76.7, 81.3, 'weapons'], [81.3, 84.6, 'ironin'], [84.6, 91.3, 'ironkick'],
  [91.3, 97.8, 'maze'], [97.8, 102.2, 'corner'], [102.2, 106.4, 'disguise'], [106.4, 110.9, 'wake'],
  [110.9, 115.8, 'blocky'], [115.8, 119.9, 'glitch2'], [119.9, 123.6, 'altf4'], [123.6, 128.4, 'ctrlw'], [128.4, 134.5, 'esc'],
  [134.5, 138.1, 'arena'], [138.1, 143.3, 'zoom'], [143.3, 146.9, 'reveal'], [146.9, 151.2, 'beat'], [151.2, 154.9, 'peek'], [154.9, 159.5, 'portal'], [159.5, T.end, 'continued'], [T.end, DUR, 'endcard'],
];
export const shotAt = t => SHOTS.find(s => t >= s[0] && t < s[1]) || SHOTS[SHOTS.length - 1];

export const CREDITS = [
  'Story by Ricky, age 8 (told with Mr. Momo)',
  'Brick Toy style after lemo-opuscar (MIT) · wood: Poly Haven, CC0 · voice: Kokoro TTS',
];
